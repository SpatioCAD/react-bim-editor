#!/usr/bin/env node
/**
 * @spatiocad/mcp — Official stdio-to-Streamable-HTTP Model Context Protocol bridge
 * Connects Claude Desktop, Cursor, Windsurf, VS Code, Antigravity & OpenAI Codex
 * to the SpatioCAD Global 195-Country 3D/PBR Asset, Building Norms & Plan Reader MCP Server.
 *
 * Docs: https://spatiocad.com/mcp
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ENDPOINT = 'https://spatiocad.com/api/mcp';
const PROTOCOL_VERSION = '2025-06-18';

function loadPackageVersion() {
  try {
    const pkgPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    if (typeof pkg?.version === 'string' && pkg.version.trim()) {
      return pkg.version.trim();
    }
  } catch {
    // Fallback below
  }
  return '0.1.3';
}

const PKG_VERSION = loadPackageVersion();
const USER_AGENT = `@spatiocad/mcp/${PKG_VERSION}`;

function parseArgs(argv) {
  let url = process.env.SPATIOCAD_MCP_URL || process.env.SPATIOCAD_MCP_ENDPOINT || DEFAULT_ENDPOINT;
  let token = process.env.SPATIOCAD_TOKEN || process.env.SPATIOCAD_MCP_TOKEN || '';
  let testMode = false;
  let help = false;

  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--url' && i + 1 < argv.length) {
      url = argv[i + 1];
      i += 1;
    } else if (a.startsWith('--url=')) {
      url = a.slice('--url='.length);
    } else if (a === '--token' && i + 1 < argv.length) {
      token = argv[i + 1];
      i += 1;
    } else if (a.startsWith('--token=')) {
      token = a.slice('--token='.length);
    } else if (a === '--test') {
      testMode = true;
    } else if (a === '-h' || a === '--help') {
      help = true;
    }
  }
  return { url, token, testMode, help };
}

function printHelp() {
  process.stdout.write(`@spatiocad/mcp v${PKG_VERSION} — SpatioCAD MCP Server Connector

Usage:
  npx -y @spatiocad/mcp [--url <endpoint>] [--token <bearer>] [--test]
  npx -y @spatiocad/mcp --test

Environment variables:
  SPATIOCAD_TOKEN      Optional SpatioCAD Cloud Bearer token (not required for keyless 195-country catalog, norms & plan-reading tools)
  SPATIOCAD_MCP_URL    Override MCP HTTP endpoint (default: ${DEFAULT_ENDPOINT})

Streamable HTTP Endpoints:
  https://mcp.spatiocad.com/mcp
  https://spatiocad.com/api/mcp   (default)
  https://spatiocad.com/mcp

MCP Capabilities:
  14 Tools:
    hello_world, search_assets, vector_search_assets, hybrid_search_assets,
    browse_assets, list_catalog_facets, list_asset_packs, get_asset, list_zones,
    list_ai_image_models, generate_photoreal_image, refine_photoreal_image,
    read_pdf_plan, read_image_plan
  4 Base Resources:
    spatiocad://skills/photoreal-render
    spatiocad://skills/index
    spatiocad://skills/asset-catalog
    ui://spatiocad/studio.html
  3 Resource Templates:
    spatiocad://skills/{slug}
    spatiocad://skills/{slug}/references/{reference}
    spatiocad://skills/scripts/{script}
  4 Prompts:
    photorealize_interior, refine_render, furniture_cutout, read_and_calibrate_plan

Ecosystem & Skills:
  Platform:      https://spatiocad.com
  3D Studio:     https://spatiocad.com/studio/
  3D Catalog:    https://spatiocad.com/catalog
  MCP Docs:      https://spatiocad.com/mcp
  Agent Skills:  https://spatiocad.com/help/agent-skills
  Skills Index:  https://spatiocad.com/skills/index.json
`);
}

let sessionId = '';
let sessionClosed = false;

function truncateSnippet(text, maxLen = 200) {
  const normalized = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  return `${normalized.slice(0, maxLen)}...`;
}

function parseSseJsonRpc(sseText, requestPayload) {
  const normalized = sseText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = normalized.split('\n');
  const parsedPayloads = [];

  let eventName = 'message';
  let dataLines = [];

  function flushEvent() {
    if (dataLines.length === 0) {
      eventName = 'message';
      return;
    }
    const rawData = dataLines.join('\n').trim();
    dataLines = [];
    const currentEvent = eventName;
    eventName = 'message';
    if (!rawData) return;
    if (currentEvent && currentEvent !== 'message' && currentEvent !== 'error') {
      return;
    }
    try {
      const parsed = JSON.parse(rawData);
      if (parsed && typeof parsed === 'object') {
        parsedPayloads.push(parsed);
      }
    } catch {
      // Ignore non-JSON SSE control/keepalive events
    }
  }

  for (const line of lines) {
    if (line === '') {
      flushEvent();
      continue;
    }
    if (line.startsWith(':')) {
      continue;
    }
    const colonIdx = line.indexOf(':');
    const field = colonIdx === -1 ? line : line.slice(0, colonIdx);
    let value = colonIdx === -1 ? '' : line.slice(colonIdx + 1);
    if (value.startsWith(' ')) {
      value = value.slice(1);
    }
    if (field === 'event') {
      eventName = value || 'message';
    } else if (field === 'data') {
      dataLines.push(value);
    }
  }
  flushEvent();

  if (parsedPayloads.length === 0) {
    return null;
  }

  if (Array.isArray(requestPayload)) {
    const requestedIds = new Set(
      requestPayload
        .filter((item) => item && typeof item === 'object' && 'id' in item && item.id !== undefined)
        .map((item) => item.id),
    );
    const collected = [];
    for (const item of parsedPayloads) {
      if (Array.isArray(item)) {
        for (const sub of item) {
          if (sub && typeof sub === 'object') collected.push(sub);
        }
      } else {
        collected.push(item);
      }
    }
    if (requestedIds.size === 0) {
      return null;
    }
    const matched = collected.filter(
      (item) => 'id' in item && (requestedIds.has(item.id) || item.id === null),
    );
    return matched.length > 0 ? matched : collected;
  }

  const isNotification =
    requestPayload &&
    typeof requestPayload === 'object' &&
    !('id' in requestPayload);
  if (isNotification) {
    return null;
  }

  const reqId = requestPayload && typeof requestPayload === 'object' ? requestPayload.id : undefined;
  if (reqId !== undefined) {
    for (const item of parsedPayloads) {
      if (Array.isArray(item)) {
        const found = item.find((sub) => sub && typeof sub === 'object' && sub.id === reqId);
        if (found) return found;
      } else if (item.id === reqId) {
        return item;
      }
    }
  }

  return parsedPayloads[parsedPayloads.length - 1];
}

async function forwardJsonRpc(endpoint, token, payloadObj) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': USER_AGENT,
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
    sessionClosed = false;
  }

  if (res.status === 202 || res.status === 204) {
    return null;
  }

  const contentType = (res.headers.get('content-type') || '').toLowerCase();
  const text = await res.text();

  if (!res.ok) {
    if (contentType.includes('text/event-stream')) {
      const sseReply = parseSseJsonRpc(text, payloadObj);
      if (sseReply !== null) {
        return sseReply;
      }
    } else if (
      contentType.includes('application/json') ||
      text.trim().startsWith('{') ||
      text.trim().startsWith('[')
    ) {
      try {
        return JSON.parse(text);
      } catch {
        // Fall through to structured HTTP error
      }
    }
    const snippet = truncateSnippet(text);
    const statusLabel = `${res.status}${res.statusText ? ` ${res.statusText}` : ''}`;
    throw new Error(`HTTP ${statusLabel}${snippet ? `: ${snippet}` : ''}`);
  }

  if (!text.trim()) {
    return null;
  }

  if (contentType.includes('text/event-stream')) {
    return parseSseJsonRpc(text, payloadObj);
  }

  try {
    return JSON.parse(text);
  } catch (err) {
    const snippet = truncateSnippet(text);
    throw new Error(
      `Invalid JSON response (HTTP ${res.status}): ${err instanceof Error ? err.message : String(err)}${snippet ? ` [${snippet}]` : ''}`,
    );
  }
}

async function closeSession(endpoint, token) {
  if (sessionClosed || !sessionId) return;
  sessionClosed = true;

  const headers = {
    'User-Agent': USER_AGENT,
    'Mcp-Session-Id': sessionId,
  };
  if (token) {
    headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  if (typeof timer.unref === 'function') {
    timer.unref();
  }

  try {
    await fetch(endpoint, {
      method: 'DELETE',
      headers,
      signal: controller.signal,
    });
  } catch {
    // Best-effort session teardown
  } finally {
    clearTimeout(timer);
  }
}

async function runSelfTest(endpoint, token) {
  try {
    const initResp = await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: { name: '@spatiocad/mcp-selftest', version: PKG_VERSION },
      },
    });

    await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      method: 'notifications/initialized',
    });

    const pingResp = await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      id: 2,
      method: 'ping',
      params: {},
    });

    const toolsResp = await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/list',
      params: {},
    });

    const resourcesResp = await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      id: 4,
      method: 'resources/list',
      params: {},
    });

    const promptsResp = await forwardJsonRpc(endpoint, token, {
      jsonrpc: '2.0',
      id: 5,
      method: 'prompts/list',
      params: {},
    });

    const tools = toolsResp?.result?.tools?.map((t) => t.name) ?? [];
    const resources = resourcesResp?.result?.resources?.map((r) => r.uri ?? r.name) ?? [];
    const prompts = promptsResp?.result?.prompts?.map((p) => p.name) ?? [];

    const summary = {
      ok: Boolean(
        initResp?.result &&
          !initResp?.error &&
          pingResp?.result !== undefined &&
          !pingResp?.error &&
          !toolsResp?.error &&
          tools.length > 0 &&
          !resourcesResp?.error &&
          !promptsResp?.error,
      ),
      endpoint,
      protocolVersion: initResp?.result?.protocolVersion ?? null,
      serverInfo: initResp?.result?.serverInfo ?? null,
      toolsCount: tools.length,
      resourcesCount: resources.length,
      promptsCount: prompts.length,
      tools,
      resources,
      prompts,
    };

    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
    if (!summary.ok) {
      process.exitCode = 1;
    }
  } finally {
    await closeSession(endpoint, token);
  }
}

function findHeaderSeparator(buf) {
  const crlfIdx = buf.indexOf('\r\n\r\n');
  const lfIdx = buf.indexOf('\n\n');
  if (crlfIdx === -1 && lfIdx === -1) return null;
  if (crlfIdx !== -1 && (lfIdx === -1 || crlfIdx <= lfIdx)) {
    return { index: crlfIdx, sepLen: 4 };
  }
  return { index: lfIdx, sepLen: 2 };
}

const HEADER_LINE_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+:\s*[^\r\n]*$/;
const PARTIAL_HEADER_LINE_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+(?::[^\r\n]*)?$/;

function isContentLengthHeaderStart(buf) {
  const head = buf.subarray(0, Math.min(buf.length, 4096)).toString('utf8');
  const trimmed = head.trimStart();
  if (!trimmed || trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return false;
  }
  if (/^content-length\s*:/i.test(head)) {
    return true;
  }
  const sep = findHeaderSeparator(buf);
  if (sep) {
    const headerText = buf.subarray(0, sep.index).toString('utf8');
    return /^content-length\s*:/im.test(headerText);
  }
  const lines = head.split(/\r?\n/);
  if (!HEADER_LINE_RE.test(lines[0])) {
    return false;
  }
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (lines[i].length > 0 && !HEADER_LINE_RE.test(lines[i])) {
      return false;
    }
  }
  const last = lines[lines.length - 1];
  if (last.length > 0 && !PARTIAL_HEADER_LINE_RE.test(last)) {
    return false;
  }
  return true;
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

    const isBatch = Array.isArray(parsed);
    const id = !isBatch && parsed && typeof parsed === 'object' ? (parsed.id ?? null) : null;
    const isSingleNotification =
      !isBatch &&
      parsed &&
      typeof parsed === 'object' &&
      (!('id' in parsed) || parsed.id === undefined);
    const hasBatchRequest =
      isBatch &&
      parsed.some((item) => item && typeof item === 'object' && 'id' in item && item.id !== undefined);

    try {
      const reply = await forwardJsonRpc(opts.url, opts.token, parsed);
      if (isBatch) {
        if (reply !== null && (hasBatchRequest || !Array.isArray(reply))) {
          if (Array.isArray(reply)) {
            if (reply.length > 0) writeMessage(reply);
          } else {
            writeMessage(reply);
          }
        }
      } else if (!isSingleNotification && reply !== null) {
        writeMessage(reply);
      }
    } catch (err) {
      const errorMessage = `SpatioCAD MCP upstream error: ${err instanceof Error ? err.message : String(err)}`;
      if (isBatch) {
        if (parsed.length === 0) {
          writeMessage({
            jsonrpc: '2.0',
            id: null,
            error: { code: -32603, message: errorMessage },
          });
        } else if (hasBatchRequest) {
          const batchErrors = parsed
            .filter((item) => item && typeof item === 'object' && 'id' in item && item.id !== undefined)
            .map((item) => ({
              jsonrpc: '2.0',
              id: item.id,
              error: { code: -32603, message: errorMessage },
            }));
          if (batchErrors.length > 0) {
            writeMessage(batchErrors);
          }
        }
      } else if (!isSingleNotification) {
        writeMessage({
          jsonrpc: '2.0',
          id,
          error: {
            code: -32603,
            message: errorMessage,
          },
        });
      }
    }
  }

  let processingChain = Promise.resolve();
  let signalHandled = false;

  async function handleSignalExit() {
    if (signalHandled) return;
    signalHandled = true;
    await processingChain.catch(() => {});
    await closeSession(opts.url, opts.token);
    process.exit(0);
  }

  process.on('SIGINT', () => {
    void handleSignalExit();
  });
  process.on('SIGTERM', () => {
    void handleSignalExit();
  });

  process.stdin.on('data', (chunk) => {
    buffer = Buffer.concat([buffer, Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)]);

    while (buffer.length > 0) {
      while (buffer.length > 0 && (buffer[0] === 0x0a || buffer[0] === 0x0d)) {
        buffer = buffer.subarray(1);
      }
      if (buffer.length === 0) break;

      if (isContentLengthHeaderStart(buffer)) {
        const sep = findHeaderSeparator(buffer);
        if (!sep) break;
        const headerText = buffer.subarray(0, sep.index).toString('utf8');
        const m = headerText.match(/^Content-Length\s*:\s*(\d+)/im);
        const bodyStart = sep.index + sep.sepLen;
        if (!m) {
          buffer = buffer.subarray(bodyStart);
          continue;
        }
        useContentLengthFraming = true;
        const len = Number.parseInt(m[1], 10);
        const total = bodyStart + len;
        if (buffer.length < total) break;
        const body = buffer.subarray(bodyStart, total).toString('utf8');
        buffer = buffer.subarray(total);
        if (body.trim().length > 0) {
          processingChain = processingChain.then(() => handleIncomingJson(body));
        }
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

  process.stdin.on('end', () => {
    const trailing = buffer.toString('utf8').trim();
    buffer = Buffer.alloc(0);
    if (trailing.length > 0 && !isContentLengthHeaderStart(Buffer.from(trailing, 'utf8'))) {
      processingChain = processingChain.then(() => handleIncomingJson(trailing));
    }
    processingChain = processingChain.then(() => closeSession(opts.url, opts.token));
  });
}

main().catch((err) => {
  process.stderr.write(`@spatiocad/mcp fatal: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
});
