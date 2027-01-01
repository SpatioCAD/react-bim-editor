#!/usr/bin/env node
/**
 * Canonical WebAssembly Sync for @spatiocad/react-bim-editor (`scripts/sync_wasm.mjs`).
 *
 * Delegates to `spatiocad-web/scripts/sync_canonical_wasm.mjs` when a local
 * `spatiocad-web` checkout is available, or falls back to fetching the live
 * canonical manifest at https://spatiocad.com/studio/wasm-manifest.json.
 *
 * Syncs verified WASM chunks, JS glue, worker, snippets, wasm-manifest.json,
 * and (when local) curated assets/ & projects/ into BOTH:
 *   - public/spatiocad/
 *   - dist/spatiocad/
 *
 * Does NOT modify dist-lib/ or bump root package.json (held at 0.1.2).
 */
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_STUDIO_DIR = path.join(ROOT, "public", "spatiocad");
const DIST_STUDIO_DIR = path.join(ROOT, "dist", "spatiocad");
const DEFAULT_REMOTE_MANIFEST = "https://spatiocad.com/studio/wasm-manifest.json";
const MAX_PART_BYTES = 25 * 1024 * 1024;
const FORBIDDEN_RUST_RE = /(\.rs$|^Cargo\.toml$|^Cargo\.lock$|^rust-toolchain\.toml$|\.pdb$|\.rlib$|\.rmeta$|\.dSYM$|\.map$)/i;
const REQUIRED_RUNTIME_FILES = [
  "spatiocad_wasm.js",
  "spatio_scene_worker.js",
  "spatiocad_wasm_bg.part0.bin",
  "spatiocad_wasm_bg.part1.bin",
];

function sha256Hex(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function parseArgs(argv) {
  const opts = { source: "", verifyOnly: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--source" && argv[i + 1]) {
      opts.source = argv[++i];
    } else if (arg.startsWith("--source=")) {
      opts.source = arg.slice("--source=".length);
    } else if (arg === "--verify-only") {
      opts.verifyOnly = true;
    }
  }
  if (!opts.source && process.env.SPATIOCAD_WASM_SOURCE) {
    opts.source = process.env.SPATIOCAD_WASM_SOURCE;
  }
  return opts;
}

function findLocalCanonicalSyncScript() {
  const candidates = [];
  if (process.env.SPATIOCAD_WEB_DIR) {
    candidates.push(path.resolve(process.env.SPATIOCAD_WEB_DIR));
  }
  candidates.push(
    path.resolve(ROOT, "..", "spatiocad-web"),
    path.resolve(ROOT, "..", "..", "spatiocad-web"),
    path.join(os.homedir(), ".gemini", "antigravity", "scratch", "arch-cad", "spatiocad-web"),
  );
  for (const webDir of candidates) {
    const scriptPath = path.join(webDir, "scripts", "sync_canonical_wasm.mjs");
    if (fs.existsSync(scriptPath)) {
      return { webDir, scriptPath };
    }
  }
  return null;
}

