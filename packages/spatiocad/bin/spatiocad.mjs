#!/usr/bin/env node
import { buildEmbedUrl, SPATIOCAD_URLS } from '../dist/index.mjs';

const args = process.argv.slice(2);
const cmd = args[0] || 'info';

if (cmd === 'embed-url') {
  const getArg = (flag) => {
    const idx = args.indexOf(flag);
    return idx !== -1 && args[idx + 1] ? args[idx + 1] : undefined;
  };
  const apiKey = getArg('--api-key') ?? process.env.SPATIOCAD_API_KEY;
  const includeApiKeyInUrl =
    args.includes('--include-api-key-in-url') || Boolean(apiKey);
  const fileUrl = getArg('--file');
  const url = buildEmbedUrl({
    apiKey,
    includeApiKeyInUrl,
    preset: getArg('--preset') || 'floor-plan',
    country: getArg('--country') || 'PL',
    projectUrl: fileUrl,
    sample: !fileUrl,
  });
  console.log(url);
} else {
  console.log(`SpatioCAD — AI Agent & 2D/3D BIM Platform for Interior Architects

SDK Key (Optional — keyless Demo Version mode works out of the box):
  Omit --api-key to run in keyless Demo Version mode (bottom-right & print/export watermark active).
  Create a domain-scoped sc_live_... key at https://spatiocad.com/account to remove watermarks.
  Pass --api-key <sc_live_...> or set SPATIOCAD_API_KEY

Platform & Cloud Links:
  Website:         ${SPATIOCAD_URLS.home} (${SPATIOCAD_URLS.homePl})
  Online Studio:   ${SPATIOCAD_URLS.studio}
  3D/PBR Catalog:  ${SPATIOCAD_URLS.catalog}
  MCP Server:      ${SPATIOCAD_URLS.mcp} (${SPATIOCAD_URLS.mcpEndpoint})
  Account & Keys:  https://spatiocad.com/account
  Manufacturers:   ${SPATIOCAD_URLS.manufacturers}
  React BIM Demo:  ${SPATIOCAD_URLS.reactDemo}
  GitHub:          ${SPATIOCAD_URLS.github}

npm Packages:
  npm install spatiocad                     # Vanilla JS / TS floor-plan & BIM embed SDK
  npm install @spatiocad/react-bim-editor   # React BIM & 2D floor-plan component
  npx -y @spatiocad/mcp                     # Official MCP server connector for Claude / Cursor

Generate a raw iframe embed URL (includes --api-key when provided):
  npx spatiocad embed-url --api-key sc_live_... --preset floor-plan --country PL
`);
}
