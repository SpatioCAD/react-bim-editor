import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PKG_DIR = join(__dirname, '..');
const BIN_PATH = join(PKG_DIR, 'bin', 'spatiocad-mcp.mjs');
const PKG_JSON = JSON.parse(readFileSync(join(PKG_DIR, 'package.json'), 'utf8'));

function startMockMcpServer(customHandler) {
  const requests = [];
  const deletes = [];
  const sessionId = 'sess-mock-12345';

  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(chunk);
    }
    const rawBody = Buffer.concat(chunks).toString('utf8');

    if (req.method === 'DELETE') {
      deletes.push({
        headers: req.headers,
        url: req.url,
      });
      res.writeHead(204, { 'Mcp-Session-Id': req.headers['mcp-session-id'] || sessionId });
      res.end();
      return;
    }

    let parsed = null;
    if (rawBody.trim()) {
      parsed = JSON.parse(rawBody);
    }
    requests.push({
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: parsed,
    });

    if (customHandler) {
      const handled = await customHandler({ req, res, parsed, sessionId });
      if (handled) return;
    }

    if (Array.isArray(parsed)) {
      const responses = parsed
        .filter((item) => item && typeof item === 'object' && 'id' in item && item.id !== undefined)
        .map((item) => ({
          jsonrpc: '2.0',
          id: item.id,
          result: { method: item.method, echoed: item.params ?? null },
        }));

      if (responses.length === 0) {
        res.writeHead(202, { 'Mcp-Session-Id': sessionId });
        res.end();
        return;
      }

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Mcp-Session-Id': sessionId,
      });
      res.end(JSON.stringify(responses));
      return;
    }

    const isNotification = parsed && typeof parsed === 'object' && !('id' in parsed);
    if (isNotification) {
      res.writeHead(202, { 'Mcp-Session-Id': sessionId });
      res.end();
      return;
    }

    const id = parsed?.id ?? null;
    let result = {};
    if (parsed?.method === 'initialize') {
      result = {
        protocolVersion: parsed?.params?.protocolVersion || '2025-06-18',
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
          logging: {},
        },
        serverInfo: { name: 'mock-spatiocad-mcp', version: '1.2.0' },
      };
    } else if (parsed?.method === 'ping') {
      result = {};
    } else if (parsed?.method === 'tools/list') {
      result = {
        tools: [
          { name: 'hello_world', description: 'Greeting', inputSchema: { type: 'object' } },
          { name: 'read_pdf_plan', description: 'PDF reader', inputSchema: { type: 'object' } },
          { name: 'read_image_plan', description: 'Image reader', inputSchema: { type: 'object' } },
        ],
      };
    } else if (parsed?.method === 'resources/list') {
      result = {
        resources: [
          { uri: 'spatiocad://skills/photoreal-render', name: 'spatiocad-photoreal-render' },
          { uri: 'spatiocad://skills/index', name: 'spatiocad-agent-skills-index' },
          { uri: 'spatiocad://skills/asset-catalog', name: 'spatiocad-asset-catalog' },
          {
            uri: 'ui://spatiocad/studio.html',
            name: 'spatiocad-studio-ui',
            mimeType: 'text/html;profile=mcp-app',
          },
        ],
      };
    } else if (parsed?.method === 'prompts/list') {
      result = {
        prompts: [
          { name: 'photorealize_interior' },
          { name: 'refine_render' },
          { name: 'furniture_cutout' },
          { name: 'read_and_calibrate_plan' },
        ],
      };
    } else if (parsed?.method === 'tools/call') {
      result = {
        content: [{ type: 'text', text: `Called ${parsed?.params?.name}` }],
        structuredContent: { ok: true, args: parsed?.params?.arguments ?? {} },
        isError: false,
      };
    }

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Mcp-Session-Id': sessionId,
    });
    res.end(JSON.stringify({ jsonrpc: '2.0', id, result }));
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        url: `http://127.0.0.1:${addr.port}/mcp`,
        requests,
        deletes,
        sessionId,
        close: () => new Promise((r) => server.close(() => r())),
      });
    });
  });
}