function patchIndexHtml(loaderPath, versionTag) {
  assert.ok(fs.existsSync(loaderPath), `Missing loader file: ${loaderPath}`);
  const orig = fs.readFileSync(loaderPath, "utf8");
  const updated = orig
    .replace(/(const\s+WASM_BUILD_TAG\s*=\s*["'])[^"']+(['"])/g, `$1${versionTag}$2`)
    .replace(/(spatiocad_wasm\.js\?v=)(?:\$\{WASM_BUILD_TAG\}|[^"'`&\s]+)/g, `$1${versionTag}`)
    .replace(/(spatio_scene_worker\.js\?v=)(?:\$\{WASM_BUILD_TAG\}|[^"'`&\s]+)/g, `$1${versionTag}`)
    .replace(/(spatiocad_wasm_bg\.part0\.bin\?v=)(?:\$\{WASM_BUILD_TAG\}|[^"'`&\s]+)/g, `$1${versionTag}`)
    .replace(/(spatiocad_wasm_bg\.part1\.bin\?v=)(?:\$\{WASM_BUILD_TAG\}|[^"'`&\s]+)/g, `$1${versionTag}`);
  assert.ok(updated.includes('DecompressionStream("gzip")'), `Streaming gzip loader missing in ${loaderPath}`);
  assert.ok(updated.includes(versionTag), `Failed to patch WASM_BUILD_TAG=${versionTag} in ${loaderPath}`);
  fs.writeFileSync(loaderPath, updated, "utf8");
}

function assertCleanTarget(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (FORBIDDEN_RUST_RE.test(entry.name)) {
      throw new Error(`Forbidden source/debug artifact in ${dir}: ${full}`);
    }
    if (entry.isDirectory()) {
      assertCleanTarget(full);
    }
  }
}

async function verifyTargetDir(dir, manifest) {
  assertCleanTarget(dir);
  const localManifest = JSON.parse(fs.readFileSync(path.join(dir, "wasm-manifest.json"), "utf8"));
  assert.equal(localManifest.versionTag, manifest.versionTag, `versionTag mismatch in ${dir}`);
  for (const name of REQUIRED_RUNTIME_FILES) {
    const spec = manifest.files?.[name];
    assert.ok(spec && typeof spec.sha256 === "string", `Manifest missing entry for ${name}`);
    const filePath = path.join(dir, name);
    const buf = fs.readFileSync(filePath);
    assert.equal(buf.length, spec.bytes, `Byte size mismatch for ${filePath}`);
    assert.equal(sha256Hex(buf), spec.sha256, `SHA-256 mismatch for ${filePath}`);
    if (name.endsWith(".bin")) {
      assert.ok(buf.length < MAX_PART_BYTES, `${filePath} exceeds 25 MiB limit`);
    }
  }
  for (const [rel, spec] of Object.entries(manifest.snippets ?? {})) {
    const filePath = path.join(dir, "snippets", ...rel.split("/"));
    const buf = fs.readFileSync(filePath);
    assert.equal(buf.length, spec.bytes, `Byte size mismatch for snippet ${filePath}`);
    assert.equal(sha256Hex(buf), spec.sha256, `SHA-256 mismatch for snippet ${filePath}`);
  }
  const indexHtml = fs.readFileSync(path.join(dir, "index.html"), "utf8");
  const m = /const\s+WASM_BUILD_TAG\s*=\s*["']([^"']+)["']/.exec(indexHtml);
  assert.ok(m && m[1] === manifest.versionTag, `WASM_BUILD_TAG mismatch in ${path.join(dir, "index.html")}`);
}

async function syncFromRemoteManifest(manifestUrl, verifyOnly) {
  const baseUrl = manifestUrl.slice(0, manifestUrl.lastIndexOf("/") + 1);
  const resp = await fetch(manifestUrl, { headers: { Accept: "application/json" } });
  if (!resp.ok) {
    throw new Error(`Failed to fetch canonical manifest ${manifestUrl}: HTTP ${resp.status}`);
  }
  const manifest = await resp.json();
  assert.equal(manifest.schemaVersion, 1, `Unsupported schemaVersion: ${manifest.schemaVersion}`);

  const targets = [PUBLIC_STUDIO_DIR, DIST_STUDIO_DIR];
  if (verifyOnly) {
    for (const dir of targets) {
      await verifyTargetDir(dir, manifest);
      console.log(`[sync:wasm] Verified ${dir} == ${manifest.versionTag}`);
    }
    return;
  }

  const verifiedFiles = new Map();
  for (const name of REQUIRED_RUNTIME_FILES) {
    const spec = manifest.files?.[name];
    assert.ok(spec && typeof spec.sha256 === "string", `Manifest missing ${name}`);
    const url = spec.url || new URL(name, baseUrl).toString();
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Failed to download ${url}: HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    assert.equal(buf.length, spec.bytes, `Byte size mismatch for ${name}`);
    assert.equal(sha256Hex(buf), spec.sha256, `SHA-256 mismatch for ${name}`);
    if (name.endsWith(".bin")) {
      assert.ok(buf.length < MAX_PART_BYTES, `${name} exceeds 25 MiB limit`);
    }
    verifiedFiles.set(name, buf);
  }

  const verifiedSnippets = new Map();
  for (const [rel, spec] of Object.entries(manifest.snippets ?? {})) {
    const url = new URL(`snippets/${rel}`, baseUrl).toString();
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Failed to download ${url}: HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    assert.equal(buf.length, spec.bytes, `Byte size mismatch for snippets/${rel}`);
    assert.equal(sha256Hex(buf), spec.sha256, `SHA-256 mismatch for snippets/${rel}`);
    verifiedSnippets.set(rel, buf);
  }

  const manifestText = `${JSON.stringify(manifest, null, 2)}\n`;
  for (const dir of targets) {
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, buf] of verifiedFiles.entries()) {
      fs.writeFileSync(path.join(dir, name), buf);
    }
    const snippetsDir = path.join(dir, "snippets");
    fs.rmSync(snippetsDir, { recursive: true, force: true });
    for (const [rel, buf] of verifiedSnippets.entries()) {
      const dest = path.join(snippetsDir, ...rel.split("/"));
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
    }
    fs.writeFileSync(path.join(dir, "wasm-manifest.json"), manifestText, "utf8");
    patchIndexHtml(path.join(dir, "index.html"), manifest.versionTag);
    await verifyTargetDir(dir, manifest);
    console.log(`[sync:wasm] Synced & verified ${dir} (versionTag=${manifest.versionTag})`);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const localCanonical = findLocalCanonicalSyncScript();

  if (localCanonical) {
    const { syncCanonicalWasm } = await import(pathToFileURL(localCanonical.scriptPath).href);
    const localStudioManifest = path.join(localCanonical.webDir, "public", "studio", "wasm-manifest.json");
    const source = opts.source || (fs.existsSync(localStudioManifest) ? localStudioManifest : DEFAULT_REMOTE_MANIFEST);
    await syncCanonicalWasm({
      source,
      targetDir: PUBLIC_STUDIO_DIR,
      alsoDir: DIST_STUDIO_DIR,
      loader: "index.html",
      skipAssets: false,
      syncAssets: !/^https?:\/\//i.test(source),
      syncProjects: !/^https?:\/\//i.test(source),
      verifyOnly: opts.verifyOnly,
    });
    return;
  }

  const remoteSource = opts.source && /^https?:\/\//i.test(opts.source)
    ? opts.source
    : DEFAULT_REMOTE_MANIFEST;
  await syncFromRemoteManifest(remoteSource, opts.verifyOnly);
}

main().catch((err) => {
  console.error(`[sync:wasm] FAILED: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
