#!/usr/bin/env node
/**
 * @spatiocad/mcp — Official stdio-to-Streamable-HTTP Model Context Protocol bridge
 * Connects Claude Desktop, Cursor, Windsurf, VS Code, Antigravity & OpenAI Codex
 * to the SpatioCAD Global 195-Country 3D/PBR Asset & Building Norms MCP Server.
 *
 * Docs: https://spatiocad.com/mcp
 */

const DEFAULT_ENDPOINT = 'https://spatiocad.com/api/mcp';

function parseArgs(argv) {
  let url = process.env.SPATIOCAD_MCP_URL || DEFAULT_ENDPOINT;
  let token = process.env.SPATIOCAD_TOKEN || process.env.SPATIOCAD_MCP_TOKEN || '';
  let testMode = false;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--url' && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (a === '--token' && argv[i + 1]) {
      token = argv[i + 1];
      i += 1;
    } else if (a === '--test') {
      testMode = true;
    } else if (a === '-h' || a === '--help') {
      help = true;
    }
  }
  return { url, token, testMode, help };
}

function printHelp() {
  process.stdout.write(`@spatiocad/mcp — SpatioCAD MCP Server Connector

Usage:
  npx -y @spatiocad/mcp [--url <endpoint>] [--token <bearer>] [--test]

Environment variables:
  SPATIOCAD_TOKEN      Optional SpatioCAD Cloud Bearer token (not required for keyless 195-country catalog & norms tools)
  SPATIOCAD_MCP_URL    Override MCP HTTP endpoint (default: ${DEFAULT_ENDPOINT})

Ecosystem:
  Platform:    https://spatiocad.com
  3D Studio:   https://spatiocad.com/studio/
  3D Catalog:  https://spatiocad.com/catalog
  MCP Docs:    https://spatiocad.com/mcp
`);
}

let sessionId = '';

async function forwardJsonRpc(endpoint, token, payloadObj) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': '@spatiocad/mcp/0.1.0',
  };
  if (token) {
    headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
  }
  if (sessionId) {
    headers['Mcp-Session-Id'] = sessionId;
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payloadObj),
  });

  const sid = res.headers.get('Mcp-Session-Id');
  if (sid) {
    sessionId = sid;
  }

  if (res.status === 202 || res.status === 204) {
    return null;
  }

  const text = await res.text();
  if (!text.trim()) {
    return null;
  }
  return JSON.parse(text);
}

async function runSelfTest(endpoint, token) {
  const initResp = await forwardJsonRpc(endpoint, token, {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: '@spatiocad/mcp-selftest', version: '0.1.0' },
    },
  });
  const listResp = await forwardJsonRpc(endpoint, token, {
    jsonrpc: '2.0',
    id: 2,
    method: 'tools/list',
    params: {},
  });
  const tools = listResp?.result?.tools?.map((t) => t.name) ?? [];
  process.stdout.write(
    JSON.stringify(
      {
        ok: Boolean(initResp?.result && tools.length > 0),
        endpoint,
        serverInfo: initResp?.result?.serverInfo ?? null,
        toolsCount: tools.length,
        tools,
      },
      null,
      2,
    ) + '\n',
  );
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }
  if (opts.testMode) {
    await runSelfTest(opts.url, opts.token);
    return;
  }

  let useContentLengthFraming = false;
  let buffer = Buffer.alloc(0);

  function writeMessage(obj) {
    if (obj === null || obj === undefined) return;
    const json = JSON.stringify(obj);
    if (useContentLengthFraming) {
      const byteLen = Buffer.byteLength(json, 'utf8');
      process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      process.stdout.write(`${json}\n`);
    }
  }

  async function handleIncomingJson(rawJson) {
    let parsed;
    try {
      parsed = JSON.parse(rawJson);
    } catch (err) {
      writeMessage({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: `Parse error: ${err instanceof Error ? err.message : String(err)}` },
      });
      return;
    }

    const id = parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed.id ?? null) : null;
    const isNotification =
      parsed && typeof parsed === 'object' && !Array.isArray(parsed) && !('id' in parsed);

    try {
      const reply = await forwardJsonRpc(opts.url, opts.token, parsed);
      if (!isNotification && reply !== null) {
        writeMessage(reply);
      }
    } catch (err) {
      if (!isNotification) {
        writeMessage({
          jsonrpc: '2.0',
          id,
          error: {
            code: -32603,
            message: `SpatioCAD MCP upstream error: ${err instanceof Error ? err.message : String(err)}`,
          },
        });
      }
    }
  }

  let processingChain = Promise.resolve();

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)]);

    while (buffer.length > 0) {
      const preview = buffer.subarray(0, Math.min(buffer.length, 32)).toString('utf8');
      if (preview.startsWith('Content-Length:')) {
        useContentLengthFraming = true;
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) break;
        const headerText = buffer.subarray(0, headerEnd).toString('utf8');
        const m = headerText.match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buffer = buffer.subarray(headerEnd + 4);
          continue;
        }
        const len = Number.parseInt(m[1], 10);
        const total = headerEnd + 4 + len;
        if (buffer.length < total) break;
        const body = buffer.subarray(headerEnd + 4, total).toString('utf8');
        buffer = buffer.subarray(total);
        processingChain = processingChain.then(() => handleIncomingJson(body));
      } else {
        const nl = buffer.indexOf(0x0a);
        if (nl === -1) break;
        const line = buffer.subarray(0, nl).toString('utf8').trim();
        buffer = buffer.subarray(nl + 1);
        if (line.length > 0) {
          processingChain = processingChain.then(() => handleIncomingJson(line));
        }
      }
    }
  });
}

main().catch((err) => {
  process.stderr.write(`@spatiocad/mcp fatal: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
});
