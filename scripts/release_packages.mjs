// Multi-registry Release Pipeline CLI for `@spatiocad/react-bim-editor`, `spatiocad`, and decoupled `@spatiocad/mcp`.
// Commands:
//   node scripts/release_packages.mjs bump <patch|minor|major|X.Y.Z>
//   node scripts/release_packages.mjs prepare
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

function resolveSubpackageDir(name) {
  const localDir = path.join(REPO_ROOT, "packages", name);
  if (fs.existsSync(path.join(localDir, "package.json"))) {
    return localDir;
  }
  const siblingDir = path.resolve(REPO_ROOT, "..", name);
  if (fs.existsSync(path.join(siblingDir, "package.json"))) {
    return siblingDir;
  }
  throw new Error(`Missing subpackage '${name}' at ${localDir} or ${siblingDir}`);
}

// SDK-track packages that share the same SemVer (e.g. 0.1.4).
// `@spatiocad/mcp` lives on the independent `agent-plugins` track (e.g. 0.3.0)
// and is intentionally decoupled from the SDK version equality check.
const SDK_VERSION_TARGETS = [
  path.join(REPO_ROOT, "package.json"),
  path.join(REPO_ROOT, "jsr.json"),
  path.join(resolveSubpackageDir("spatiocad"), "package.json"),
];

const MCP_PACKAGE_DIR = resolveSubpackageDir("spatiocad-mcp");
const MCP_PACKAGE_JSON = path.join(MCP_PACKAGE_DIR, "package.json");

function computeNextVersion(current, spec) {
  if (/^\d+\.\d+\.\d+$/.test(spec)) return spec;
  const [maj, min, pat] = current.split(".").map((n) => Number.parseInt(n, 10) || 0);
  if (spec === "major") return `${maj + 1}.0.0`;
  if (spec === "minor") return `${maj}.${min + 1}.0`;
  if (spec === "patch") return `${maj}.${min}.${pat + 1}`;
  throw new Error(`Invalid bump spec '${spec}'. Expected patch, minor, major, or X.Y.Z.`);
}