function runConnectorStdio(args, writeFn, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [BIN_PATH, ...args], {
      env: { ...process.env, ...extraEnv },
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    const stdoutChunks = [];
    const stderrChunks = [];
    child.stdout.on('data', (c) => stdoutChunks.push(c));
    child.stderr.on('data', (c) => stderrChunks.push(c));
    child.on('error', reject);
    child.on('close', (code, signal) => {
      resolve({
        code,
        signal,
        stdout: Buffer.concat(stdoutChunks),
        stderr: Buffer.concat(stderrChunks).toString('utf8'),
      });
    });
    writeFn(child);
  });
}

function parseContentLengthFrames(buf) {
  const messages = [];
  let offset = 0;
  while (offset < buf.length) {
    const sep = buf.indexOf('\r\n\r\n', offset);
    assert.notEqual(sep, -1, `Expected Content-Length header separator in: ${buf.subarray(offset).toString('utf8')}`);
    const header = buf.subarray(offset, sep).toString('utf8');
    const match = header.match(/^Content-Length:\s*(\d+)$/im);
    assert.ok(match, `Invalid Content-Length header: ${header}`);
    const byteLen = Number.parseInt(match[1], 10);
    const bodyStart = sep + 4;
    const bodyBuf = buf.subarray(bodyStart, bodyStart + byteLen);
    assert.equal(bodyBuf.length, byteLen, 'Truncated Content-Length body');
    messages.push(JSON.parse(bodyBuf.toString('utf8')));
    offset = bodyStart + byteLen;
  }
  return messages;
}

test('NDJSON framing, headers, notification silence, Mcp-Session-Id propagation, and DELETE on exit', async () => {
  const mock = await startMockMcpServer();
  try {
    const result = await runConnectorStdio(
      ['--url', mock.url, '--token', 'tok_abc'],
      (child) => {
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'initialize',
            params: { protocolVersion: '2025-06-18', capabilities: {} },
          })}\n`,
        );
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping' })}\n`);
        child.stdin.write('not-valid-json\n');
        child.stdin.end();
      },
    );

    assert.equal(result.code, 0, result.stderr);
    const lines = result.stdout
      .toString('utf8')
      .trim()
      .split('\n')
      .map((l) => JSON.parse(l));

    assert.equal(lines.length, 3, 'Notification must not emit stdout output');
    assert.equal(lines[0].id, 1);
    assert.equal(lines[0].result.protocolVersion, '2025-06-18');
    assert.equal(lines[1].id, 2);
    assert.deepEqual(lines[1].result, {});
    assert.equal(lines[2].id, null);
    assert.equal(lines[2].error.code, -32700);

    assert.equal(mock.requests.length, 3);
    for (const req of mock.requests) {
      assert.equal(req.headers.accept, 'application/json, text/event-stream');
      assert.equal(req.headers['user-agent'], `@spatiocad/mcp/${PKG_JSON.version}`);
      assert.equal(req.headers.authorization, 'Bearer tok_abc');
    }
    assert.equal(mock.requests[0].headers['mcp-session-id'], undefined);
    assert.equal(mock.requests[1].headers['mcp-session-id'], mock.sessionId);
    assert.equal(mock.requests[2].headers['mcp-session-id'], mock.sessionId);

    assert.equal(mock.deletes.length, 1);
    assert.equal(mock.deletes[0].headers['mcp-session-id'], mock.sessionId);
    assert.equal(mock.deletes[0].headers.authorization, 'Bearer tok_abc');
  } finally {
    await mock.close();
  }
});

