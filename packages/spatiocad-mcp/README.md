# `@spatiocad/mcp` — Official SpatioCAD MCP Server Connector

[![SpatioCAD Platform](https://img.shields.io/badge/SpatioCAD-spatiocad.com-0ea5e9.svg)](https://spatiocad.com)
[![Online 3D Studio](https://img.shields.io/badge/Online_Studio-2D%2F3D_%26_PBR-2563eb.svg)](https://spatiocad.com/studio/)
[![195-Country Catalog](https://img.shields.io/badge/3D_Catalog-195_Countries-10b981.svg)](https://spatiocad.com/catalog)
[![MCP Docs](https://img.shields.io/badge/Docs-spatiocad.com%2Fmcp-8b5cf6.svg)](https://spatiocad.com/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Official zero-dependency **Model Context Protocol (MCP 2025-06-18)** stdio-to-Streamable-HTTP connector for **[SpatioCAD](https://spatiocad.com)**. Connect **Claude Desktop, Claude Code, Cursor, Windsurf, VS Code, Google Antigravity, and OpenAI Codex** directly to SpatioCAD's global **195-country 3D furniture, PBR material, verified manufacturer SKU/EAN/GTIN, regional building-norms, and PDF/image floor-plan reading MCP Server** — works out of the box **without an API key** (`SPATIOCAD_TOKEN` is optional for authenticated AI rendering tools).

## Quick Start

Verify connectivity, protocol negotiation (`2025-06-18`), `ping`, tools, resources, and prompts in 1 second (no key required):

```bash
npx -y @spatiocad/mcp --test
```

### Claude Desktop / Cursor / Windsurf / VS Code (`mcp.json`)

```json
{
  "mcpServers": {
    "spatiocad": {
      "command": "npx",
      "args": ["-y", "@spatiocad/mcp"]
    }
  }
}
```

Optionally pass `"env": { "SPATIOCAD_TOKEN": "YOUR_OPTIONAL_SPATIOCAD_TOKEN" }` for authenticated SpatioCAD Cloud AI rendering tools (`ai:chat` scope).

### Claude Code CLI

```bash
claude mcp add spatiocad -- npx -y @spatiocad/mcp
```

### Direct Streamable HTTP MCP Endpoints (No `npx` required)

Clients that natively support Streamable HTTP MCP (such as ChatGPT Connectors, Claude HTTP MCP, and Antigravity) can connect directly to:

- `https://mcp.spatiocad.com/mcp`
- `https://spatiocad.com/api/mcp` (default used by `@spatiocad/mcp`)
- `https://spatiocad.com/mcp`

Full configuration guide: **[https://spatiocad.com/mcp](https://spatiocad.com/mcp)** · Agent Skills Guide: **[https://spatiocad.com/help/agent-skills](https://spatiocad.com/help/agent-skills)** · Skills Index JSON: **[https://spatiocad.com/skills/index.json](https://spatiocad.com/skills/index.json)**

### CLI Options & Environment Variables

```bash
npx -y @spatiocad/mcp [--url <endpoint>] [--token <bearer>] [--test] [--help]
```

- `--url <endpoint>` / `SPATIOCAD_MCP_URL` — Override the Streamable HTTP endpoint (default: `https://spatiocad.com/api/mcp`).
- `--token <bearer>` / `SPATIOCAD_TOKEN` — Optional SpatioCAD Cloud Bearer token (required only for `generate_photoreal_image` and `refine_photoreal_image`).
- `--test` — Run a 1-second MCP `2025-06-18` self-test (`initialize`, `ping`, `tools/list`, `resources/list`, `prompts/list`) and print a structured JSON summary.
- `--help` / `-h` — Print CLI usage, endpoints, tools, resources, templates, prompts, and skill links.

---

## Available MCP Capabilities (14 Tools · 4 Resources + 3 Templates · 4 Prompts)

### 14 Live Tools

1. **`hello_world`** — Connectivity and server version check.
2. **`search_assets`** — Full-text search (SQLite FTS5 with Polish/diacritic folding) for 3D models (`.glb`) and PBR materials filtered by world zone, country, category, room, or manufacturer.
3. **`vector_search_assets`** — Multilingual semantic vector search (`@cf/google/embeddinggemma-2`, 768-D) across EN/PL/DE queries.
4. **`hybrid_search_assets`** — Reciprocal Rank Fusion (RRF) search combining FTS5 lexical matching and semantic vectors (with optional cross-encoder reranking).
5. **`browse_assets`** — Paginated catalog browsing without a search query (`offset`, `limit`, `zone`, `countryIso2`, `countryStrict`, `kind`, `category`, `subcategory`, `room`, `manufacturer`).
6. **`list_catalog_facets`** — Live facet counts for categories, subcategories, rooms, top manufacturers, countries, and world zones.
7. **`list_asset_packs`** — List modular offline `.tar.zst` archive packs (`global-core`, `pl-starter`, `pl-bathroom`, `pl-tiles-wood`, `pl-furniture`, `pl-kitchen-doors`) with sizes, asset counts, URLs, and SHA-256 checksums.
8. **`get_asset`** — Retrieve full asset metadata, CAD dimensions, electrical specs, R2 download URLs, and regional compatibility.
9. **`list_zones`** — List all supported world zones with measurement systems, CAD units, electrical voltage/frequency/plug standards, and asset counts.
10. **`list_ai_image_models`** — List enabled Cloudflare Workers AI & AI Gateway image models, task routing defaults, ZDR flags, and token pricing (free, public).
11. **`generate_photoreal_image`** — Generate photorealistic architectural renders, drafts, region edits, moodboards, or transparent RGBA cutouts (requires `SPATIOCAD_TOKEN` with `ai:chat` scope).
12. **`refine_photoreal_image`** — Iteratively refine a previous render by `resultId` in plain English or Polish while preserving CAD geometry (requires `SPATIOCAD_TOKEN` with `ai:chat` scope).
13. **`read_pdf_plan`** — Read PDF floor plans (`pdfBase64` or HTTPS `pdfUrl`), returning page count, dimensions (`pt` / `mm`), extracted texts, room labels, vector geometry summary, and `sourceKind` (`vector_pdf` / `raster_pdf` / `hybrid_pdf`).
14. **`read_image_plan`** — Read PNG, JPEG, WebP, BMP, or GIF floor plan images (`imageBase64` or HTTPS `imageUrl`), returning exact pixel dimensions, aspect ratio, optional 1:1 `mmPerPixel` calibration (`knownDistanceMm` + `pixelPoints`), and inline preview.

### 4 Base MCP Resources & 3 Resource Templates

#### Base Resources (`resources/list`)

- `spatiocad://skills/photoreal-render` — Photorealistic architectural rendering & iterative refinement skill guide.
- `spatiocad://skills/index` — Complete index of all 25 built-in SpatioCAD Agent Skills & 15 `references/*.md` files.
- `spatiocad://skills/asset-catalog` — Multi-region 3D/PBR asset discovery, paginated search, offline packs & CAD placement guide.
- `ui://spatiocad/studio.html` — Live interactive 2D/3D CAD & BIM WebAssembly/WebGPU MCP App workspace embedding `https://spatiocad.com/embed/` (`text/html;profile=mcp-app`).

#### Resource Templates (`resources/templates/list` & `resources/read`)

- `spatiocad://skills/{slug}` — Read any of the 25 built-in SpatioCAD Agent Skills (`SKILL.md`, e.g. `spatiocad://skills/floorplan-bim-modeling`) as well as `photoreal-render`, `index`, and `asset-catalog`.
- `spatiocad://skills/{slug}/references/{reference}` — Read any of the 15 progressive-disclosure reference guides (`references/*.md`, e.g. `spatiocad://skills/floorplan-bim-modeling/references/bim-syntax-reference.md`).
- `spatiocad://skills/scripts/{script}` — Read ready-to-run helper scripts (e.g. `mcp-call.mjs`, `pdf-plan-helper.mjs`, `spatiocad-cli-export.mjs`, `pdf_plan_tool.py`).

Public HTTPS mirrors are also published at **[https://spatiocad.com/help/agent-skills](https://spatiocad.com/help/agent-skills)** and **[https://spatiocad.com/skills/index.json](https://spatiocad.com/skills/index.json)**.

### 4 MCP Prompts

- `photorealize_interior` — Transform a 3D preview or room description into a photorealistic interior render.
- `refine_render` — Apply targeted edits to a previous `result_id` while preserving geometry.
- `furniture_cutout` — Generate a furniture, plant, or decor object on a transparent RGBA PNG background.
- `read_and_calibrate_plan` — Step-by-step workflow for inspecting a PDF/image floor plan and calibrating 1:1 architectural scale.

---

## SpatioCAD Ecosystem

- **[SpatioCAD Platform](https://spatiocad.com)** — Local-first AI Agent for interior architects with true 2D DWG/DXF & 3D PBR studio
- **[SpatioCAD Online 2D/3D Studio](https://spatiocad.com/studio/)** — Browser-based 2D/3D CAD, BIM & PBR interior studio (WebAssembly + WebGPU)
- **[195-Country 3D & PBR Asset Catalog](https://spatiocad.com/catalog)** — Standardized 3D furniture, PBR finishes, SKU/EAN codes & regional ergonomic/electrical norms
- **[MCP Server Documentation](https://spatiocad.com/mcp)** — Tools, resources, prompts & authentication
- **[SpatioCAD Agent Skills Guide](https://spatiocad.com/help/agent-skills)** & **[Skills Index JSON](https://spatiocad.com/skills/index.json)** — 25 built-in Agent Skills, 15 reference docs, and downloadable CLI/PDF/MCP helper scripts
- **[For Manufacturers](https://spatiocad.com/manufacturers)** — Publish verified 3D product catalogs to architects globally
- **[Cloud 4K GPU Rendering & PDF-to-Plan](https://spatiocad.com/services)** · **[Pricing](https://spatiocad.com/pricing)**
- **[`@spatiocad/react-bim-editor`](https://www.npmjs.com/package/@spatiocad/react-bim-editor)** ([GitHub](https://github.com/SpatioCAD/react-bim-editor) · [Live Demo](https://spatiocad.github.io/react-bim-editor/)) — Embeddable React 2D floor plan & 3D BIM component
- **[`spatiocad`](https://www.npmjs.com/package/spatiocad)** — Vanilla JS / TypeScript 2D/3D floor plan & BIM embed SDK
- **Community**: [YouTube](https://www.youtube.com/@spatiocad-en) · [LinkedIn](https://www.linkedin.com/company/spatiocad/) · [X](https://x.com/spatiocad) · [Instagram](https://www.instagram.com/spatiocad/) · [Facebook](https://www.facebook.com/profile.php?id=61597948588641)

### More in Your Language

[English](https://spatiocad.com) · [Deutsch](https://spatiocad.com/de) · [Español](https://spatiocad.com/es) · [Français](https://spatiocad.com/fr) · [Italiano](https://spatiocad.com/it) · [Polski](https://spatiocad.com/pl) · [Português](https://spatiocad.com/pt) · [Nederlands](https://spatiocad.com/nl) · [日本語](https://spatiocad.com/ja) · [한국어](https://spatiocad.com/ko) · [简体中文](https://spatiocad.com/zh) · [繁體中文](https://spatiocad.com/zh-TW) · [العربية](https://spatiocad.com/ar) · [Türkçe](https://spatiocad.com/tr)
