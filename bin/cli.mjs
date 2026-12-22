#!/usr/bin/env node
/**
 * @spatiocad/react-bim-editor CLI helper (`spatiocad-react-bim`).
 * Downloads the prebuilt closed-source SpatioCAD WebAssembly runtime into a local static folder
 * (e.g. `./public/spatiocad`) for offline / self-hosted deployments.
 */
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_CDN = 'https://spatiocad.com/embed';
const FALLBACK_CDN = 'https://spatiocad.github.io/react-bim-editor/spatiocad';
const CORE_FILES = [
  'index.html',
  'spatiocad_wasm.js',
  'spatiocad_wasm_bg.part0.bin',
  'spatiocad_wasm_bg.part1.bin',
  'projects/willa_z_dachem.dxf',
];

function printHelp() {
  console.log(`@spatiocad/react-bim-editor CLI

Usage:
  npx @spatiocad/react-bim-editor pull-wasm [targetDir] [--from <baseUrl>]

Examples:
  npx @spatiocad/react-bim-editor pull-wasm ./public/spatiocad

Docs & Ecosystem:
  Website:      https://spatiocad.com
  Online 3D:    https://spatiocad.com/studio/
  3D Catalog:   https://spatiocad.com/catalog
  MCP Server:   https://spatiocad.com/mcp
`);
}

async function downloadFile(url, destPath) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  fs.writeFileSync(destPath, buf);
  return buf.byteLength;
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];
  if (!cmd || cmd === '-h' || cmd === '--help' || cmd === 'help') {
    printHelp();
    return;
  }
  if (cmd !== 'pull-wasm' && cmd !== 'copy-assets') {
    console.error(`Unknown command: ${cmd}`);
    printHelp();
    process.exitCode = 1;
    return;
  }

  let targetDir = './public/spatiocad';
  let sourceBase = DEFAULT_CDN;
  for (let i = 1; i < args.length; i += 1) {
    if (args[i] === '--from' && args[i + 1]) {
      sourceBase = args[i + 1].replace(/\/+$/, '');
      i += 1;
    } else if (!args[i].startsWith('-')) {
      targetDir = args[i];
    }
  }

  const absTarget = path.resolve(process.cwd(), targetDir);
  console.log(`Pulling SpatioCAD WebAssembly runtime into ${absTarget}...`);
  for (const rel of CORE_FILES) {
    const dest = path.join(absTarget, rel);
    let bytes = 0;
    try {
      bytes = await downloadFile(`${sourceBase}/${rel}`, dest);
    } catch (primaryErr) {
      if (sourceBase === DEFAULT_CDN) {
        bytes = await downloadFile(`${FALLBACK_CDN}/${rel}`, dest);
      } else {
        throw primaryErr;
      }
    }
    console.log(`  ✓ ${rel} (${(bytes / 1024).toFixed(1)} KiB)`);
  }
  console.log(`\nDone! Pass options={{ baseUrl: '/spatiocad/' }} to <BimEditor />.`);
}

main().catch((err) => {
  console.error('Error:', err instanceof Error ? err.message : String(err));
  process.exitCode = 1;
});