function bumpAll(spec) {
  const rootPkg = JSON.parse(fs.readFileSync(SDK_VERSION_TARGETS[0], "utf8"));
  const nextVersion = computeNextVersion(rootPkg.version || "0.1.0", spec);

  for (const file of SDK_VERSION_TARGETS) {
    if (!fs.existsSync(file)) continue;
    const json = JSON.parse(fs.readFileSync(file, "utf8"));
    json.version = nextVersion;
    fs.writeFileSync(file, `${JSON.stringify(json, null, 2)}\n`, "utf8");
  }

  const lockFile = path.join(REPO_ROOT, "package-lock.json");
  if (fs.existsSync(lockFile)) {
    const lock = JSON.parse(fs.readFileSync(lockFile, "utf8"));
    lock.version = nextVersion;
    if (lock.packages && lock.packages[""]) {
      lock.packages[""].version = nextVersion;
    }
    fs.writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`, "utf8");
  }

  console.log(`Bumped SpatioCAD SDK packages -> v${nextVersion} (@spatiocad/mcp stays decoupled)`);
  return nextVersion;
}

function sha256Hex(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function runNpmPack(pkgDir, outDir) {
  const isWin = process.platform === "win32";
  const cmd = isWin ? "cmd.exe" : "npm";
  const args = isWin
    ? ["/d", "/s", "/c", "npm", "pack", "--pack-destination", outDir]
    : ["pack", "--pack-destination", outDir];
  const stdout = execFileSync(cmd, args, {
    cwd: pkgDir,
    encoding: "utf8",
  }).trim();
  const tgzName = stdout.split(/\r?\n/).pop().trim();
  const tgzPath = path.join(outDir, tgzName);
  assert.ok(fs.existsSync(tgzPath), `Expected packed tarball at ${tgzPath}`);
  return tgzName;
}

function prepareRelease() {
  const rootPkg = JSON.parse(fs.readFileSync(SDK_VERSION_TARGETS[0], "utf8"));
  const version = rootPkg.version;

  for (const file of SDK_VERSION_TARGETS) {
    const json = JSON.parse(fs.readFileSync(file, "utf8"));
    assert.equal(
      json.version,
      version,
      `Version mismatch in ${path.relative(REPO_ROOT, file)}: ${json.version} !== ${version}`,
    );
  }

  const mcpPkg = JSON.parse(fs.readFileSync(MCP_PACKAGE_JSON, "utf8"));
  const mcpVersion = mcpPkg.version;
  assert.match(
    String(mcpVersion || ""),
    /^\d+\.\d+\.\d+$/,
    `Invalid @spatiocad/mcp version in ${path.relative(REPO_ROOT, MCP_PACKAGE_JSON)}: ${mcpVersion}`,
  );

  assert.ok(
    fs.existsSync(path.join(REPO_ROOT, "dist-lib", "index.js")),
    "Missing dist-lib/index.js — run 'npm run build:lib' before 'release:prepare'.",
  );

  const outDir = path.join(REPO_ROOT, "dist-release");
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  const packedFiles = [
    runNpmPack(REPO_ROOT, outDir),
    runNpmPack(resolveSubpackageDir("spatiocad"), outDir),
    runNpmPack(MCP_PACKAGE_DIR, outDir),
  ];

  const shaLines = packedFiles.map((name) => `${sha256Hex(path.join(outDir, name))}  ${name}`);
  fs.writeFileSync(path.join(outDir, "SHA256SUMS.txt"), `${shaLines.join("\n")}\n`, "utf8");

  const notes = [
    `## SpatioCAD React & Web SDKs v${version}`,
    "",
    "### Packages Included in This Release",
    `- **\`@spatiocad/react-bim-editor@${version}\`** — Embeddable React 18/19 2D/3D CAD & BIM component (zero-copy default runtime via \`https://spatiocad.com/embed/\` + optional offline \`pull-wasm\`)`,
    `- **\`spatiocad@${version}\`** — Zero-dependency JS/TS SDK & \`<spatiocad-floorplan>\` HTML Web Component for WordPress, Webflow, Framer, Vue, Svelte, Angular & static HTML`,
    `- **\`@spatiocad/mcp@${mcpVersion}\`** (decoupled \`agent-plugins\` track) — Official Model Context Protocol (MCP) stdio bridge to \`https://mcp.spatiocad.com/mcp\` (195-country building norms & 3D/PBR asset search)`,
    "",
    "### Instant CDN & Install Options",
    "```bash",
    "# npm (once NPM_TOKEN is active) or GitHub Packages / GitHub Release tarball:",
    "npm install @spatiocad/react-bim-editor",
    "npm install github:SpatioCAD/react-bim-editor",
    "```",
    "```html",
    "<!-- Zero-build HTML Web Component via jsDelivr CDN -->",
    `<script type="module" src="https://cdn.jsdelivr.net/gh/SpatioCAD/react-bim-editor@v${version}/packages/spatiocad/dist/index.mjs"></script>`,
    '<spatiocad-floorplan sample preset="bim-viewer" access-mode="ro" country="PL" min-height="540px"></spatiocad-floorplan>',
    "```",
    "",
    "### SHA-256 Checksums",
    "```text",
    ...shaLines,
    "```",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(outDir, "RELEASE_NOTES.md"), notes, "utf8");

  console.log(`release_packages prepare PASSED (sdk=v${version}, mcp=v${mcpVersion}):`);
  for (const name of packedFiles) {
    const sz = (fs.statSync(path.join(outDir, name)).size / 1024).toFixed(1);
    console.log(`  - ${name} (${sz} KiB)`);
  }
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "bump") {
  assert.ok(arg, "Usage: node scripts/release_packages.mjs bump <patch|minor|major|X.Y.Z>");
  bumpAll(arg);
} else if (cmd === "prepare") {
  prepareRelease();
} else {
  throw new Error(`Unknown command '${cmd || ""}'. Expected 'bump' or 'prepare'.`);
}
