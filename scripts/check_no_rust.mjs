#!/usr/bin/env node
/**
 * Zero-Source Policy Verifier for @spatiocad/react-bim-editor (`scripts/check_no_rust.mjs`).
 *
 * Ensures zero Rust source files, Cargo manifests, debug symbol files, DWARF debug
 * sections in binaries, source maps inside studio/WASM bundles, or private keys
 * exist anywhere in the repository.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const FORBIDDEN_FILENAMES = new Set(["Cargo.toml", "Cargo.lock", "rust-toolchain.toml"]);
const FORBIDDEN_EXTENSIONS = new Set([".rs", ".rlib", ".rmeta", ".pdb", ".dSYM"]);
const BINARY_EXTENSIONS = new Set([".dll", ".so", ".dylib", ".a", ".wasm", ".node"]);
const TEXT_EXTENSIONS = new Set([
  ".js", ".mjs", ".cjs", ".ts", ".tsx", ".mts", ".cts",
  ".json", ".md", ".txt", ".toml", ".yml", ".yaml", ".xml", ".html",
]);
const FORBIDDEN_DEBUG_SECTIONS = [
  Buffer.from(".debug_info\0"),
  Buffer.from(".debug_abbrev\0"),
  Buffer.from(".debug_line\0"),
  Buffer.from(".debug_str\0"),
];
const FORBIDDEN_PRIVATE_KEY_MARKERS = [
  ["BEGIN", "PRIVATE KEY"].join(" "),
  ["BEGIN", "RSA", "PRIVATE KEY"].join(" "),
  ["BEGIN", "EC", "PRIVATE KEY"].join(" "),
  ["BEGIN", "OPENSSH", "PRIVATE KEY"].join(" "),
];
const IGNORE_DIRS = new Set([".git", "node_modules", ".venv", "__pycache__"]);

let filesChecked = 0;
const violations = [];

function walk(entryPath) {
  const stat = fs.statSync(entryPath);
  if (stat.isDirectory()) {
    const dirName = path.basename(entryPath);
    if (IGNORE_DIRS.has(dirName)) return;
    for (const child of fs.readdirSync(entryPath)) {
      walk(path.join(entryPath, child));
    }
    return;
  }

  filesChecked += 1;
  const relPath = path.relative(ROOT, entryPath).replace(/\\/g, "/");
  const base = path.basename(entryPath);
  const ext = path.extname(entryPath).toLowerCase();

  if (FORBIDDEN_FILENAMES.has(base) || FORBIDDEN_EXTENSIONS.has(ext)) {
    violations.push(`Forbidden Rust/debug artifact: ${relPath}`);
    return;
  }

  if (ext === ".map" && (relPath.startsWith("public/spatiocad/") || relPath.startsWith("dist/spatiocad/"))) {
    violations.push(`Forbidden source map in WASM studio bundle: ${relPath}`);
    return;
  }

  if (BINARY_EXTENSIONS.has(ext)) {
    const buf = fs.readFileSync(entryPath);
    for (const section of FORBIDDEN_DEBUG_SECTIONS) {
      if (buf.includes(section)) {
        violations.push(`Unstripped DWARF debug section (${section.toString().replace(/\0/g, "")}) in ${relPath}`);
      }
    }
    return;
  }

  if (TEXT_EXTENSIONS.has(ext) && base !== "check_no_rust.mjs") {
    const content = fs.readFileSync(entryPath, "utf8");
    for (const marker of FORBIDDEN_PRIVATE_KEY_MARKERS) {
      if (content.includes(marker)) {
        violations.push(`Forbidden private key marker (${marker}) in ${relPath}`);
      }
    }
  }
}

walk(ROOT);

if (violations.length > 0) {
  console.error(`[check:no-rust] FAILED (${violations.length} violation(s)):`);
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(`[check:no-rust] PASSED (${filesChecked} files checked, zero Rust/debug/key artifacts).`);
