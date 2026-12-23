# `@spatiocad/mcp` — Official SpatioCAD MCP Server Connector

[![SpatioCAD Platform](https://img.shields.io/badge/SpatioCAD-spatiocad.com-0ea5e9.svg)](https://spatiocad.com)
[![Online 3D Studio](https://img.shields.io/badge/Online_Studio-2D%2F3D_%26_PBR-2563eb.svg)](https://spatiocad.com/studio/)
[![195-Country Catalog](https://img.shields.io/badge/3D_Catalog-195_Countries-10b981.svg)](https://spatiocad.com/catalog)
[![MCP Docs](https://img.shields.io/badge/Docs-spatiocad.com%2Fmcp-8b5cf6.svg)](https://spatiocad.com/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Official zero-dependency **Model Context Protocol (MCP)** stdio connector for **[SpatioCAD](https://spatiocad.com)**. Connect **Claude Desktop, Claude Code, Cursor, Windsurf, VS Code, Google Antigravity, and OpenAI Codex** directly to SpatioCAD's global **195-country 3D furniture, PBR material, verified manufacturer SKU/EAN/GTIN, and regional building-norms catalog** — works out of the box **without an API key** (`SPATIOCAD_TOKEN` is optional for authenticated cloud features).

## Quick Start

Verify connectivity in 1 second (no key required):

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

Optionally pass `"env": { "SPATIOCAD_TOKEN": "YOUR_OPTIONAL_SPATIOCAD_TOKEN" }` for authenticated SpatioCAD Cloud account tools.

### Claude Code CLI

```bash
claude mcp add spatiocad -- npx -y @spatiocad/mcp
```

### Direct Streamable HTTP MCP Endpoint (No `npx` required)

Clients that natively support Streamable HTTP MCP (such as ChatGPT Connectors, Claude HTTP MCP, and Antigravity) can connect directly to:

- `https://mcp.spatiocad.com/mcp`
- `https://spatiocad.com/api/mcp`

Full configuration guide: **[https://spatiocad.com/mcp](https://spatiocad.com/mcp)**

---

## SpatioCAD Ecosystem

- **[SpatioCAD Platform](https://spatiocad.com)** — Local-first AI Agent for interior architects with true 2D DWG/DXF & 3D PBR studio
- **[SpatioCAD Online 2D/3D Studio](https://spatiocad.com/studio/)** — Browser-based 2D/3D CAD, BIM & PBR interior studio (WebAssembly + WebGPU)
- **[195-Country 3D & PBR Asset Catalog](https://spatiocad.com/catalog)** — Standardized 3D furniture, PBR finishes, SKU/EAN codes & regional ergonomic/electrical norms
- **[MCP Server Documentation](https://spatiocad.com/mcp)** — Tools, domain skills & authentication
- **[For Manufacturers](https://spatiocad.com/manufacturers)** — Publish verified 3D product catalogs to architects globally
- **[Cloud 4K GPU Rendering & PDF-to-Plan](https://spatiocad.com/services)** · **[Pricing](https://spatiocad.com/pricing)**
- **[`@spatiocad/react-bim-editor`](https://www.npmjs.com/package/@spatiocad/react-bim-editor)** ([GitHub](https://github.com/SpatioCAD/react-bim-editor) · [Live Demo](https://spatiocad.github.io/react-bim-editor/)) — Embeddable React 2D floor plan & 3D BIM component
- **[`spatiocad`](https://www.npmjs.com/package/spatiocad)** — Vanilla JS / TypeScript 2D/3D floor plan & BIM embed SDK
- **Community**: [YouTube](https://www.youtube.com/@spatiocad-en) · [LinkedIn](https://www.linkedin.com/company/spatiocad/) · [X](https://x.com/spatiocad) · [Instagram](https://www.instagram.com/spatiocad/) · [Facebook](https://www.facebook.com/profile.php?id=61597948588641)

### More in Your Language

[English](https://spatiocad.com) · [Deutsch](https://spatiocad.com/de) · [Español](https://spatiocad.com/es) · [Français](https://spatiocad.com/fr) · [Italiano](https://spatiocad.com/it) · [Polski](https://spatiocad.com/pl) · [Português](https://spatiocad.com/pt) · [Nederlands](https://spatiocad.com/nl) · [日本語](https://spatiocad.com/ja) · [한국어](https://spatiocad.com/ko) · [简体中文](https://spatiocad.com/zh) · [繁體中文](https://spatiocad.com/zh-TW) · [العربية](https://spatiocad.com/ar) · [Türkçe](https://spatiocad.com/tr)
