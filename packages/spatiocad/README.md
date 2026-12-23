# `spatiocad` — Official JavaScript & TypeScript BIM / Floor-Plan Embed SDK

[![SpatioCAD Platform](https://img.shields.io/badge/SpatioCAD-spatiocad.com-0ea5e9.svg)](https://spatiocad.com)
[![Online 3D Studio](https://img.shields.io/badge/Online_Studio-2D%2F3D_%26_PBR-2563eb.svg)](https://spatiocad.com/studio/)
[![195-Country Catalog](https://img.shields.io/badge/3D_Catalog-195_Countries-10b981.svg)](https://spatiocad.com/catalog)
[![MCP Server](https://img.shields.io/badge/AI_Plugin-MCP_Server-8b5cf6.svg)](https://spatiocad.com/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Framework-agnostic **JavaScript & TypeScript Embed SDK** for **[SpatioCAD](https://spatiocad.com)** — embed interactive **read-only 2D DXF/DWG architectural floor plans**, **2D + 3D BIM walkthrough viewers**, or **full interior configurators** into any HTML, Astro, Vue, Svelte, Next.js, WordPress, or Webflow site.

> Using **React**? Install **[`@spatiocad/react-bim-editor`](https://www.npmjs.com/package/@spatiocad/react-bim-editor)** ([Live Demo](https://spatiocad.github.io/react-bim-editor/)).  
> Connecting **Claude, Cursor, or ChatGPT via MCP**? Run **`npx -y @spatiocad/mcp`** ([MCP Docs](https://spatiocad.com/mcp)).

---

## Install

```bash
npm install spatiocad
```

## Keyless Demo Mode & Optional SDK Key (`apiKey`)

`spatiocad` JS embeds and `<spatiocad-floorplan>` work immediately **without an `apiKey`** in **keyless Demo Version mode** — all 2D/3D/BIM, inspection, export, and print features run normally while displaying a small bottom-right `"Demo Version"` logo watermark and watermarking visual exports and browser prints.

To remove watermarks for production deployments, create a free or commercial developer **SDK key** (`sc_live_...`) at **[spatiocad.com/account](https://spatiocad.com/account)**. `mount()` and `<spatiocad-floorplan>` transmit your key via the `cadcraft:auth-sdk` `postMessage` handshake (never in iframe query strings). Passing an explicitly invalid, expired, or domain-mismatched `apiKey` fails closed with an error.

## Embed a Read-Only 2D Floor Plan in 3 Lines

```ts
import { mount } from 'spatiocad';

const viewer = mount('#apartment-plan', {
  // Optional: omit apiKey for keyless Demo Version mode, or get a key at https://spatiocad.com/account to remove watermarks
  apiKey: 'sc_live_eu_your_sdk_key_here',
  preset: 'floor-plan', // Strict read-only ('ro') pan & zoom 2D view, zero authoring toolbars
  country: 'PL',
  projectUrl: 'https://example.com/plans/apartment-74m2.dxf',
  minHeight: 520,
});

// Dynamically switch between 2D / 3D or Read-Only / Read-Write at runtime:
// await viewer.setEmbedConfig({ preset: 'bim-viewer', accessMode: 'ro' });
```

### HTML Web Component

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/gh/SpatioCAD/react-bim-editor@v0.1.1/packages/spatiocad/dist/index.mjs"
></script>

<!-- Works with zero attributes in keyless Demo Version mode; add api-key="sc_live_..." to remove watermarks -->
<spatiocad-floorplan
  preset="floor-plan"
  country="PL"
  sample
  min-height="520px"
></spatiocad-floorplan>
```

---

## SpatioCAD Ecosystem

- **[SpatioCAD.com](https://spatiocad.com)** — Local-first AI Agent for interior architects & 2D/3D BIM Studio
- **[SpatioCAD Online 2D/3D Studio](https://spatiocad.com/studio/)** — Full browser 2D/3D CAD & PBR workspace (WebAssembly + WebGPU)
- **[195-Country 3D Furniture, PBR Material & Norms Catalog](https://spatiocad.com/catalog)** — Verified manufacturer SKU/EAN/GTIN models & regional building standards
- **[SpatioCAD MCP Server & AI Skills](https://spatiocad.com/mcp)** — Connect ChatGPT, Claude & Antigravity to live room geometry and regional catalogs
- **[For Manufacturers](https://spatiocad.com/manufacturers)** — Onboard verified 3D product catalogs globally
- **[Cloud 4K GPU Rendering & PDF Floor-Plan Digitization](https://spatiocad.com/services)** · **[Pricing](https://spatiocad.com/pricing)**
- **[GitHub Organization](https://github.com/SpatioCAD)** — [`@spatiocad/react-bim-editor`](https://github.com/SpatioCAD/react-bim-editor) & [`spatiocad-releases`](https://github.com/SpatioCAD/spatiocad-releases)
- **Community**: [YouTube](https://www.youtube.com/@spatiocad-en) · [LinkedIn](https://www.linkedin.com/company/spatiocad/) · [X](https://x.com/spatiocad) · [Instagram](https://www.instagram.com/spatiocad/) · [Facebook](https://www.facebook.com/profile.php?id=61597948588641)

### More in Your Language

[English](https://spatiocad.com) · [Deutsch](https://spatiocad.com/de) · [Español](https://spatiocad.com/es) · [Français](https://spatiocad.com/fr) · [Italiano](https://spatiocad.com/it) · [Polski](https://spatiocad.com/pl) · [Português](https://spatiocad.com/pt) · [Nederlands](https://spatiocad.com/nl) · [日本語](https://spatiocad.com/ja) · [한국어](https://spatiocad.com/ko) · [简体中文](https://spatiocad.com/zh) · [繁體中文](https://spatiocad.com/zh-TW) · [العربية](https://spatiocad.com/ar) · [Türkçe](https://spatiocad.com/tr)