test('Case-insensitive Content-Length framing with extra headers and UTF-8 payloads', async () => {
  const mock = await startMockMcpServer();
  try {
    const req1 = JSON.stringify({
      jsonrpc: '2.0',
      id: 10,
      method: 'tools/call',
      params: { name: 'hello_world', arguments: { name: 'Łazienka żółta' } },
    });
    const req2 = JSON.stringify({
      jsonrpc: '2.0',
      id: 11,
      method: 'ping',
    });

    const frame1 = Buffer.from(`content-length: ${Buffer.byteLength(req1, 'utf8')}\r\n\r\n${req1}`, 'utf8');
    const frame2 = Buffer.from(
      `Content-Type: application/vscode-jsonrpc; charset=utf-8\r\nCONTENT-LENGTH: ${Buffer.byteLength(req2, 'utf8')}\r\n\r\n${req2}`,
      'utf8',
    );

    const result = await runConnectorStdio(['--url', mock.url], (child) => {
      // Split across chunks to test partial header/body buffering
      child.stdin.write(frame1.subarray(0, 20));
      setTimeout(() => {
        child.stdin.write(Buffer.concat([frame1.subarray(20), frame2.subarray(0, 35)]));
        setTimeout(() => {
          child.stdin.write(frame2.subarray(35));
          child.stdin.end();
        }, 15);
      }, 15);
    });

    assert.equal(result.code, 0, result.stderr);
    const responses = parseContentLengthFrames(result.stdout);
    assert.equal(responses.length, 2);
    assert.equal(responses[0].id, 10);
    assert.equal(responses[0].result.structuredContent.args.name, 'Łazienka żółta');
    assert.equal(responses[1].id, 11);
    assert.deepEqual(responses[1].result, {});
  } finally {
    await mock.close();
  }
});

test('Split custom header before Content-Length does not misparse as NDJSON (-32700)', async () => {
  const mock = await startMockMcpServer();
  try {
    const req = JSON.stringify({
      jsonrpc: '2.0',
      id: 12,
      method: 'ping',
    });
    const byteLen = Buffer.byteLength(req, 'utf8');

    const result = await runConnectorStdio(['--url', mock.url], (child) => {
      child.stdin.write('X-Trace-Id: abc\r\n');
      setTimeout(() => {
        child.stdin.write(`Content-Length: ${byteLen}\r\n\r\n${req}`);
        child.stdin.end();
      }, 25);
    });

    assert.equal(result.code, 0, result.stderr);
    const responses = parseContentLengthFrames(result.stdout);
    assert.equal(responses.length, 1, 'Should emit exactly one JSON-RPC response and zero -32700 errors');
    assert.equal(responses[0].id, 12);
    assert.deepEqual(responses[0].result, {});
  } finally {
    await mock.close();
  }
});

