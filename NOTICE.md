# Licensing & Closed-Source Engine Notice

## 1. Open-Source MIT Components

The following portions of this repository (`SpatioCAD/react-bim-editor`) are open-source software licensed under the **MIT License** (see [`LICENSE`](./LICENSE)):

- React component wrapper, hooks, and TypeScript definitions (`src/`)
- Typed `postMessage` host bridge (`src/protocol.ts`)
- Interactive demo application (`demo/`, `index.html`)
- Build, asset-packaging, and verification scripts (`scripts/`)
- GitHub Actions workflow and repository documentation

## 2. Closed-Source Proprietary SpatioCAD WebAssembly Engine

The compiled WebAssembly CAD/BIM runtime artifacts located under `public/spatiocad/` — including but not limited to:

- `public/spatiocad/spatiocad_wasm_bg.part0.bin`
- `public/spatiocad/spatiocad_wasm_bg.part1.bin`
- `public/spatiocad/spatiocad_wasm.js`
- `public/spatiocad/snippets/`
- `public/spatiocad/assets/` and `public/spatiocad/projects/`

are **closed-source proprietary software of [SpatioCAD](https://spatiocad.com)** ([Online 2D/3D Studio](https://spatiocad.com/studio/) · [195-Country 3D & PBR Catalog](https://spatiocad.com/catalog) · [MCP Server](https://spatiocad.com/mcp) · [Manufacturers](https://spatiocad.com/manufacturers)).

- The underlying Rust CAD/BIM/3D engine source code is **NOT** open-sourced, **NOT** included in this repository, and **NOT** licensed under the MIT License.
- Distribution of this repository grants permission to embed and run the compiled SpatioCAD WebAssembly artifacts via the `@spatiocad/react-bim-editor` wrapper and demo application as provided. Reverse engineering, decompilation, or redistribution of the proprietary engine outside its intended embed/hosting usage is prohibited unless expressly authorized by SpatioCAD.
