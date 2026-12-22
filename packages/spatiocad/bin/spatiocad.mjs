#!/usr/bin/env node
import { buildEmbedUrl, SPATIOCAD_URLS } from '../dist/index.mjs';

const args = process.argv.slice(2);
const cmd = args[0] || 'info';

if (cmd === 'embed-url') {
  const presetIdx = args.indexOf('--preset');
  const countryIdx = args.indexOf('--country');
  const fileIdx = args.indexOf('--file');
  const url = buildEmbedUrl({
    preset: presetIdx !== -1 ? args[presetIdx + 1] : 'floor-plan',
    country: countryIdx !== -1 ? args[countryIdx + 1] : 'PL',
    projectUrl: fileIdx !== -1 ? args[fileIdx + 1] : undefined,
    sample: fileIdx === -1,
  });
  console.log(url);
} else {
  console.log(`SpatioCAD — AI Agent & 2D/3D BIM Platform for Interior Architects

Platform & Cloud Links:
  Website:         ${SPATIOCAD_URLS.home} (${SPATIOCAD_URLS.homePl})
  Online Studio:   ${SPATIOCAD_URLS.studio}
  3D/PBR Catalog:  ${SPATIOCAD_URLS.catalog}
  MCP Server:      ${SPATIOCAD_URLS.mcp} (${SPATIOCAD_URLS.mcpEndpoint})
  Manufacturers:   ${SPATIOCAD_URLS.manufacturers}
  React BIM Demo:  ${SPATIOCAD_URLS.reactDemo}
  GitHub:          ${SPATIOCAD_URLS.github}

npm Packages:
  npm install spatiocad                     # Vanilla JS / TS floor-plan & BIM embed SDK
  npm install @spatiocad/react-bim-editor   # React BIM & 2D floor-plan component
  npx -y @spatiocad/mcp                     # Official MCP server connector for Claude / Cursor

Generate an iframe embed URL:
  npx spatiocad embed-url --preset floor-plan --country PL
`);
}