test('SSE text/event-stream response parsing (multi-line data, CRLF/LF, id matching, and batch)', async () => {
  const mock = await startMockMcpServer(({ res, parsed, sessionId }) => {
    if (!Array.isArray(parsed) && parsed?.id === 21) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Mcp-Session-Id': sessionId,
      });
      res.write(': keepalive comment\r\n\r\n');
      res.write('event: endpoint\r\ndata: /mcp\r\n\r\n');
      res.write('event: message\r\ndata: {"jsonrpc":"2.0","id":999,"result":{"ignored":true}}\r\n\r\n');
      res.write(
        'event: message\ndata: {"jsonrpc":"2.0",\ndata: "id":21,\ndata: "result":{"sseMultiLine":true,"greeting":"Hello SSE"}}\n\n',
      );
      res.end();
      return true;
    }

    if (Array.isArray(parsed)) {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Mcp-Session-Id': sessionId,
      });
      for (const item of parsed) {
        if ('id' in item) {
          res.write(
            `data: ${JSON.stringify({ jsonrpc: '2.0', id: item.id, result: { method: item.method } })}\n\n`,
          );
        }
      }
      res.end();
      return true;
    }
    return false;
  });

  try {
    const result = await runConnectorStdio(['--url', mock.url], (child) => {
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: 21, method: 'tools/call', params: { name: 'hello_world' } })}\n`);
      child.stdin.write(
        `${JSON.stringify([
          { jsonrpc: '2.0', id: 22, method: 'ping' },
          { jsonrpc: '2.0', method: 'notifications/initialized' },
          { jsonrpc: '2.0', id: 23, method: 'tools/list' },
        ])}\n`,
      );
      child.stdin.end();
    });

    assert.equal(result.code, 0, result.stderr);
    const lines = result.stdout
      .toString('utf8')
      .trim()
      .split('\n')
      .map((l) => JSON.parse(l));

    assert.equal(lines.length, 2);
    assert.equal(lines[0].id, 21);
    assert.deepEqual(lines[0].result, { sseMultiLine: true, greeting: 'Hello SSE' });

    assert.ok(Array.isArray(lines[1]));
    assert.equal(lines[1].length, 2);
    assert.equal(lines[1][0].id, 22);
    assert.equal(lines[1][1].id, 23);
  } finally {
    await mock.close();
  }
});

test('Batch of notifications only emits nothing, and non-JSON !res.ok HTTP errors return -32603 cleanly', async () => {
  const longHtml = `<html><body><h1>502 Bad Gateway</h1><p>${'upstream timeout '.repeat(30)}</p></body></html>`;

  const mock = await startMockMcpServer(({ res, parsed }) => {
    if (!Array.isArray(parsed) && parsed?.id === 31) {
      res.writeHead(502, 'Bad Gateway', { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(longHtml);
      return true;
    }
    if (Array.isArray(parsed) && parsed.some((x) => x.id === 32)) {
      res.writeHead(503, 'Service Unavailable', { 'Content-Type': 'text/plain' });
      res.end('Service temporarily overloaded');
      return true;
    }
    return false;
  });

  try {
    const result = await runConnectorStdio(['--url', mock.url], (child) => {
      // Notification-only batch -> 202 Accepted -> no stdout
      child.stdin.write(
        `${JSON.stringify([
          { jsonrpc: '2.0', method: 'notifications/initialized' },
          { jsonrpc: '2.0', method: 'notifications/cancelled' },
        ])}\n`,
      );
      // Single request hitting non-JSON 502
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: 31, method: 'tools/list' })}\n`);
      // Batch hitting non-JSON 503
      child.stdin.write(
        `${JSON.stringify([
          { jsonrpc: '2.0', id: 32, method: 'ping' },
          { jsonrpc: '2.0', method: 'notifications/initialized' },
        ])}\n`,
      );
      // Verify process survived and handles next request normally
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: 33, method: 'ping' })}\n`);
      child.stdin.end();
    });

    assert.equal(result.code, 0, result.stderr);
    const lines = result.stdout
      .toString('utf8')
      .trim()
      .split('\n')
      .map((l) => JSON.parse(l));

    assert.equal(lines.length, 3);

    assert.equal(lines[0].id, 31);
    assert.equal(lines[0].error.code, -32603);
    assert.match(lines[0].error.message, /HTTP 502 Bad Gateway/);
    assert.match(lines[0].error.message, /502 Bad Gateway/);
    assert.ok(lines[0].error.message.length < 300, 'HTTP error snippet should be truncated');

    assert.ok(Array.isArray(lines[1]));
    assert.equal(lines[1].length, 1, 'Notification inside failed batch should not get an error item');
    assert.equal(lines[1][0].id, 32);
    assert.equal(lines[1][0].error.code, -32603);
    assert.match(lines[1][0].error.message, /HTTP 503 Service Unavailable: Service temporarily overloaded/);

    assert.equal(lines[2].id, 33);
    assert.deepEqual(lines[2].result, {});
  } finally {
    await mock.close();
  }
});

test('--test CLI runs full MCP 2025-06-18 lifecycle and prints structured summary', async () => {
  const mock = await startMockMcpServer();
  try {
    const result = await runConnectorStdio(['--test', '--url', mock.url], (child) => {
      child.stdin.end();
    });

    assert.equal(result.code, 0, result.stderr);
    const summary = JSON.parse(result.stdout.toString('utf8'));

    assert.equal(summary.ok, true);
    assert.equal(summary.endpoint, mock.url);
    assert.equal(summary.protocolVersion, '2025-06-18');
    assert.deepEqual(summary.serverInfo, { name: 'mock-spatiocad-mcp', version: '1.2.0' });
    assert.equal(summary.toolsCount, 3);
    assert.equal(summary.resourcesCount, 4);
    assert.equal(summary.promptsCount, 4);
    assert.deepEqual(summary.tools, ['hello_world', 'read_pdf_plan', 'read_image_plan']);
    assert.deepEqual(summary.resources, [
      'spatiocad://skills/photoreal-render',
      'spatiocad://skills/index',
      'spatiocad://skills/asset-catalog',
      'ui://spatiocad/studio.html',
    ]);
    assert.deepEqual(summary.prompts, [
      'photorealize_interior',
      'refine_render',
      'furniture_cutout',
      'read_and_calibrate_plan',
    ]);

    assert.deepEqual(
      mock.requests.map((r) => r.body.method),
      ['initialize', 'notifications/initialized', 'ping', 'tools/list', 'resources/list', 'prompts/list'],
    );
    assert.equal(mock.requests[0].body.params.protocolVersion, '2025-06-18');
    assert.equal(mock.deletes.length, 1);
    assert.equal(mock.deletes[0].headers['mcp-session-id'], mock.sessionId);
  } finally {
    await mock.close();
  }
});

test(
  'Forwards read_pdf_plan structured architectural fields (scaleCalibration, wallType, doors+swings, door_balcony, roomLabels) cleanly',
  async () => {
    const sampleStructured = {
      ok: true,
      sourceKind: 'vector_pdf',
      cidTextWarning: false,
      scaleCalibrated: true,
      scaleFactor: 50,
      unitSystem: 'cm',
      scaleCalibration: {
        source: 'scale_bar',
        scaleFactor: 50,
        scaleRatioText: '1:50',
        confidence: 0.96,
      },
      walls: [
        { aMm: [0, 0], bMm: [4000, 0], thicknessMm: 180, wallType: 'load_bearing', confidence: 0.94 },
        { aMm: [2000, 0], bMm: [2000, 3000], thicknessMm: 80, wallType: 'partition', confidence: 0.94 },
      ],
      doors: [
        {
          id: 'door_1',
          kind: 'door_entrance',
          atMm: [1000, 0],
          hingeMm: [530, 0],
          leafEndMm: [530, 940],
          widthMm: 940,
          swingLeft: true,
          swingInward: true,
          swingAngleDeg: 90,
        },
      ],
      windows: [
        {
          id: 'window_1',
          kind: 'door_balcony',
          atMm: [3000, 0],
          aMm: [2300, 0],
          bMm: [3700, 0],
          widthMm: 1400,
          divisions: 'doubleSymmetric',
          sillMm: 0,
        },
      ],
      roomLabels: [
        { code: 'M02.01', name: 'Przedpokój', text: 'M02.01 Przedpokój 3.52 m²', atMm: [800, 800], areaM2: 3.52, source: 'joined' },
      ],
    };

    const mock = await startMockMcpServer(({ res, parsed, sessionId }) => {
      if (!Array.isArray(parsed) && parsed?.method === 'tools/call' && parsed?.params?.name === 'read_pdf_plan') {
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Mcp-Session-Id': sessionId,
        });
        res.end(
          JSON.stringify({
            jsonrpc: '2.0',
            id: parsed.id,
            result: {
              content: [{ type: 'text', text: 'Parsed vector_pdf (1:50)' }],
              structuredContent: sampleStructured,
              isError: false,
            },
          }),
        );
        return true;
      }
      return false;
    });

    try {
      const result = await runConnectorStdio(['--url', mock.url], (child) => {
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 201,
            method: 'tools/call',
            params: { name: 'read_pdf_plan', arguments: { pdfBase64: 'JVBERi0xLjYK', maxTextItems: 300 } },
          })}\n`,
        );
        child.stdin.end();
      });

      assert.equal(result.code, 0, result.stderr);
      const reply = JSON.parse(result.stdout.toString('utf8').trim());
      assert.equal(reply.id, 201);
      assert.equal(reply.result.isError, false);
      assert.deepEqual(reply.result.structuredContent, sampleStructured);
      assert.equal(reply.result.structuredContent.cidTextWarning, false);
      assert.equal(reply.result.structuredContent.scaleCalibration.scaleRatioText, '1:50');
      assert.equal(reply.result.structuredContent.walls[0].wallType, 'load_bearing');
      assert.equal(reply.result.structuredContent.walls[1].wallType, 'partition');
      assert.equal(reply.result.structuredContent.doors[0].swingLeft, true);
      assert.equal(reply.result.structuredContent.doors[0].swingInward, true);
      assert.equal(reply.result.structuredContent.windows[0].kind, 'door_balcony');
      assert.equal(reply.result.structuredContent.roomLabels[0].name, 'Przedpokój');
    } finally {
      await mock.close();
    }
  },
);

