# React Floor Plan Editor & BIM/CAD Viewer (`@spatiocad/react-bim-editor`)

[![SpatioCAD Platform](https://img.shields.io/badge/SpatioCAD-spatiocad.com-0ea5e9.svg)](https://spatiocad.com)
[![Online 3D Studio](https://img.shields.io/badge/Online_Studio-2D%2F3D_%26_PBR-2563eb.svg)](https://spatiocad.com/studio/)
[![3D & PBR Catalog](https://img.shields.io/badge/3D_Catalog-195_Countries-10b981.svg)](https://spatiocad.com/catalog)
[![MCP Server](https://img.shields.io/badge/AI_Plugin-MCP_Server-8b5cf6.svg)](https://spatiocad.com/mcp)
[![Live Demo](https://img.shields.io/badge/React_Demo-GitHub_Pages-2ea44f.svg)](https://spatiocad.github.io/react-bim-editor/)
[![Open in StackBlitz](https://img.shields.io/badge/StackBlitz-1--Click_Starter-1389fd.svg)](https://stackblitz.com/github/SpatioCAD/react-bim-editor/tree/main/examples/vite-react-starter)
[![Open in CodeSandbox](https://img.shields.io/badge/CodeSandbox-1--Click_Starter-151515.svg)](https://codesandbox.io/p/sandbox/github/SpatioCAD/react-bim-editor/tree/main/examples/vite-react-starter)
[![License: MIT (Wrapper & Demo)](https://img.shields.io/badge/License-MIT_(Wrapper_%26_Demo)-blue.svg)](./LICENSE)
[![Engine: Closed-Source Proprietary WASM](https://img.shields.io/badge/WASM_Engine-Closed--Source_Proprietary-orange.svg)](./NOTICE.md)

An embeddable **React 2D/3D floor plan editor** (`floor-plan-editor`), **BIM/CAD viewer**, **read-only 2D website floor plan widget**, and **interactive interior configurator** powered by the compiled **[SpatioCAD](https://spatiocad.com) WebAssembly + WebGPU** engine. Drop either a clean full-bleed 2D floor plan viewer or a full DWG/DXF/PDF drafting and 3D PBR interior architecture workspace into any React application with live theme, color token, and feature-group configuration.

**Quick Links:** **[SpatioCAD.com](https://spatiocad.com)** · **[Online 2D/3D Studio](https://spatiocad.com/studio/)** · **[195-Country 3D & PBR Catalog](https://spatiocad.com/catalog)** · **[MCP Server for ChatGPT & Claude](https://spatiocad.com/mcp)** · **[For Manufacturers](https://spatiocad.com/manufacturers)** · **[Interactive React Embed Demo →](https://spatiocad.github.io/react-bim-editor/)**

---

## Why `@spatiocad/react-bim-editor`?

- **One Component — From Read-Only Website Floor Plan to Full BIM Studio**: Pick a preset (`'floor-plan'`, `'bim-viewer'`, `'floor-plan-editor'`, `'interior-configurator'`, `'full'`), switch between **`'ro'` (Read-Only)** and **`'rw'` (Read-Write)** modes, and enable/disable **7 coarse feature groups** (`plan2d`, `view3d`, `render`, `drafting`, `library`, `ai`, `projectIo`) without reloading the iframe.
- **195 Countries, Units & Onboarding Control**: Enforce any ISO-2 country (`country: 'PL' | 'DE' | 'US' | ...`) to configure metric/imperial units, sheet norms, and regional product catalogs automatically, and control first-run onboarding (`onboarding: 'skip' | 'auto' | 'force'`).
- **Full 2D/3D CAD & BIM in the Browser**: Open, edit, inspect, and export **DXF, DWG, GLB, SVG, PNG, and PDF** directly in client-side WebAssembly with WebGPU / WebGL2 acceleration.
- **Live Theme & 19 Color Tokens**: Dynamically switch between `dark`, `light`, and `system` themes or override `canvas`, `panel`, `chrome`, `background`, `accent`, `text`, `gridMinor`, `gridMajor`, `selection`, `crosshair`, `grip`, `snap`, and more live.

---

## Keyless Demo Mode & Optional SDK Key (`apiKey`)

`@spatiocad/react-bim-editor` and `<spatiocad-floorplan>` work immediately **without an `apiKey`** in **keyless Demo Version mode** — all 2D/3D/BIM, inspection, export, and print features run normally while displaying a small bottom-right `"Demo Version"` logo watermark and watermarking visual exports and browser prints.

To remove watermarks for production deployments, create a free or commercial developer **SDK key** (`sc_live_...`) in your **[SpatioCAD Account Panel](https://spatiocad.com/account)**:

- Keys are verified via Ed25519-signed license certificates (`POST https://spatiocad.com/api/sdk/activate`) with local caching and domain/origin allowlist enforcement.
- `<BimEditor apiKey="..." />` and `SpatioCAD.mount(...)` pass your `apiKey` to the WASM runtime over the authenticated `cadcraft:auth-sdk` `postMessage` handshake (never leaked in iframe query strings).
- Explicitly passing an invalid, expired, or domain-mismatched `apiKey` fails closed with an error.

---

## Embed a Read-Only 2D Floor Plan on Any Website (3 Lines of Config)

Want to embed an interactive DXF/DWG architectural floor plan on a real-estate listing, developer portal, or architecture portfolio where visitors can pan & zoom smoothly without any CAD toolbars or accidental edits? Use `preset: 'floor-plan'`:

```tsx
import BimEditor from '@spatiocad/react-bim-editor';

export function ApartmentFloorPlan() {
  return (
    <BimEditor
      // Optional: omit apiKey for keyless Demo Version mode, or get an sc_live_... key at https://spatiocad.com/account to remove watermarks
      apiKey="sc_live_eu_your_sdk_key_here"
      minHeight="520px"
      options={{
        baseUrl: './spatiocad/',
        projectUrl: '/plans/apartment-74m2.dxf',
        preset: 'floor-plan', // Auto-sets accessMode: 'ro' & hides all authoring chrome
        country: 'PL',
      }}
    />
  );
}
```

Or embed directly via a plain HTML `<iframe>` URL using WebAssembly query parameters (omit `apiKey` for keyless Demo Version mode, or pass `?apiKey=...` to remove watermarks):

```html
<iframe
  src="https://spatiocad.com/embed/index.html?preset=floor-plan&mode=ro&country=PL&onboarding=skip&file=/plans/apartment-74m2.dxf"
  style="width: 100%; height: 520px; border: 0;"
  loading="lazy"
></iframe>
```

---

## Installation (Zero-Copy Out of the Box)

Install from **npm**, **JSR**, **GitHub Packages**, or **GitHub** — `<BimEditor />` works immediately on the first render by streaming the compiled SpatioCAD WebAssembly runtime from our Cloudflare Edge CDN (`https://spatiocad.com/embed/`), with optional `pull-wasm` for 100% air-gapped self-hosting:

```bash
# Option 1: Install from npm (~28 KB wrapper, zero 21 MB copy required)
npm install @spatiocad/react-bim-editor

# Option 2: Install from JSR (Deno / Vite / Next.js / Bun / Node)
npx jsr add @spatiocad/react-bim-editor

# Option 3: Install from GitHub Packages or directly from GitHub
npm install @spatiocad/react-bim-editor --registry=https://npm.pkg.github.com
npm install github:SpatioCAD/react-bim-editor

# Optional: Self-host the WASM runtime locally for offline / air-gapped deployments
npx @spatiocad/react-bim-editor pull-wasm ./public/spatiocad
```

When `options.baseUrl` is omitted, `<BimEditor />` automatically boots from `https://spatiocad.com/embed/` (Cloudflare Anycast Edge with live 195-country 3D/PBR catalog access). For self-hosted deployments, run `pull-wasm` above and pass `options={{ baseUrl: '/spatiocad/' }}`.

### Zero-Build HTML Web Component (`<spatiocad-floorplan>`) for WordPress, Webflow, Vue & Svelte

Not using React? Embed interactive 2D/3D DXF & DWG floor plans on any website with a single `<script type="module">` tag from jsDelivr CDN (`packages/spatiocad`):

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/gh/SpatioCAD/react-bim-editor@v0.1.1/packages/spatiocad/dist/index.mjs"
></script>

<spatiocad-floorplan
  api-key="sc_live_eu_your_sdk_key_here"
  project-url="https://spatiocad.com/embed/projects/willa_z_dachem.dxf"
  preset="floor-plan"
  access-mode="ro"
  country="PL"
  theme="light"
  min-height="520px"
></spatiocad-floorplan>
```

---

## Full Studio Quick Start

```tsx
import { useRef, useState } from 'react';
import BimEditor, {
  type AccessMode,
  type AppearanceConfig,
  type EditorRef,
} from '@spatiocad/react-bim-editor';

export function FloorPlanWorkspace() {
  const editorRef = useRef<EditorRef>(null);
  const [accessMode, setAccessMode] = useState<AccessMode>('rw');
  const [appearance, setAppearance] = useState<AppearanceConfig>({
    theme: 'dark',
    colors: {
      canvas: '#0b0e14',
      panel: '#151a26',
      accent: '#38bdf8',
    },
  });

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 12, display: 'flex', gap: 8 }}>
        <button onClick={() => setAccessMode(accessMode === 'rw' ? 'ro' : 'rw')}>
          Mode: {accessMode.toUpperCase()}
        </button>
        <button
          onClick={() =>
            setAppearance({
              theme: 'light',
              colors: { canvas: '#f8fafc', panel: '#eef2ff', accent: '#2563eb' },
            })
          }
        >
          Switch to Light Blueprint
        </button>
      </div>

      <BimEditor
        ref={editorRef}
        apiKey="sc_live_eu_your_sdk_key_here"
        minHeight="100%"
        options={{
          baseUrl: './spatiocad/',
          sample: true,
          accessMode,
          country: 'PL',
          onboarding: 'skip',
          features: {
            plan2d: true,
            view3d: true,
            render: false,
            drafting: true,
            library: true,
            ai: false,
            projectIo: true,
          },
        }}
        appearance={appearance}
      />
    </div>
  );
}
```

---

## Embed Presets & Feature Groups

### `EmbedPreset` (`options.preset`)

| Preset | Access Mode | Enabled Feature Groups | Best For |
|---|---|---|---|
| `'full'` | `'rw'` | All 7 groups (`plan2d`, `view3d`, `render`, `drafting`, `library`, `ai`, `projectIo`) | Full architectural & interior BIM studio |
| `'floor-plan'` | `'ro'` | `plan2d` only (all chrome bars auto-collapse to 0 px) | Embedding clean interactive 2D floor plans on websites |
| `'bim-viewer'` | `'ro'` | `plan2d` + `view3d` | Read-only 2D plan + 3D orbit/walkthrough presentation |
| `'floor-plan-editor'` | `'rw'` | `plan2d` + `drafting` + `library` | Lightweight 2D room & furniture layout editor |
| `'interior-configurator'` | `'rw'` | `plan2d` + `view3d` + `library` | Product/furniture placement configurator without raw CAD drafting |

### `FeatureGroupsConfig` (`options.features`)

Capabilities are grouped logically rather than exposing dozens of fragile individual button flags:

| Group | Controls |
|---|---|
| `plan2d` | 2D architectural floor plan viewport (`2D`) |
| `view3d` | 3D BIM viewport, orbit/pan/walk navigation, room strip & roof toggle (`3D`) |
| `render` | Photorealistic PBR Render Studio & lighting/camera tabs (`Render`) |
| `drafting` | Walls, openings, CAD drawing/modification tools, command line & numeric keypad |
| `library` | 3D furniture catalog, PBR material browser & 3D surface brush |
| `ai` | Built-in AI Interior Agent chat panel & prompt triggers |
| `projectIo` | Project menu (`SC`), New/Open/Save/Export buttons, file tabs & print sheets |

> Note: When `accessMode` is `'ro'` (`readOnly: true`), all document-mutating commands, grip edits, undo/redo, `drafting`, and `library` placement tools are strictly blocked at both the UI and engine layers, and dragging on a 2D floor plan pans the viewport directly.

---

## API Reference

### `<BimEditor />` Props (`BimEditorProps`)

| Prop | Type | Default | Description |
|---|---|---|---|
| `apiKey` | `string` | Optional (`undefined`) | Optional developer SDK key (`sc_live_...`) from `https://spatiocad.com/account` (may also be set via `options.apiKey`). Omit for keyless Demo Version mode (watermarked); pass a valid key to remove watermarks. |
| `ref` | `React.Ref<EditorRef>` | — | Exposes `{ editor: BimEditorInstance \| null }`. |
| `editorId` | `string` | — | Optional DOM `id` applied to the wrapper container (`${editorId}-iframe` on the iframe). |
| `style` | `React.CSSProperties` | — | Inline styles for the wrapper `<div>`. |
| `className` | `string` | — | CSS class name for the wrapper `<div>`. |
| `minHeight` | `number \| string` | `'600px'` | Minimum height of the embedded editor. |
| `src` | `string` | — | Full custom iframe URL override (takes precedence over `options.baseUrl`). |
| `options` | `BimEditorOptions` | `{}` | Boot & reactive runtime configuration options. |
| `appearance` | `AppearanceConfig` | — | Top-level theme & color overrides (merged over `options.appearance`). |
| `onLoad` | `(editor: BimEditorInstance) => void` | — | Fires when the iframe mounts and the bridge instance is ready to accept queued commands. |
| `onReady` | `(editor: BimEditorInstance) => void` | — | Fires once per mount after WASM boots AND initial `options`/`appearance`/`panels`/`projectUrl` are applied. |
| `onChange` | `(event: { dirty: boolean }) => void` | — | Fires when the drawing's unsaved-changes state changes. |
| `onOpen` | `(event: { name: string; inspect?: unknown; shapes?: unknown }) => void` | — | Fires when a drawing finishes opening inside the engine. |
| `onSave` | `(event: { name: string; bytes: Uint8Array }) => void` | — | Fires when a save/export is delivered to the host page in parent-hosted mode. |
| `onError` | `(error: Error) => void` | — | Fires on engine or bridge errors. |

### `BimEditorOptions`

| Option | Type | Default | Description |
|---|---|---|---|
| `apiKey` | `string` | Optional (`undefined`) | Optional developer SDK key (`sc_live_...`) from `https://spatiocad.com/account` (transmitted via `cadcraft:auth-sdk` `postMessage`, never in URLs by default). Omit for keyless Demo Version mode. |
| `includeApiKeyInUrl` | `boolean` | `false` | Opt-in to include `apiKey` in the generated iframe URL query string for raw no-JS `<iframe>` usage. |
| `baseUrl` | `string` | `'https://spatiocad.com/embed/'` | URL path to the directory hosting the SpatioCAD WASM runtime. |
| `assetsBaseUrl` | `string` | — | Optional override for 3D/PBR asset directory (`?assets=...`). |
| `preset` | `EmbedPreset \| null` | — | `'full' \| 'floor-plan' \| 'floor-plan-editor' \| 'bim-viewer' \| 'interior-configurator'`. |
| `accessMode` | `'rw' \| 'ro'` | `'rw'` | Read-Write authoring (`'rw'`) vs strict Read-Only viewer (`'ro'`). |
| `readOnly` | `boolean` | `false` | Boolean alias for `accessMode` (`true` -> `'ro'`, `false` -> `'rw'`). |
| `country` | `string \| null` | — | Enforced ISO-2 country code across 195 countries (e.g. `'PL'`, `'DE'`, `'US'`, `'GB'`, `'JP'`). Configures metric/imperial units, sheet formats & regional catalog zone. |
| `onboarding` | `'auto' \| 'force' \| 'skip'` | `'skip'` | `'skip'` suppresses onboarding, `'auto'` runs on first visit, `'force'` opens the regional/studio onboarding wizard immediately. |
| `features` | `FeatureGroupsConfig \| FeatureGroupKey[] \| string \| null` | All enabled | Coarse functional group flags (`plan2d`, `view3d`, `render`, `drafting`, `library`, `ai`, `projectIo`). |
| `appearance` | `AppearanceConfig` | — | Initial & reactive theme/color overrides. |
| `viewMode` | `'2d' \| '3d' \| 'render'` | — | Active viewport mode (`2d` drafting, `3d` BIM orbit, `render` PBR). |
| `workspaceProfile` | `'studio' \| 'classic'` | `'studio'` | UI layout profile. |
| `locale` | `string` | — | Interface language code (e.g. `'en'`, `'de'`, `'pl'`, `'auto'`). |
| `interfaceScale` | `number` | `1.0` | UI scaling factor (`0.5` – `3.0`). |
| `navigationMode` | `'auto' \| 'touchpad' \| 'mouse'` | `'auto'` | Orbit/pan/zoom input policy. |
| `panels` | `PanelsConfig` | — | Low-level Classic CAD panel overrides (`toolsets`, `palettes`, `toolbar`, `fileTabs`, `statusBar`, `commandLine`, `viewCube`, `menuBar`). |
| `sample` | `boolean` | `false` | Opens the built-in sample Villa project (`willa_z_dachem.dxf`) on boot. |
| `projectUrl` | `string` | — | URL of a DXF/DWG file to fetch and load automatically. |
| `persist` | `boolean` | `false` | Persist user preferences in browser storage (`false` for deterministic embeds). |
| `suppressOnboarding` | `boolean` | `true` | Legacy boolean alias (`true` -> `onboarding: 'skip'`, `false` -> `onboarding: 'auto'`). |
| `webgl` | `boolean` | `false` | Force WebGL2 instead of WebGPU. |

### Direct WebAssembly URL Query Parameters

When embedding `public/spatiocad/index.html` directly without React, the WASM runtime accepts the same settings via URL query parameters:

- `?preset=floor-plan` (`full` | `floor-plan` | `floor-plan-editor` | `bim-viewer` | `interior-configurator`)
- `?mode=ro` or `?accessMode=rw` or `?readOnly=1`
- `?country=PL` (any ISO-2 country code from the 195-country catalog)
- `?onboarding=skip` (`skip` | `auto` | `force`)
- `?features=plan2d,view3d` (comma-separated list of enabled feature groups)

---

## Self-Hosting WASM Assets (`baseUrl` / `public/spatiocad/`)

Copy the `public/spatiocad/` directory from this repository into your app's static `public/` folder:

```text
public/spatiocad/
├── index.html                   # Streaming gzip DecompressionStream loader
├── spatiocad_wasm.js            # wasm-bindgen JS glue
├── spatiocad_wasm_bg.part0.bin  # Gzipped WASM chunk 0 (< 25 MiB)
├── spatiocad_wasm_bg.part1.bin  # Gzipped WASM chunk 1 (< 25 MiB)
├── snippets/                    # eframe JS snippets
├── projects/
│   └── willa_z_dachem.dxf       # Sample villa project
└── assets/                      # 3D models, PBR materials & OIDN weights
```

---

## SpatioCAD Ecosystem, Global 3D Catalog & MCP Server

`@spatiocad/react-bim-editor` embeds the same local-first geometry and PBR engine used across the **[SpatioCAD](https://spatiocad.com)** interior architecture platform:

- **[SpatioCAD Platform (Home)](https://spatiocad.com)** — Local-first AI Agent for interior architects with true 2D DWG/DXF drafting, 3D PBR modeling, and zero mandatory subscription for the core engine.
- **[SpatioCAD Online 2D/3D Studio](https://spatiocad.com/studio/)** — Full browser-based 2D/3D BIM & PBR interior studio running instantly via WebAssembly & WebGPU without installation.
- **[Global 3D Asset, PBR Material & 195-Country Norms Catalog](https://spatiocad.com/catalog)** — Standardized 3D furniture models, physically based materials, verified manufacturer SKU/EAN/GTIN codes, and local building & ergonomic standards across 195 countries and 12 world regions.
- **[SpatioCAD MCP Server & AI Skills](https://spatiocad.com/mcp)** — Open Model Context Protocol (`https://mcp.spatiocad.com/mcp`, `npx -y @spatiocad/mcp`) connecting ChatGPT, Claude, Antigravity, Cursor, and Codex directly to room geometry, regional building norms, real product catalogs, and calibrated PDF/image floor-plan reading (`read_pdf_plan` with `Identity-H`/`/ToUnicode` decoding, graphic scale-bar calibration, `load_bearing` vs `partition` `wallType` classification, `swing`/`swingLeft`/`swingInward` doors, `door_balcony` / `balcony_door` openings, and joined area tables).
- **[Cloud Services & Pricing](https://spatiocad.com/services)** · **[Pay-as-you-go Credits](https://spatiocad.com/pricing)** — Optional on-demand 4K GPU cloud rendering and developer PDF/scan floor-plan digitization.
- **[Manufacturer 3D Catalog Onboarding](https://spatiocad.com/manufacturers)** — Publish verified 3D furniture & finishing collections with SKU/EAN metadata to architects worldwide.
- **[Desktop & Mobile Releases](https://github.com/SpatioCAD/spatiocad-releases)** — Native installers for Windows, macOS, Linux, iOS/iPadOS, and Android.

### Official Community & Social Channels (English)

- **YouTube**: [@spatiocad-en](https://www.youtube.com/@spatiocad-en)
- **LinkedIn**: [linkedin.com/company/spatiocad](https://www.linkedin.com/company/spatiocad/)
- **X (Twitter)**: [x.com/spatiocad](https://x.com/spatiocad)
- **Instagram**: [instagram.com/spatiocad](https://www.instagram.com/spatiocad/)
- **Facebook**: [SpatioCAD — 2D/3D Interior CAD & AI](https://www.facebook.com/profile.php?id=61597948588641)
- **GitHub**: [github.com/SpatioCAD](https://github.com/SpatioCAD)

---

## Licensing & Closed-Source Engine Notice

- **Open-Source MIT License ([`LICENSE`](./LICENSE))**: The React component (`src/`), TypeScript interfaces, `postMessage` bridge, interactive demo (`demo/`, `index.html`), and build scripts (`scripts/`) are licensed under the **MIT License**.
- **Closed-Source Proprietary WASM Engine ([`NOTICE.md`](./NOTICE.md))**: The compiled WebAssembly binaries (`public/spatiocad/*.bin`, `public/spatiocad/spatiocad_wasm.js`, `snippets/`, `assets/`) are **closed-source, proprietary software of [SpatioCAD](https://spatiocad.com)** ([Online Studio](https://spatiocad.com/studio/) · [3D Catalog](https://spatiocad.com/catalog) · [MCP](https://spatiocad.com/mcp)). **No Rust source code is open-sourced or included in this repository.**

---

## More in Your Language

SpatioCAD is available in **43 languages**: [English](https://spatiocad.com) · [Deutsch](https://spatiocad.com/de) · [Español](https://spatiocad.com/es) · [Français](https://spatiocad.com/fr) · [Italiano](https://spatiocad.com/it) · [Polski](https://spatiocad.com/pl) · [Português](https://spatiocad.com/pt) · [Nederlands](https://spatiocad.com/nl) · [日本語](https://spatiocad.com/ja) · [한국어](https://spatiocad.com/ko) · [简体中文](https://spatiocad.com/zh) · [繁體中文](https://spatiocad.com/zh-TW) · [العربية](https://spatiocad.com/ar) · [Türkçe](https://spatiocad.com/tr) · [Українська](https://spatiocad.com/uk) · [Čeština](https://spatiocad.com/cs) · [Svenska](https://spatiocad.com/sv) · [Norsk](https://spatiocad.com/no) · [Dansk](https://spatiocad.com/da) · [Suomi](https://spatiocad.com/fi) · [Română](https://spatiocad.com/ro) · [Magyar](https://spatiocad.com/hu) · [Ελληνικά](https://spatiocad.com/el) · [हिन्दी](https://spatiocad.com/hi) · [Tiếng Việt](https://spatiocad.com/vi) · [Bahasa Indonesia](https://spatiocad.com/id) · [ไทย](https://spatiocad.com/th)