test(
  'SIGTERM sends best-effort DELETE with Mcp-Session-Id before exiting',
  { skip: process.platform === 'win32' },
  async () => {
    const mock = await startMockMcpServer();
    try {
      const child = spawn(process.execPath, [BIN_PATH, '--url', mock.url], {
        stdio: ['pipe', 'pipe', 'pipe'],
      });
      await new Promise((resolve, reject) => {
        child.once('error', reject);
        child.stdout.once('data', () => resolve());
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'initialize',
            params: { protocolVersion: '2025-06-18', capabilities: {} },
          })}\n`,
        );
      });

      child.kill('SIGTERM');
      await new Promise((resolve) => child.once('close', resolve));
      assert.equal(mock.deletes.length, 1);
      assert.equal(mock.deletes[0].headers['mcp-session-id'], mock.sessionId);
    } finally {
      await mock.close();
    }
  },
);

const EXPECTED_TOOLS = [
  'hello_world',
  'search_assets',
  'vector_search_assets',
  'hybrid_search_assets',
  'browse_assets',
  'list_catalog_facets',
  'list_asset_packs',
  'get_asset',
  'list_zones',
  'list_ai_image_models',
  'generate_photoreal_image',
  'refine_photoreal_image',
  'read_pdf_plan',
  'read_image_plan',
];

const EXPECTED_RESOURCES = [
  'spatiocad://skills/photoreal-render',
  'spatiocad://skills/index',
  'spatiocad://skills/asset-catalog',
  'ui://spatiocad/studio.html',
];

const EXPECTED_RESOURCE_TEMPLATES = [
  'spatiocad://skills/{slug}',
  'spatiocad://skills/{slug}/references/{reference}',
  'spatiocad://skills/scripts/{script}',
];

const EXPECTED_PROMPTS = [
  'photorealize_interior',
  'refine_render',
  'furniture_cutout',
  'read_and_calibrate_plan',
];

const EXPECTED_ENDPOINTS = [
  'https://mcp.spatiocad.com/mcp',
  'https://spatiocad.com/api/mcp',
  'https://spatiocad.com/mcp',
];

test('--help and README.md accurately document all 14 tools, 4 resources, 3 templates, 4 prompts, 3 endpoints, --test, and skill links', async () => {
  const helpResult = await runConnectorStdio(['--help'], (child) => {
    child.stdin.end();
  });
  assert.equal(helpResult.code, 0, helpResult.stderr);
  const helpText = helpResult.stdout.toString('utf8');
  const readmeText = readFileSync(join(PKG_DIR, 'README.md'), 'utf8');

  assert.match(helpText, new RegExp(`@spatiocad/mcp v${PKG_JSON.version.replace(/\./g, '\\.')}`));
  for (const text of [helpText, readmeText]) {
    assert.ok(text.includes('npx -y @spatiocad/mcp --test'), 'Missing --test command');
    assert.ok(text.includes('https://spatiocad.com/help/agent-skills'), 'Missing /help/agent-skills link');
    assert.ok(text.includes('https://spatiocad.com/skills/index.json'), 'Missing /skills/index.json link');
    for (const endpoint of EXPECTED_ENDPOINTS) {
      assert.ok(text.includes(endpoint), `Missing endpoint ${endpoint}`);
    }
    for (const tool of EXPECTED_TOOLS) {
      assert.ok(text.includes(tool), `Missing tool ${tool}`);
    }
    for (const resource of EXPECTED_RESOURCES) {
      assert.ok(text.includes(resource), `Missing resource ${resource}`);
    }
    for (const template of EXPECTED_RESOURCE_TEMPLATES) {
      assert.ok(text.includes(template), `Missing resource template ${template}`);
    }
    for (const prompt of EXPECTED_PROMPTS) {
      assert.ok(text.includes(prompt), `Missing prompt ${prompt}`);
    }
  }
});

test('Forwards resources/templates/list and resources/read for skills, references, and scripts, and honors env/equals flags', async () => {
  const mock = await startMockMcpServer(({ res, parsed, sessionId }) => {
    if (Array.isArray(parsed)) return false;
    if (parsed?.method === 'resources/templates/list') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Mcp-Session-Id': sessionId,
      });
      res.end(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          result: {
            resourceTemplates: EXPECTED_RESOURCE_TEMPLATES.map((uriTemplate) => ({ uriTemplate })),
          },
        }),
      );
      return true;
    }
    if (parsed?.method === 'resources/read') {
      const uri = parsed?.params?.uri;
      const isMcpApp = uri === 'ui://spatiocad/studio.html';
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Mcp-Session-Id': sessionId,
      });
      res.end(
        JSON.stringify({
          jsonrpc: '2.0',
          id: parsed.id,
          result: {
            contents: [
              isMcpApp
                ? {
                    uri,
                    mimeType: 'text/html;profile=mcp-app',
                    text: '<!doctype html><html><body><iframe src="https://spatiocad.com/embed/"></iframe></body></html>',
                    _meta: {
                      ui: { csp: { frameDomains: ['https://spatiocad.com/embed/', 'https://spatiocad.com'] } },
                      'com.google.antigravity/ui': { entrypoints: ['aux_pane', 'global'], hideFloatingComposer: true },
                    },
                  }
                : { uri, mimeType: 'text/markdown', text: `content for ${uri}` },
            ],
          },
        }),
      );
      return true;
    }
    return false;
  });

  try {
    const result = await runConnectorStdio(
      [`--token=tok_eq`],
      (child) => {
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id: 301, method: 'resources/templates/list', params: {} })}\n`);
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 302,
            method: 'resources/read',
            params: { uri: 'spatiocad://skills/floorplan-bim-modeling' },
          })}\n`,
        );
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 303,
            method: 'resources/read',
            params: { uri: 'spatiocad://skills/floorplan-bim-modeling/references/bim-syntax-reference.md' },
          })}\n`,
        );
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 304,
            method: 'resources/read',
            params: { uri: 'spatiocad://skills/scripts/pdf-plan-helper.mjs' },
          })}\n`,
        );
        child.stdin.write(
          `${JSON.stringify({
            jsonrpc: '2.0',
            id: 305,
            method: 'resources/read',
            params: { uri: 'ui://spatiocad/studio.html' },
          })}\n`,
        );
        child.stdin.end();
      },
      { SPATIOCAD_MCP_URL: mock.url },
    );

    assert.equal(result.code, 0, result.stderr);
    const lines = result.stdout
      .toString('utf8')
      .trim()
      .split('\n')
      .map((l) => JSON.parse(l));

    assert.equal(lines.length, 5);
    assert.deepEqual(
      lines[0].result.resourceTemplates.map((t) => t.uriTemplate),
      EXPECTED_RESOURCE_TEMPLATES,
    );
    assert.equal(lines[1].result.contents[0].uri, 'spatiocad://skills/floorplan-bim-modeling');
    assert.equal(
      lines[2].result.contents[0].uri,
      'spatiocad://skills/floorplan-bim-modeling/references/bim-syntax-reference.md',
    );
    assert.equal(lines[3].result.contents[0].uri, 'spatiocad://skills/scripts/pdf-plan-helper.mjs');
    assert.equal(lines[4].result.contents[0].uri, 'ui://spatiocad/studio.html');
    assert.equal(lines[4].result.contents[0].mimeType, 'text/html;profile=mcp-app');
    assert.deepEqual(lines[4].result.contents[0]._meta['com.google.antigravity/ui'].entrypoints, ['aux_pane', 'global']);
    assert.equal(lines[4].result.contents[0]._meta['com.google.antigravity/ui'].hideFloatingComposer, true);

    assert.equal(mock.requests[0].headers.authorization, 'Bearer tok_eq');
    assert.equal(mock.deletes.length, 1);
  } finally {
    await mock.close();
  }
});
