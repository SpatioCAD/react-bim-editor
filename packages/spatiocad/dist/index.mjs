// @spatiocad/tour-player — MIT License — Zero-WASM 360° Virtual Tour Player

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const TWO_PI = Math.PI * 2;

function normalizeYawDeg(deg) {
  const n = Number(deg);
  if (!Number.isFinite(n)) return 0;
  return ((n % 360) + 360) % 360;
}

function clampPitchDeg(deg) {
  const n = Number(deg);
  if (!Number.isFinite(n)) return 0;
  return Math.max(-65, Math.min(65, n));
}

function clampFovDeg(deg) {
  const n = Number(deg);
  if (!Number.isFinite(n)) return 75;
  return Math.max(42, Math.min(96, n));
}

function shortestYawDiffDeg(targetDeg, currentDeg) {
  let d = normalizeYawDeg(targetDeg - currentDeg);
  if (d > 180) d -= 360;
  return d;
}

/**
 * Converts world yaw/pitch (+Z up, 0 deg = +X East, 90 deg = +Y North)
 * into a compass bearing string where 0 deg N = +Y, 90 deg E = +X.
 */
function compassLabel(yawDeg) {
  const bearing = normalizeYawDeg(90 - yawDeg);
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const idx = Math.round(bearing / 45) % 8;
  return `${Math.round(bearing) % 360}\u00B0 ${dirs[idx]}`;
}

/**
 * Returns unit vector [x, y, z] in +Z-up world coordinates.
 * yawDeg: 0 = +X, 90 = +Y; pitchDeg: + looks toward +Z.
 */
function directionFromYawPitch(yawDeg, pitchDeg) {
  const yaw = yawDeg * DEG_TO_RAD;
  const pitch = pitchDeg * DEG_TO_RAD;
  const cp = Math.cos(pitch);
  return [cp * Math.cos(yaw), cp * Math.sin(yaw), Math.sin(pitch)];
}

/**
 * Camera basis vectors (forward, right, up) in +Z-up world space.
 * Right = normalize(cross(forward, +Z)) so looking North (+Y, 90 deg) has Right = +X (East).
 */
function cameraBasis(yawDeg, pitchDeg) {
  const f = directionFromYawPitch(yawDeg, pitchDeg);
  const yaw = yawDeg * DEG_TO_RAD;
  // Horizontal right vector perpendicular to forward & world +Z
  const rx = Math.sin(yaw);
  const ry = -Math.cos(yaw);
  const rz = 0;
  // up = cross(right, forward)
  const ux = ry * f[2] - rz * f[1];
  const uy = rz * f[0] - rx * f[2];
  const uz = rx * f[1] - ry * f[0];
  return {
    forward: f,
    right: [rx, ry, rz],
    up: [ux, uy, uz],
  };
}

/**
 * Canonical equirectangular UV from +Z-up unit direction:
 * u = fract(atan2(d.y, d.x) / 2pi), v = atan2(hypot(d.x, d.y), d.z) / pi.
 * 0 deg (+X) -> u = 0; 90 deg (+Y) -> u = 0.25; zenith (+Z) -> v = 0; nadir (-Z) -> v = 1.
 */
function equirectUvFromDirection(dx, dy, dz) {
  let u = Math.atan2(dy, dx) / TWO_PI;
  u = u - Math.floor(u);
  const horiz = Math.hypot(dx, dy);
  const v = Math.atan2(horiz, dz) / Math.PI;
  return [u, Math.max(0, Math.min(1, v))];
}

/**
 * Projects a world direction (targetYawDeg, targetPitchDeg) to viewport CSS pixels.
 * Returns null if behind the camera or outside generous screen bounds.
 */
function projectDirectionToScreen(
  targetYawDeg,
  targetPitchDeg,
  camYawDeg,
  camPitchDeg,
  camFovDeg,
  width,
  height,
) {
  if (width <= 0 || height <= 0) return null;
  const dir = directionFromYawPitch(targetYawDeg, targetPitchDeg);
  const { forward, right, up } = cameraBasis(camYawDeg, camPitchDeg);
  const depth = dir[0] * forward[0] + dir[1] * forward[1] + dir[2] * forward[2];
  if (depth <= 0.14) return null;

  const px = dir[0] * right[0] + dir[1] * right[1] + dir[2] * right[2];
  const py = dir[0] * up[0] + dir[1] * up[1] + dir[2] * up[2];
  const tanHalfV = Math.tan((camFovDeg * DEG_TO_RAD) * 0.5);
  const f = (height * 0.5) / tanHalfV;
  const x = width * 0.5 + (px / depth) * f;
  const y = height * 0.5 - (py / depth) * f;

  if (x < -48 || x > width + 48 || y < -48 || y > height + 48) {
    return null;
  }
  return { x, y };
}

/**
 * Computes undirected BFS hop distances from startNodeId over manifest.links.
 */
function computeHopDistances(manifest, startNodeId) {
  const distances = new Map();
  if (!manifest || !Array.isArray(manifest.nodes) || !startNodeId) {
    return distances;
  }
  const adj = new Map();
  for (const node of manifest.nodes) {
    if (node && node.id) adj.set(node.id, []);
  }
  for (const lnk of manifest.links || []) {
    if (!lnk || !lnk.fromNodeId || !lnk.toNodeId) continue;
    if (adj.has(lnk.fromNodeId)) adj.get(lnk.fromNodeId).push(lnk.toNodeId);
    if (adj.has(lnk.toNodeId)) adj.get(lnk.toNodeId).push(lnk.fromNodeId);
  }
  if (!adj.has(startNodeId)) return distances;

  const queue = [startNodeId];
  distances.set(startNodeId, 0);
  let head = 0;
  while (head < queue.length) {
    const cur = queue[head++];
    const dist = distances.get(cur);
    for (const next of adj.get(cur) || []) {
      if (!distances.has(next)) {
        distances.set(next, dist + 1);
        queue.push(next);
      }
    }
  }
  return distances;
}

const VERT_SRC = `#version 300 es
precision highp float;
out vec2 vNdc;
void main() {
  vec2 pos = vec2((gl_VertexID == 1 || gl_VertexID == 3) ? 1.0 : -1.0,
                  (gl_VertexID >= 2) ? 1.0 : -1.0);
  vNdc = pos;
  gl_Position = vec4(pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 vNdc;
uniform vec3 uForward;
uniform vec3 uRight;
uniform vec3 uUp;
uniform float uAspect;
uniform float uTanHalfFov;
uniform sampler2D uTexFrom;
uniform sampler2D uTexTo;
uniform float uMix;
uniform int uHasFrom;
uniform int uHasTo;
out vec4 outColor;

const float INV_TWO_PI = 0.15915494309189535;
const float INV_PI = 0.3183098861837907;

vec4 sampleEquirect(sampler2D tex, vec3 dir) {
  float u = fract(atan(dir.y, dir.x) * INV_TWO_PI);
  float v = clamp(atan(length(dir.xy), dir.z) * INV_PI, 0.001, 0.999);
  return texture(tex, vec2(u, v));
}

vec4 fallbackSkyFloor(vec3 dir) {
  float t = clamp(dir.z * 0.5 + 0.5, 0.0, 1.0);
  vec3 nadir = vec3(0.16, 0.17, 0.20);
  vec3 horizon = vec3(0.28, 0.30, 0.34);
  vec3 zenith = vec3(0.11, 0.13, 0.17);
  vec3 col = dir.z >= 0.0
    ? mix(horizon, zenith, clamp(dir.z * 1.4, 0.0, 1.0))
    : mix(horizon, nadir, clamp(-dir.z * 1.4, 0.0, 1.0));
  return vec4(col, 1.0);
}

void main() {
  vec3 ray = normalize(
    uForward
    + vNdc.x * uAspect * uTanHalfFov * uRight
    + vNdc.y * uTanHalfFov * uUp
  );
  vec4 cFrom = uHasFrom == 1 ? sampleEquirect(uTexFrom, ray) : fallbackSkyFloor(ray);
  vec4 cTo = uHasTo == 1 ? sampleEquirect(uTexTo, ray) : fallbackSkyFloor(ray);
  outColor = mix(cFrom, cTo, clamp(uMix, 0.0, 1.0));
}`;

function compileShader(gl, type, src) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function createProgram(gl) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function extractImageData2D(source) {
  if (!source) return null;
  if (source.data && source.width && source.height) {
    return source;
  }
  if (typeof document === 'undefined') return null;
  const srcW = source.naturalWidth || source.videoWidth || source.width || 0;
  const srcH = source.naturalHeight || source.videoHeight || source.height || 0;
  if (srcW <= 0 || srcH <= 0) return null;

  const w = Math.min(1024, srcW);
  const h = Math.min(512, srcH);
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const g = off.getContext('2d', { willReadFrequently: true });
  if (!g) return null;
  g.drawImage(source, 0, 0, w, h);
  return g.getImageData(0, 0, w, h);
}

class EquirectRenderer {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.mode = 'none';
    this.gl = null;
    this.ctx2d = null;
    this.program = null;
    this.vao = null;
    this.uniforms = null;
    this.textures = new Map();
    this.imageData2d = new Map();
    this.outBuf2d = null;
    this.cssWidth = 960;
    this.cssHeight = 540;

    let gl = null;
    if (!options.forceCanvas2D) {
      try {
        gl = canvas.getContext('webgl2', {
          antialias: true,
          alpha: false,
          depth: false,
          stencil: false,
          powerPreference: 'high-performance',
        });
      } catch {
        gl = null;
      }
    }

    if (gl) {
      const prog = createProgram(gl);
      if (prog) {
        this.gl = gl;
        this.program = prog;
        this.vao = gl.createVertexArray();
        this.mode = 'webgl2';
        this.uniforms = {
          uForward: gl.getUniformLocation(prog, 'uForward'),
          uRight: gl.getUniformLocation(prog, 'uRight'),
          uUp: gl.getUniformLocation(prog, 'uUp'),
          uAspect: gl.getUniformLocation(prog, 'uAspect'),
          uTanHalfFov: gl.getUniformLocation(prog, 'uTanHalfFov'),
          uTexFrom: gl.getUniformLocation(prog, 'uTexFrom'),
          uTexTo: gl.getUniformLocation(prog, 'uTexTo'),
          uMix: gl.getUniformLocation(prog, 'uMix'),
          uHasFrom: gl.getUniformLocation(prog, 'uHasFrom'),
          uHasTo: gl.getUniformLocation(prog, 'uHasTo'),
        };
      }
    }

    if (this.mode === 'none') {
      try {
        this.ctx2d = canvas.getContext('2d', { alpha: false });
      } catch {
        this.ctx2d = null;
      }
      if (this.ctx2d) {
        this.mode = 'canvas2d';
      }
    }
  }

  resize(width, height, dpr = 1) {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    this.cssWidth = w;
    this.cssHeight = h;

    if (this.mode === 'webgl2') {
      const scale = Math.min(2, Math.max(1, dpr || 1));
      const bw = Math.max(1, Math.round(w * scale));
      const bh = Math.max(1, Math.round(h * scale));
      if (this.canvas.width !== bw || this.canvas.height !== bh) {
        this.canvas.width = bw;
        this.canvas.height = bh;
      }
      this.gl.viewport(0, 0, bw, bh);
    } else if (this.mode === 'canvas2d') {
      // Keep 2D pinhole fallback crisp & fast (max 640px wide internal buffer)
      const maxW = 640;
      const ratio = w > maxW ? maxW / w : 1;
      const bw = Math.max(160, Math.round(w * ratio));
      const bh = Math.max(90, Math.round(h * ratio));
      if (this.canvas.width !== bw || this.canvas.height !== bh) {
        this.canvas.width = bw;
        this.canvas.height = bh;
      }
    }
  }

  uploadTexture(cacheKey, source) {
    if (!cacheKey || !source) return;
    if (this.mode === 'webgl2' && this.gl) {
      const gl = this.gl;
      let tex = this.textures.get(cacheKey);
      if (!tex) {
        tex = gl.createTexture();
        if (!tex) return;
        this.textures.set(cacheKey, tex);
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.bindTexture(gl.TEXTURE_2D, null);
    } else if (this.mode === 'canvas2d') {
      const imgData = extractImageData2D(source);
      if (imgData) {
        this.imageData2d.set(cacheKey, imgData);
      }
    }
  }

  hasTexture(cacheKey) {
    if (!cacheKey) return false;
    return this.mode === 'webgl2'
      ? this.textures.has(cacheKey)
      : this.imageData2d.has(cacheKey);
  }

  disposeTexture(cacheKey) {
    if (!cacheKey) return;
    const tex = this.textures.get(cacheKey);
    if (tex && this.gl) {
      this.gl.deleteTexture(tex);
    }
    this.textures.delete(cacheKey);
    this.imageData2d.delete(cacheKey);
  }

  render({ yawDeg, pitchDeg, fovDeg, fromKey, toKey, mix = 1 }) {
    if (this.mode === 'webgl2') {
      this._renderWebGL2(yawDeg, pitchDeg, fovDeg, fromKey, toKey, mix);
    } else if (this.mode === 'canvas2d') {
      this._renderCanvas2D(yawDeg, pitchDeg, fovDeg, fromKey, toKey, mix);
    }
  }

  _renderWebGL2(yawDeg, pitchDeg, fovDeg, fromKey, toKey, mix) {
    const gl = this.gl;
    if (!gl || !this.program) return;

    const { forward, right, up } = cameraBasis(yawDeg, pitchDeg);
    const cw = Math.max(1, this.canvas.width);
    const ch = Math.max(1, this.canvas.height);
    const aspect = cw / ch;
    const tanHalfFov = Math.tan((fovDeg * DEG_TO_RAD) * 0.5);

    const texFrom = fromKey ? this.textures.get(fromKey) : null;
    const texTo = toKey ? this.textures.get(toKey) : null;

    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);

    gl.uniform3fv(this.uniforms.uForward, forward);
    gl.uniform3fv(this.uniforms.uRight, right);
    gl.uniform3fv(this.uniforms.uUp, up);
    gl.uniform1f(this.uniforms.uAspect, aspect);
    gl.uniform1f(this.uniforms.uTanHalfFov, tanHalfFov);
    gl.uniform1f(this.uniforms.uMix, mix);
    gl.uniform1i(this.uniforms.uHasFrom, texFrom ? 1 : 0);
    gl.uniform1i(this.uniforms.uHasTo, texTo ? 1 : 0);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texFrom);
    gl.uniform1i(this.uniforms.uTexFrom, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texTo);
    gl.uniform1i(this.uniforms.uTexTo, 1);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
  }

  _renderCanvas2D(yawDeg, pitchDeg, fovDeg, fromKey, toKey, mix) {
    const ctx = this.ctx2d;
    if (!ctx) return;

    const cw = this.canvas.width;
    const ch = this.canvas.height;
    const srcFrom = fromKey ? this.imageData2d.get(fromKey) : null;
    const srcTo = toKey ? this.imageData2d.get(toKey) : null;

    if (!srcFrom && !srcTo) {
      // Clean fallback architectural backdrop when textures are still loading
      const g = ctx.createLinearGradient(0, 0, 0, ch);
      g.addColorStop(0, '#1e2430');
      g.addColorStop(0.5, '#3b4250');
      g.addColorStop(1, '#252830');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, cw, ch);
      return;
    }

    if (!this.outBuf2d || this.outBuf2d.width !== cw || this.outBuf2d.height !== ch) {
      this.outBuf2d = ctx.createImageData(cw, ch);
    }
    const out = this.outBuf2d.data;

    const { forward, right, up } = cameraBasis(yawDeg, pitchDeg);
    const fx = forward[0], fy = forward[1], fz = forward[2];
    const rx = right[0], ry = right[1], rz = right[2];
    const ux = up[0], uy = up[1], uz = up[2];

    const aspect = cw / ch;
    const tanHalfFov = Math.tan((fovDeg * DEG_TO_RAD) * 0.5);
    const invTwoPi = 1 / TWO_PI;
    const invPi = 1 / Math.PI;
    const invHalfW = 2 / cw;
    const invHalfH = 2 / ch;

    const blend = Math.max(0, Math.min(1, mix));
    const useMix = Boolean(srcFrom && srcTo && blend > 0.01 && blend < 0.99);
    const primary = blend >= 0.5 ? (srcTo || srcFrom) : (srcFrom || srcTo);

    const pData = primary.data;
    const pW = primary.width;
    const pH = primary.height;
    const fData = useMix ? srcFrom.data : null;
    const fW = useMix ? srcFrom.width : 0;
    const fH = useMix ? srcFrom.height : 0;
    const tData = useMix ? srcTo.data : null;
    const tW = useMix ? srcTo.width : 0;
    const tH = useMix ? srcTo.height : 0;

    for (let y = 0; y < ch; y++) {
      const ndcY = 1 - y * invHalfH;
      const uyScale = ndcY * tanHalfFov;
      const rowBaseX = fx + uyScale * ux;
      const rowBaseY = fy + uyScale * uy;
      const rowBaseZ = fz + uyScale * uz;
      const rowOff = y * cw * 4;

      for (let x = 0; x < cw; x++) {
        const ndcX = x * invHalfW - 1;
        const rxScale = ndcX * aspect * tanHalfFov;
        const vx = rowBaseX + rxScale * rx;
        const vy = rowBaseY + rxScale * ry;
        const vz = rowBaseZ + rxScale * rz;
        const lenInv = 1 / Math.hypot(vx, vy, vz);
        const dx = vx * lenInv;
        const dy = vy * lenInv;
        const dz = vz * lenInv;

        let u = Math.atan2(dy, dx) * invTwoPi;
        u = u - Math.floor(u);
        const v = Math.atan2(Math.hypot(dx, dy), dz) * invPi;

        const di = rowOff + x * 4;
        if (useMix) {
          const sx1 = Math.min(fW - 1, Math.floor(u * fW));
          const sy1 = Math.max(0, Math.min(fH - 1, Math.floor(v * fH)));
          const i1 = (sy1 * fW + sx1) * 4;

          const sx2 = Math.min(tW - 1, Math.floor(u * tW));
          const sy2 = Math.max(0, Math.min(tH - 1, Math.floor(v * tH)));
          const i2 = (sy2 * tW + sx2) * 4;

          const invB = 1 - blend;
          out[di] = (fData[i1] * invB + tData[i2] * blend) | 0;
          out[di + 1] = (fData[i1 + 1] * invB + tData[i2 + 1] * blend) | 0;
          out[di + 2] = (fData[i1 + 2] * invB + tData[i2 + 2] * blend) | 0;
          out[di + 3] = 255;
        } else {
          const sx = Math.min(pW - 1, Math.floor(u * pW));
          const sy = Math.max(0, Math.min(pH - 1, Math.floor(v * pH)));
          const si = (sy * pW + sx) * 4;
          out[di] = pData[si];
          out[di + 1] = pData[si + 1];
          out[di + 2] = pData[si + 2];
          out[di + 3] = 255;
        }
      }
    }

    ctx.putImageData(this.outBuf2d, 0, 0);
  }

  destroy() {
    for (const key of Array.from(this.textures.keys())) {
      this.disposeTexture(key);
    }
    this.imageData2d.clear();
    if (this.gl) {
      if (this.vao) this.gl.deleteVertexArray(this.vao);
      if (this.program) this.gl.deleteProgram(this.program);
    }
    this.gl = null;
    this.ctx2d = null;
    this.program = null;
    this.vao = null;
    this.outBuf2d = null;
  }
}

const STYLE_CSS = `
:host, .sc-tp-root {
  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 320px;
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.4;
  --sc-tp-bg: #11141a;
  --sc-tp-surface: #faf7f2;
  --sc-tp-card: #f1ece3;
  --sc-tp-ink: #1f1d1a;
  --sc-tp-ink-dim: #5a534a;
  --sc-tp-scrim: rgba(12, 15, 21, 0.88);
  --sc-tp-border: #7a7166;
  --sc-tp-accent: #9a4207;
  --sc-tp-accent-hi: #f59e0b;
  --sc-tp-accent-ink: #ffffff;
  --sc-tp-focus: #f59e0b;
  color: #ffffff;
  background: var(--sc-tp-bg);
  box-sizing: border-box;
}
.sc-tp-root[data-theme="dark"] {
  --sc-tp-surface: #14171f;
  --sc-tp-card: #1d222e;
  --sc-tp-ink: #f3f4f6;
  --sc-tp-ink-dim: #a3aab4;
  --sc-tp-border: #6b7280;
  --sc-tp-accent: #f59e0b;
  --sc-tp-accent-ink: #0c0f15;
}
.sc-tp-root *, .sc-tp-root *::before, .sc-tp-root *::after {
  box-sizing: border-box;
}
.sc-tp-root button:not(:disabled),
.sc-tp-root [role="button"] {
  cursor: pointer;
}
.sc-tp-root button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.sc-tp-root :focus-visible {
  outline: 2.5px solid var(--sc-tp-focus);
  outline-offset: 2px;
}
.sc-tp-stage {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: inherit;
  overflow: hidden;
  user-select: none;
  touch-action: none;
  background: var(--sc-tp-bg);
}
.sc-tp-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.sc-tp-hotspots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 4;
}
.sc-tp-door {
  position: absolute;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 44px;
  min-height: 44px;
  padding: 8px 13px;
  border-radius: 999px;
  border: 2px solid #f59e0b;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  transition: transform 140ms ease, background-color 140ms ease, border-color 140ms ease;
}
.sc-tp-door:hover {
  background: #9a4207;
  border-color: #ffffff;
  transform: translate(-50%, -50%) scale(1.05);
}
.sc-tp-door:active {
  background: #7c3506;
}
.sc-tp-door-ring {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f59e0b;
  flex-shrink: 0;
}
.sc-tp-topbar {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
  z-index: 5;
}
.sc-tp-chip {
  pointer-events: auto;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  padding: 7px 11px;
  max-width: min(68%, 360px);
}
.sc-tp-chip-title {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
}
.sc-tp-chip-meta {
  display: block;
  font-size: 12px;
  color: #e5e7eb;
}
.sc-tp-top-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  pointer-events: none;
}
.sc-tp-top-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: auto;
}
.sc-tp-compass {
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 8px;
  padding: 6px 10px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sc-tp-icon-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-tp-icon-btn:hover {
  background: #9a4207;
  border-color: #ffffff;
}
.sc-tp-demo {
  pointer-events: none;
  background: var(--sc-tp-scrim);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 600;
}
.sc-tp-demo.is-hidden {
  display: none;
}
.sc-tp-controls {
  position: absolute;
  bottom: 12px;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
  z-index: 5;
}
.sc-tp-nav-btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: var(--sc-tp-scrim);
  color: #ffffff;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sc-tp-nav-btn:hover {
  background: #9a4207;
  border-color: #ffffff;
}
.sc-tp-nav-btn:active {
  background: #7c3506;
}
.sc-tp-step-btn {
  font-size: 12.5px;
  padding: 0 13px;
  gap: 5px;
}
.sc-tp-minimap {
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 188px;
  background: var(--sc-tp-surface);
  color: var(--sc-tp-ink);
  border: 1px solid var(--sc-tp-border);
  border-radius: 8px;
  padding: 6px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.34);
  z-index: 5;
}
.sc-tp-minimap.is-hidden {
  display: none;
}
.sc-tp-minimap-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--sc-tp-ink-dim);
  margin-bottom: 4px;
  padding: 0 2px;
}
.sc-tp-minimap-head span:last-child {
  color: var(--sc-tp-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sc-tp-minimap-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}
.sc-tp-overlay {
  position: absolute;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--sc-tp-surface);
  color: var(--sc-tp-ink);
  z-index: 8;
  text-align: center;
}
.sc-tp-overlay.is-visible {
  display: flex;
}
.sc-tp-overlay-box {
  max-width: 400px;
  padding: 20px 22px;
  border-radius: 10px;
  border: 1px solid var(--sc-tp-border);
  background: var(--sc-tp-card);
}
.sc-tp-overlay-box h2 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--sc-tp-ink);
}
.sc-tp-overlay-box p {
  margin: 0 0 14px;
  font-size: 13px;
  color: var(--sc-tp-ink-dim);
}
.sc-tp-action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 8px 16px;
  border-radius: 7px;
  border: 1px solid var(--sc-tp-accent);
  background: var(--sc-tp-accent);
  color: var(--sc-tp-accent-ink);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
}
.sc-tp-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
@media (max-width: 639px) {
  .sc-tp-topbar {
    top: 8px;
    left: 8px;
    right: 8px;
  }
  .sc-tp-chip {
    padding: 5px 8px;
  }
  .sc-tp-chip-title {
    font-size: 12.5px;
  }
  .sc-tp-minimap {
    width: 112px;
    bottom: 62px;
    right: 8px;
    padding: 4px;
  }
  .sc-tp-controls {
    bottom: 8px;
    left: 8px;
    right: 8px;
    justify-content: center;
  }
  .sc-tp-step-btn {
    flex: 1 1 auto;
    max-width: 190px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sc-tp-door {
    transition-duration: 0.01ms !important;
  }
}
`;

function resolveRelativeUrl(rawUrl, baseHref) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  if (/^(data:|blob:|https?:)/i.test(rawUrl)) return rawUrl;
  const fallbackBase =
    baseHref ||
    (typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : 'https://spatiocad.com/');
  try {
    return new URL(rawUrl, fallbackBase).toString();
  } catch {
    return rawUrl;
  }
}

function defaultLoadImage(url) {
  return new Promise((resolve, reject) => {
    if (typeof Image === 'undefined') {
      reject(new Error('Image constructor unavailable'));
      return;
    }
    const img = new Image();
    if (!url.startsWith('data:') && !url.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load panorama: ${url}`));
    img.src = url;
  });
}

function pickPanoramaEntry(node, variantId, mood) {
  const panoramas = node?.panoramas;
  if (!panoramas || typeof panoramas !== 'object') return null;
  const variantMap =
    panoramas[variantId] ||
    panoramas.default ||
    Object.values(panoramas)[0];
  if (!variantMap || typeof variantMap !== 'object') return null;
  const entry =
    variantMap[mood] ||
    variantMap.day ||
    Object.values(variantMap)[0];
  if (!entry || typeof entry !== 'object') return null;
  return {
    previewUrl: entry.previewUrl || entry.fullUrl || '',
    fullUrl: entry.fullUrl || entry.previewUrl || '',
  };
}

function computeWorldBounds(manifest) {
  const b = manifest?.minimap?.worldBoundsMm;
  if (
    Array.isArray(b) &&
    b.length === 4 &&
    b.every((n) => typeof n === 'number' && Number.isFinite(n)) &&
    b[2] > b[0] &&
    b[3] > b[1]
  ) {
    return b;
  }
  const nodes = manifest?.nodes || [];
  if (nodes.length === 0) return [0, 0, 6000, 4000];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const n of nodes) {
    const x = Number(n?.posMm?.[0]) || 0;
    const y = Number(n?.posMm?.[1]) || 0;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  const padX = Math.max(1800, (maxX - minX) * 0.28);
  const padY = Math.max(1800, (maxY - minY) * 0.28);
  return [minX - padX, minY - padY, maxX + padX, maxY + padY];
}

function isReducedMotion() {
  try {
    return Boolean(
      typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
  } catch {
    return false;
  }
}

class TourPlayer {
  constructor(target, options = {}) {
    if (typeof document === 'undefined') {
      throw new Error('TourPlayer requires a browser DOM environment.');
    }
    const container =
      typeof target === 'string' ? document.querySelector(target) : target;
    if (!container) {
      throw new Error(`TourPlayer: target container not found (${String(target)})`);
    }

    this.container = container;
    this.options = { ...options };
    this.baseHref = options.tourUrl
      ? resolveRelativeUrl(options.tourUrl)
      : undefined;
    this.loadImageFn = options.loadImage || defaultLoadImage;
    this.fetchFn =
      options.fetch ||
      (typeof globalThis.fetch === 'function'
        ? globalThis.fetch.bind(globalThis)
        : null);

    this.manifest = null;
    this.currentNodeId = '';
    this.prevNodeId = '';
    this.variantId = options.variantId || 'default';
    this.mood = options.mood || 'day';
    this.yawDeg = 0;
    this.pitchDeg = -3;
    this.fovDeg = clampFovDeg(options.fovDeg ?? 74);
    this.baseFovDeg = this.fovDeg;
    this.showMinimap = options.showMinimap !== false;
    this.demoWatermark = options.demoWatermark !== false;
    this.theme = options.theme === 'light' ? 'light' : 'dark';

    this.destroyed = false;
    this.transitioning = false;
    this.transitionMix = 1;
    this.transitionRaf = 0;
    this.dragActive = false;
    this.lastPointer = null;
    this.resizeObserver = null;

    // Cache of loaded image tier per key (`nodeId|variant|mood`)
    this.loadedTier = new Map();
    this.inflightLoads = new Map();
    this.nodeButtons = new Map();
    this.cachedMinimapKey = '';

    this._buildDom();
    this._bindEvents();

    if (options.manifest) {
      this.setManifest(options.manifest, {
        startNodeId: options.startNodeId,
      });
    } else if (options.tourUrl) {
      void this.loadManifestUrl(options.tourUrl, {
        startNodeId: options.startNodeId,
      });
    } else {
      this._showEmptyState('No virtual tour manifest was provided.');
    }
  }

  _buildDom() {
    this.container.innerHTML = '';

    const styleEl = document.createElement('style');
    styleEl.textContent = STYLE_CSS;

    this.rootEl = document.createElement('div');
    this.rootEl.className = 'sc-tp-root';
    this.rootEl.setAttribute('data-theme', this.theme);

    this.stageEl = document.createElement('div');
    this.stageEl.className = 'sc-tp-stage';
    this.stageEl.setAttribute('tabindex', '0');
    this.stageEl.setAttribute('role', 'region');
    this.stageEl.setAttribute(
      'aria-label',
      '360-degree virtual tour viewport. Drag or use Left and Right arrows to look around, Up or W to walk through the nearest door.',
    );

    this.canvasEl = document.createElement('canvas');
    this.canvasEl.className = 'sc-tp-canvas';
    this.canvasEl.width = 960;
    this.canvasEl.height = 540;
    this.canvasEl.setAttribute('aria-label', 'Interactive 360-degree panorama');

    this.hotspotsEl = document.createElement('div');
    this.hotspotsEl.className = 'sc-tp-hotspots';

    this.topbarEl = document.createElement('div');
    this.topbarEl.className = 'sc-tp-topbar';

    this.roomChipEl = document.createElement('div');
    this.roomChipEl.className = 'sc-tp-chip';
    this.roomTitleEl = document.createElement('strong');
    this.roomTitleEl.className = 'sc-tp-chip-title';
    this.roomMetaEl = document.createElement('span');
    this.roomMetaEl.className = 'sc-tp-chip-meta';
    this.roomChipEl.appendChild(this.roomTitleEl);
    this.roomChipEl.appendChild(this.roomMetaEl);

    this.topRightEl = document.createElement('div');
    this.topRightEl.className = 'sc-tp-top-right';

    this.topActionsEl = document.createElement('div');
    this.topActionsEl.className = 'sc-tp-top-actions';

    this.compassEl = document.createElement('div');
    this.compassEl.className = 'sc-tp-compass';
    this.compassEl.textContent = '0\u00B0 N';

    this.fullscreenBtn = document.createElement('button');
    this.fullscreenBtn.type = 'button';
    this.fullscreenBtn.className = 'sc-tp-icon-btn';
    this.fullscreenBtn.setAttribute('aria-label', 'Toggle fullscreen view');
    this.fullscreenBtn.textContent = 'Fullscreen';

    this.topActionsEl.appendChild(this.compassEl);
    this.topActionsEl.appendChild(this.fullscreenBtn);

    this.demoBadgeEl = document.createElement('div');
    this.demoBadgeEl.className = `sc-tp-demo${this.demoWatermark ? '' : ' is-hidden'}`;
    this.demoBadgeEl.textContent = 'Demo Version \u00B7 SpatioCAD';

    this.topRightEl.appendChild(this.topActionsEl);
    this.topRightEl.appendChild(this.demoBadgeEl);

    this.topbarEl.appendChild(this.roomChipEl);
    this.topbarEl.appendChild(this.topRightEl);

    this.controlsEl = document.createElement('div');
    this.controlsEl.className = 'sc-tp-controls';
    this.controlsEl.setAttribute('role', 'group');
    this.controlsEl.setAttribute('aria-label', 'Walkthrough controls');

    this.turnLeftBtn = document.createElement('button');
    this.turnLeftBtn.type = 'button';
    this.turnLeftBtn.className = 'sc-tp-nav-btn';
    this.turnLeftBtn.setAttribute('aria-label', 'Turn camera left');
    this.turnLeftBtn.textContent = '\u2190';

    this.stepBtn = document.createElement('button');
    this.stepBtn.type = 'button';
    this.stepBtn.className = 'sc-tp-nav-btn sc-tp-step-btn';
    this.stepBtn.setAttribute('aria-label', 'Walk through nearest forward door');
    this.stepBtn.textContent = 'Step \u2191';

    this.turnRightBtn = document.createElement('button');
    this.turnRightBtn.type = 'button';
    this.turnRightBtn.className = 'sc-tp-nav-btn';
    this.turnRightBtn.setAttribute('aria-label', 'Turn camera right');
    this.turnRightBtn.textContent = '\u2192';

    this.controlsEl.appendChild(this.turnLeftBtn);
    this.controlsEl.appendChild(this.stepBtn);
    this.controlsEl.appendChild(this.turnRightBtn);

    this.minimapEl = document.createElement('aside');
    this.minimapEl.className = `sc-tp-minimap${this.showMinimap ? '' : ' is-hidden'}`;
    this.minimapEl.setAttribute('aria-label', '2D floor plan minimap');

    const mmHead = document.createElement('div');
    mmHead.className = 'sc-tp-minimap-head';
    const mmTitle = document.createElement('span');
    mmTitle.textContent = 'Plan';
    this.minimapActiveEl = document.createElement('span');
    mmHead.appendChild(mmTitle);
    mmHead.appendChild(this.minimapActiveEl);

    this.minimapSvgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.minimapSvgEl.setAttribute('class', 'sc-tp-minimap-svg');
    this.minimapSvgEl.setAttribute('viewBox', '0 0 220 154');
    this.minimapSvgEl.setAttribute('role', 'img');
    this.minimapSvgEl.setAttribute('aria-label', 'Interactive room map and camera direction');

    this.minimapEl.appendChild(mmHead);
    this.minimapEl.appendChild(this.minimapSvgEl);

    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'sc-tp-overlay';
    this.overlayEl.setAttribute('role', 'status');
    this.overlayBoxEl = document.createElement('div');
    this.overlayBoxEl.className = 'sc-tp-overlay-box';
    this.overlayEl.appendChild(this.overlayBoxEl);

    this.liveRegionEl = document.createElement('div');
    this.liveRegionEl.className = 'sc-tp-sr';
    this.liveRegionEl.setAttribute('aria-live', 'polite');

    this.stageEl.appendChild(this.canvasEl);
    this.stageEl.appendChild(this.hotspotsEl);
    this.stageEl.appendChild(this.topbarEl);
    this.stageEl.appendChild(this.controlsEl);
    this.stageEl.appendChild(this.minimapEl);
    this.stageEl.appendChild(this.overlayEl);
    this.stageEl.appendChild(this.liveRegionEl);

    this.rootEl.appendChild(styleEl);
    this.rootEl.appendChild(this.stageEl);
    this.container.appendChild(this.rootEl);

    this.renderer = new EquirectRenderer(this.canvasEl, {
      forceCanvas2D: this.options.forceCanvas2D,
    });
    this._syncViewportSize();
  }

  _bindEvents() {
    this._onPointerDown = (e) => {
      if (this.destroyed || this.transitioning) return;
      if (e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('button') || e.target.closest('.sc-tp-minimap')) {
          return;
        }
      }
      this.dragActive = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      if (typeof this.stageEl.setPointerCapture === 'function' && e.pointerId != null) {
        try {
          this.stageEl.setPointerCapture(e.pointerId);
        } catch {
          // Ignore in synthetic pointer environments
        }
      }
    };

    this._onPointerMove = (e) => {
      if (!this.dragActive || !this.lastPointer || this.destroyed) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      this.yawDeg = normalizeYawDeg(this.yawDeg + dx * 0.28);
      this.pitchDeg = clampPitchDeg(this.pitchDeg + dy * 0.2);
      this._renderScene();
    };

    this._onPointerUp = () => {
      this.dragActive = false;
      this.lastPointer = null;
    };

    this._onWheel = (e) => {
      if (this.destroyed || !this.manifest) return;
      if (typeof e.preventDefault === 'function') e.preventDefault();
      this.fovDeg = clampFovDeg(this.fovDeg + Math.sign(e.deltaY || 0) * 4);
      this.baseFovDeg = this.fovDeg;
      this._renderScene();
    };

    this._onKeyDown = (e) => {
      if (this.destroyed || !this.manifest) return;
      const key = e.key || '';
      const lower = key.toLowerCase();
      if (key === 'ArrowLeft' || lower === 'a') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        this.lookBy(18, 0);
      } else if (key === 'ArrowRight' || lower === 'd') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        this.lookBy(-18, 0);
      } else if (key === 'ArrowUp' || lower === 'w') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        this.stepForward();
      } else if (key === 'ArrowDown' || lower === 's') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        this.lookBy(180, 0);
      } else if (key === 'Home') {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        const node = this.getCurrentNode();
        if (node) {
          this.yawDeg = normalizeYawDeg(node.defaultYawDeg);
          this.pitchDeg = -3;
          this._renderScene();
        }
      }
    };

    this._onTurnLeft = () => this.lookBy(25, 0);
    this._onTurnRight = () => this.lookBy(-25, 0);
    this._onStepForward = () => this.stepForward();
    this._onFullscreen = () => {
      if (typeof document === 'undefined') return;
      if (document.fullscreenElement === this.rootEl) {
        document.exitFullscreen?.().catch?.(() => {});
      } else if (typeof this.rootEl.requestFullscreen === 'function') {
        this.rootEl.requestFullscreen().catch?.(() => {});
      }
    };
    this._onResize = () => {
      this._syncViewportSize();
      this._renderScene();
    };

    this.stageEl.addEventListener('pointerdown', this._onPointerDown);
    this.stageEl.addEventListener('pointermove', this._onPointerMove);
    this.stageEl.addEventListener('pointerup', this._onPointerUp);
    this.stageEl.addEventListener('pointercancel', this._onPointerUp);
    this.stageEl.addEventListener('wheel', this._onWheel, { passive: false });
    this.stageEl.addEventListener('keydown', this._onKeyDown);

    this.turnLeftBtn.addEventListener('click', this._onTurnLeft);
    this.turnRightBtn.addEventListener('click', this._onTurnRight);
    this.stepBtn.addEventListener('click', this._onStepForward);
    this.fullscreenBtn.addEventListener('click', this._onFullscreen);

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('resize', this._onResize);
    }
    if (typeof ResizeObserver === 'function') {
      this.resizeObserver = new ResizeObserver(this._onResize);
      this.resizeObserver.observe(this.stageEl);
    }
  }

  _syncViewportSize() {
    let w = 960;
    let h = 540;
    if (typeof this.stageEl.getBoundingClientRect === 'function') {
      const rect = this.stageEl.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        w = rect.width;
        h = rect.height;
      }
    }
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    this.renderer?.resize(w, h, dpr);
  }

  _textureKey(nodeId, variantId = this.variantId, mood = this.mood) {
    return `${nodeId}|${variantId}|${mood}`;
  }

  getNode(nodeId) {
    return (this.manifest?.nodes || []).find((n) => n.id === nodeId) || null;
  }

  getCurrentNode() {
    return this.getNode(this.currentNodeId);
  }

  getOutgoingLinks(nodeId = this.currentNodeId) {
    return (this.manifest?.links || []).filter((l) => l.fromNodeId === nodeId);
  }

  getState() {
    return {
      nodeId: this.currentNodeId,
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg,
      fovDeg: this.fovDeg,
      variantId: this.variantId,
      mood: this.mood,
      rendererMode: this.renderer?.mode || 'none',
      loadedTextures: Array.from(this.loadedTier.entries()).map(([k, v]) => ({
        key: k,
        tier: v,
      })),
    };
  }

  setShowMinimap(visible) {
    this.showMinimap = Boolean(visible);
    this.minimapEl?.classList.toggle('is-hidden', !this.showMinimap);
  }

  setDemoWatermark(visible) {
    this.demoWatermark = Boolean(visible);
    this.demoBadgeEl?.classList.toggle('is-hidden', !this.demoWatermark);
  }

  setTheme(theme) {
    this.theme = theme === 'light' ? 'light' : 'dark';
    this.rootEl?.setAttribute('data-theme', this.theme);
    this._renderMinimap();
  }

  lookBy(deltaYawDeg, deltaPitchDeg = 0) {
    this.yawDeg = normalizeYawDeg(this.yawDeg + deltaYawDeg);
    this.pitchDeg = clampPitchDeg(this.pitchDeg + deltaPitchDeg);
    this._renderScene();
  }

  async loadManifestUrl(tourUrl, opts = {}) {
    if (this.destroyed) return;
    this.baseHref = resolveRelativeUrl(tourUrl);
    this._showLoadingState('Loading virtual tour manifest...');
    try {
      if (!this.fetchFn) {
        throw new Error('fetch API is unavailable in this environment.');
      }
      const resp = await this.fetchFn(this.baseHref);
      if (!resp.ok) {
        throw new Error(`Failed to fetch tour manifest (HTTP ${resp.status})`);
      }
      const manifest = await resp.json();
      if (this.destroyed) return;
      this.setManifest(manifest, opts);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      this._showErrorState('Could not load virtual tour', error.message, () => {
        void this.loadManifestUrl(tourUrl, opts);
      });
      this.options.onError?.(error);
    }
  }

  setManifest(manifest, opts = {}) {
    if (this.destroyed) return;
    if (!manifest || !Array.isArray(manifest.nodes) || manifest.nodes.length === 0) {
      this.manifest = manifest || null;
      this._showEmptyState('This project has no 360-degree viewpoints yet.');
      return;
    }

    this.manifest = manifest;
    this.variantId =
      opts.variantId ||
      this.options.variantId ||
      manifest.defaultVariantId ||
      manifest.variants?.[0]?.id ||
      'default';

    const startId =
      (opts.startNodeId && this.getNode(opts.startNodeId)?.id) ||
      (this.options.startNodeId && this.getNode(this.options.startNodeId)?.id) ||
      (manifest.defaultNodeId && this.getNode(manifest.defaultNodeId)?.id) ||
      manifest.nodes[0].id;

    this._hideOverlay();
    this.jumpToNode(startId);
    this.options.onReady?.(this);
  }

  jumpToNode(nodeId, yawOverride) {
    const node = this.getNode(nodeId);
    if (!node || this.destroyed) return;

    this.transitioning = false;
    this.stageEl?.setAttribute('data-transitioning', 'false');
    if (this.transitionRaf && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.transitionRaf);
      this.transitionRaf = 0;
    }

    this.prevNodeId = this.currentNodeId;
    this.currentNodeId = node.id;
    this.yawDeg = normalizeYawDeg(
      yawOverride !== undefined ? yawOverride : node.defaultYawDeg,
    );
    this.pitchDeg = -3;
    this.fovDeg = this.baseFovDeg;
    this.transitionMix = 1;

    this._disposeFarTextures(node.id);
    this._loadNodeProgressive(node.id, true);
    this._prefetchNeighbors(node.id);
    this._updateHud(node);
    this._renderScene();
    this._announceNode(node);

    this.options.onNodeChange?.({
      nodeId: node.id,
      node,
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg,
    });
  }

  stepForward() {
    const links = this.getOutgoingLinks(this.currentNodeId);
    if (links.length === 0) return false;
    let best = links[0];
    let bestDiff = Math.abs(shortestYawDiffDeg(best.azimuthDeg, this.yawDeg));
    for (let i = 1; i < links.length; i++) {
      const diff = Math.abs(shortestYawDiffDeg(links[i].azimuthDeg, this.yawDeg));
      if (diff < bestDiff) {
        best = links[i];
        bestDiff = diff;
      }
    }
    return this.navigateToLink(best);
  }

  navigateToLink(link) {
    if (!link || this.destroyed || this.transitioning) return false;
    const targetNode = this.getNode(link.toNodeId);
    if (!targetNode) return false;

    const arrivalYaw = normalizeYawDeg(
      link.arrivalYawDeg !== undefined
        ? link.arrivalYawDeg
        : targetNode.defaultYawDeg,
    );

    if (isReducedMotion()) {
      this.jumpToNode(targetNode.id, arrivalYaw);
      return true;
    }

    // Begin progressive fetch for target node immediately
    this._loadNodeProgressive(targetNode.id, false);

    const startNodeId = this.currentNodeId;
    const startYaw = this.yawDeg;
    const startPitch = this.pitchDeg;
    const doorAz = normalizeYawDeg(link.azimuthDeg);
    const yawDeltaToDoor = shortestYawDiffDeg(doorAz, startYaw);
    const startFov = this.baseFovDeg;
    const minFov = Math.max(44, startFov - 16);
    const durationMs = Math.max(120, Number(link.transitionMs) || 420);

    this.transitioning = true;
    this.stageEl?.setAttribute('data-transitioning', 'true');
    this.prevNodeId = startNodeId;
    this.transitionMix = 0;

    let switched = false;
    const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const step = (now) => {
      if (this.destroyed) return;
      const elapsed = (now || Date.now()) - t0;
      const progress = Math.min(1, elapsed / durationMs);

      if (progress < 0.45) {
        const p1 = progress / 0.45;
        const ease = p1 * p1 * (3 - 2 * p1);
        this.yawDeg = normalizeYawDeg(startYaw + yawDeltaToDoor * ease * 0.65);
        this.pitchDeg = startPitch * (1 - ease) + -3 * ease;
        this.fovDeg = startFov - (startFov - minFov) * ease;
        this.transitionMix = ease * 0.35;
        this._renderScene();
      } else {
        if (!switched) {
          switched = true;
          this.currentNodeId = targetNode.id;
          this.yawDeg = arrivalYaw;
          this.pitchDeg = -3;
          this._updateHud(targetNode);
          this._announceNode(targetNode);
        }
        const p2 = (progress - 0.45) / 0.55;
        const ease = 1 - Math.pow(1 - p2, 2);
        this.fovDeg = minFov + (startFov - minFov) * ease;
        this.transitionMix = 0.35 + 0.65 * ease;
        this._renderScene();
      }

      if (progress < 1) {
        this.transitionRaf =
          typeof requestAnimationFrame === 'function'
            ? requestAnimationFrame(step)
            : setTimeout(() => step(Date.now()), 16);
      } else {
        this.transitioning = false;
        this.stageEl?.setAttribute('data-transitioning', 'false');
        this.transitionRaf = 0;
        this.prevNodeId = '';
        this.fovDeg = startFov;
        this.yawDeg = arrivalYaw;
        this.pitchDeg = -3;
        this.transitionMix = 1;
        this._disposeFarTextures(targetNode.id);
        this._prefetchNeighbors(targetNode.id);
        this._renderScene();
        this.options.onNodeChange?.({
          nodeId: targetNode.id,
          node: targetNode,
          yawDeg: this.yawDeg,
          pitchDeg: this.pitchDeg,
        });
      }
    };

    if (typeof requestAnimationFrame === 'function') {
      this.transitionRaf = requestAnimationFrame(step);
    } else {
      // Fallback for non-rAF headless test environments
      step(t0 + durationMs);
    }
    return true;
  }

  _loadNodeProgressive(nodeId, isActive) {
    const node = this.getNode(nodeId);
    if (!node || this.destroyed) return;
    const entry = pickPanoramaEntry(node, this.variantId, this.mood);
    if (!entry || (!entry.previewUrl && !entry.fullUrl)) return;

    const texKey = this._textureKey(nodeId);
    const currentTier = this.loadedTier.get(texKey);
    if (currentTier === 'full') return;

    const previewAbs = resolveRelativeUrl(entry.previewUrl, this.baseHref);
    const fullAbs = resolveRelativeUrl(entry.fullUrl, this.baseHref);

    if (!currentTier && previewAbs) {
      this._fetchTextureTier(nodeId, texKey, previewAbs, 'preview', isActive).then(
        () => {
          if (fullAbs && fullAbs !== previewAbs && !this.destroyed) {
            void this._fetchTextureTier(nodeId, texKey, fullAbs, 'full', false);
          }
        },
      );
    } else if (fullAbs && currentTier !== 'full') {
      void this._fetchTextureTier(nodeId, texKey, fullAbs, 'full', isActive);
    }
  }

  _fetchTextureTier(nodeId, texKey, url, tier, showLoading) {
    const inflightKey = `${texKey}|${tier}`;
    if (this.inflightLoads.has(inflightKey)) {
      return this.inflightLoads.get(inflightKey);
    }

    const promise = this.loadImageFn(url)
      .then((img) => {
        if (this.destroyed) return;
        const distances = computeHopDistances(this.manifest, this.currentNodeId);
        const dist = distances.get(nodeId);
        if (this.currentNodeId && dist !== undefined && dist > 2) {
          return;
        }
        const existingTier = this.loadedTier.get(texKey);
        if (existingTier === 'full' && tier === 'preview') {
          return;
        }
        this.renderer?.uploadTexture(texKey, img);
        this.loadedTier.set(texKey, tier);
        if (nodeId === this.currentNodeId || nodeId === this.prevNodeId) {
          this._renderScene();
        }
      })
      .catch(() => {
        // Keep graceful fallback backdrop if an offline/invalid URL fails
        if (showLoading && nodeId === this.currentNodeId) {
          this._renderScene();
        }
      })
      .finally(() => {
        this.inflightLoads.delete(inflightKey);
      });

    this.inflightLoads.set(inflightKey, promise);
    return promise;
  }

  _prefetchNeighbors(nodeId) {
    const links = this.getOutgoingLinks(nodeId);
    for (const lnk of links) {
      if (!lnk.toNodeId || lnk.toNodeId === nodeId) continue;
      const neighbor = this.getNode(lnk.toNodeId);
      if (!neighbor) continue;
      const entry = pickPanoramaEntry(neighbor, this.variantId, this.mood);
      if (!entry?.previewUrl) continue;
      const texKey = this._textureKey(neighbor.id);
      if (this.loadedTier.has(texKey)) continue;
      const previewAbs = resolveRelativeUrl(entry.previewUrl, this.baseHref);
      if (previewAbs) {
        void this._fetchTextureTier(neighbor.id, texKey, previewAbs, 'preview', false);
      }
    }
  }

  _disposeFarTextures(centerNodeId) {
    if (!this.manifest || !centerNodeId) return;
    const distances = computeHopDistances(this.manifest, centerNodeId);
    for (const texKey of Array.from(this.loadedTier.keys())) {
      const nodeId = texKey.split('|')[0];
      const dist = distances.get(nodeId);
      if (dist === undefined || dist > 2) {
        this.renderer?.disposeTexture(texKey);
        this.loadedTier.delete(texKey);
      }
    }
  }

  _updateHud(node) {
    this.roomTitleEl.textContent = node.label || node.id;
    const parts = [];
    if (typeof node.areaM2 === 'number' && Number.isFinite(node.areaM2)) {
      parts.push(`${node.areaM2.toFixed(1)} m\u00B2`);
    }
    const levelLabel = (this.manifest?.minimap?.levels || []).find(
      (l) => l.id === node.levelId,
    )?.label;
    if (levelLabel) parts.push(levelLabel);
    this.roomMetaEl.textContent = parts.join(' \u00B7 ');
    this.minimapActiveEl.textContent = node.label || node.id;
  }

  _announceNode(node) {
    const links = this.getOutgoingLinks(node.id);
    const doorNames = links
      .map((l) => this.getNode(l.toNodeId)?.label || l.toNodeId)
      .join(', ');
    this.liveRegionEl.textContent = doorNames
      ? `Entered ${node.label || node.id}. Connected rooms: ${doorNames}.`
      : `Entered ${node.label || node.id}.`;
  }

  _renderScene() {
    if (this.destroyed || !this.manifest) return;
    const curNode = this.getCurrentNode();
    if (!curNode) return;

    const toKey = this._textureKey(curNode.id);
    const fromKey =
      this.transitioning && this.prevNodeId
        ? this._textureKey(this.prevNodeId)
        : toKey;
    const mix = this.transitioning ? this.transitionMix : 1;

    this.renderer?.render({
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg,
      fovDeg: this.fovDeg,
      fromKey,
      toKey,
      mix,
    });

    this.compassEl.textContent = compassLabel(this.yawDeg);
    this._renderHotspots(curNode);
    this._renderMinimap();
  }

  _renderHotspots(node) {
    if (!this.hotspotsEl || typeof document === 'undefined') return;

    const activeEl = document.activeElement;
    const focusedLinkId =
      activeEl &&
      typeof this.hotspotsEl.contains === 'function' &&
      this.hotspotsEl.contains(activeEl)
        ? activeEl.getAttribute?.('data-link-id') || null
        : null;

    if (this.transitioning) {
      if (this.hotspotsEl.children.length > 0) {
        if (focusedLinkId && typeof this.stageEl.focus === 'function') {
          try {
            this.stageEl.focus({ preventScroll: true });
          } catch {
            this.stageEl.focus();
          }
        }
        this.hotspotsEl.innerHTML = '';
      }
      return;
    }

    let cw = 960;
    let ch = 540;
    if (typeof this.stageEl.getBoundingClientRect === 'function') {
      const rect = this.stageEl.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        cw = rect.width;
        ch = rect.height;
      }
    }

    const existingById = new Map();
    for (const child of Array.from(this.hotspotsEl.children || [])) {
      const id = child.getAttribute?.('data-link-id');
      if (id) existingById.set(id, child);
    }

    const visibleIds = new Set();
    const links = this.getOutgoingLinks(node.id);
    for (const lnk of links) {
      const pitch = typeof lnk.pitchDeg === 'number' ? lnk.pitchDeg : -15;
      const pt = projectDirectionToScreen(
        lnk.azimuthDeg,
        pitch,
        this.yawDeg,
        this.pitchDeg,
        this.fovDeg,
        cw,
        ch,
      );
      if (!pt) continue;

      visibleIds.add(lnk.id);
      const target = this.getNode(lnk.toNodeId);
      const label = target?.label || lnk.toNodeId;

      let btn = existingById.get(lnk.id);
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sc-tp-door';
        btn.setAttribute('data-link-id', lnk.id);

        const ring = document.createElement('span');
        ring.className = 'sc-tp-door-ring';
        ring.setAttribute('aria-hidden', 'true');
        const textSpan = document.createElement('span');
        textSpan.className = 'sc-tp-door-label';
        btn.appendChild(ring);
        btn.appendChild(textSpan);

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof this.stageEl.focus === 'function') {
            try {
              this.stageEl.focus({ preventScroll: true });
            } catch {
              this.stageEl.focus();
            }
          }
          const latestLink = this.getOutgoingLinks(this.currentNodeId).find(
            (l) => l.id === lnk.id,
          );
          this.navigateToLink(latestLink || lnk);
        });

        this.hotspotsEl.appendChild(btn);
      }

      btn.setAttribute('data-to-node', lnk.toNodeId);
      btn.setAttribute('aria-label', `Go to ${label}`);
      btn.style.left = `${pt.x.toFixed(1)}px`;
      btn.style.top = `${pt.y.toFixed(1)}px`;
      const labelSpan = btn.children?.[1];
      if (labelSpan && labelSpan.textContent !== label) {
        labelSpan.textContent = label;
      }
    }

    let removedFocused = false;
    for (const [id, child] of existingById.entries()) {
      if (!visibleIds.has(id)) {
        if (id === focusedLinkId) removedFocused = true;
        if (typeof child.remove === 'function') {
          child.remove();
        } else if (typeof this.hotspotsEl.removeChild === 'function') {
          this.hotspotsEl.removeChild(child);
        }
      }
    }
    if (removedFocused && typeof this.stageEl.focus === 'function') {
      try {
        this.stageEl.focus({ preventScroll: true });
      } catch {
        this.stageEl.focus();
      }
    }
  }

  _renderMinimap() {
    if (!this.minimapSvgEl || !this.manifest || !this.showMinimap) return;
    const nodes = this.manifest.nodes || [];
    if (nodes.length === 0) return;

    const [minX, minY, maxX, maxY] = computeWorldBounds(this.manifest);
    const svgW = 220;
    const svgH = 154;
    const pad = 16;
    const worldW = Math.max(1, maxX - minX);
    const worldH = Math.max(1, maxY - minY);
    const scale = Math.min((svgW - pad * 2) / worldW, (svgH - pad * 2) / worldH);
    const ox = (svgW - worldW * scale) * 0.5;
    const oy = (svgH - worldH * scale) * 0.5;

    const toSvg = (posMm) => [
      ox + ((Number(posMm?.[0]) || 0) - minX) * scale,
      oy + (maxY - (Number(posMm?.[1]) || 0)) * scale,
    ];

    const isDark = this.theme === 'dark';
    const fillRoom = isDark ? '#1d222e' : '#f1ece3';
    const strokeWall = isDark ? '#9ca3af' : '#3a352f';
    const accent = isDark ? '#f59e0b' : '#9a4207';
    const txtCol = isDark ? '#f3f4f6' : '#1f1d1a';

    const ns = 'http://www.w3.org/2000/svg';
    this.minimapSvgEl.innerHTML = '';

    // Background frame
    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('x', '1');
    bg.setAttribute('y', '1');
    bg.setAttribute('width', String(svgW - 2));
    bg.setAttribute('height', String(svgH - 2));
    bg.setAttribute('rx', '4');
    bg.setAttribute('fill', fillRoom);
    bg.setAttribute('stroke', strokeWall);
    bg.setAttribute('stroke-width', '1');
    this.minimapSvgEl.appendChild(bg);

    // Architectural floorplan SVG underlay when manifest.minimap.svgUrl is provided
    const rawSvgUrl = this.manifest?.minimap?.svgUrl;
    if (rawSvgUrl && typeof rawSvgUrl === 'string' && rawSvgUrl.trim()) {
      const resolvedSvgUrl = resolveRelativeUrl(rawSvgUrl.trim(), this.baseHref);
      if (resolvedSvgUrl && !this._failedMinimapUrls?.has(resolvedSvgUrl)) {
        const underlay = document.createElementNS(ns, 'image');
        underlay.setAttribute('data-testid', 'minimap-svg-underlay');
        underlay.setAttribute('href', resolvedSvgUrl);
        underlay.setAttribute('x', '4');
        underlay.setAttribute('y', '4');
        underlay.setAttribute('width', String(svgW - 8));
        underlay.setAttribute('height', String(svgH - 8));
        underlay.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        underlay.setAttribute('opacity', '0.82');
        underlay.addEventListener('error', () => {
          this._failedMinimapUrls = this._failedMinimapUrls || new Set();
          this._failedMinimapUrls.add(resolvedSvgUrl);
          if (typeof underlay.remove === 'function') underlay.remove();
        });
        this.minimapSvgEl.appendChild(underlay);
      }
    }

    // Door links
    const drawnPairs = new Set();
    for (const lnk of this.manifest.links || []) {
      const pair = [lnk.fromNodeId, lnk.toNodeId].sort().join(':');
      if (drawnPairs.has(pair)) continue;
      drawnPairs.add(pair);
      const nA = this.getNode(lnk.fromNodeId);
      const nB = this.getNode(lnk.toNodeId);
      if (!nA || !nB) continue;
      const [x1, y1] = toSvg(nA.posMm);
      const [x2, y2] = toSvg(nB.posMm);
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x1.toFixed(1));
      line.setAttribute('y1', y1.toFixed(1));
      line.setAttribute('x2', x2.toFixed(1));
      line.setAttribute('y2', y2.toFixed(1));
      line.setAttribute('stroke', strokeWall);
      line.setAttribute('stroke-width', '1.4');
      line.setAttribute('stroke-dasharray', '4 3');
      this.minimapSvgEl.appendChild(line);
    }

    // Active FOV radar cone (0 deg = +X right, 90 deg = +Y up)
    const curNode = this.getCurrentNode();
    if (curNode) {
      const [cx, cy] = toSvg(curNode.posMm);
      const halfCone = Math.min(44, Math.max(20, this.fovDeg * 0.42));
      const r1 = ((this.yawDeg - halfCone) * Math.PI) / 180;
      const r2 = ((this.yawDeg + halfCone) * Math.PI) / 180;
      const coneLen = 30;
      const x1 = cx + Math.cos(r1) * coneLen;
      const y1 = cy - Math.sin(r1) * coneLen;
      const x2 = cx + Math.cos(r2) * coneLen;
      const y2 = cy - Math.sin(r2) * coneLen;
      const cone = document.createElementNS(ns, 'path');
      cone.setAttribute('data-testid', 'minimap-fov-cone');
      cone.setAttribute('data-yaw', String(Math.round(this.yawDeg)));
      cone.setAttribute(
        'd',
        `M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${coneLen} ${coneLen} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`,
      );
      cone.setAttribute('fill', accent);
      cone.setAttribute('opacity', '0.38');
      this.minimapSvgEl.appendChild(cone);
    }

    // Interactive room nodes (hit circle scaled so touch target >= 44x44 CSS px even on compact minimaps)
    let renderedSvgWidth = 0;
    if (typeof this.minimapSvgEl.getBoundingClientRect === 'function') {
      renderedSvgWidth = this.minimapSvgEl.getBoundingClientRect().width || 0;
    }
    if (renderedSvgWidth <= 0) {
      let stageW = 960;
      if (typeof this.stageEl?.getBoundingClientRect === 'function') {
        stageW = this.stageEl.getBoundingClientRect().width || 960;
      }
      renderedSvgWidth = stageW <= 639 ? 104 : 176;
    }
    const hitRadiusSvg = Math.max(
      18,
      Math.ceil((22.5 * svgW) / Math.max(80, renderedSvgWidth)),
    );

    for (const n of nodes) {
      const active = n.id === this.currentNodeId;
      const [nx, ny] = toSvg(n.posMm);
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('data-minimap-node', n.id);
      g.setAttribute('aria-label', `Jump to ${n.label || n.id}`);
      g.style.cursor = 'pointer';

      const hit = document.createElementNS(ns, 'circle');
      hit.setAttribute('cx', nx.toFixed(1));
      hit.setAttribute('cy', ny.toFixed(1));
      hit.setAttribute('r', String(hitRadiusSvg));
      hit.setAttribute('fill', 'transparent');

      const dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('cx', nx.toFixed(1));
      dot.setAttribute('cy', ny.toFixed(1));
      dot.setAttribute('r', active ? '5.5' : '4');
      dot.setAttribute('fill', active ? accent : fillRoom);
      dot.setAttribute('stroke', active ? txtCol : accent);
      dot.setAttribute('stroke-width', '1.8');

      g.appendChild(hit);
      g.appendChild(dot);

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        this.jumpToNode(n.id);
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.jumpToNode(n.id);
        }
      });

      this.minimapSvgEl.appendChild(g);
    }
  }

  _showLoadingState(message) {
    this.overlayBoxEl.innerHTML = '';
    const h = document.createElement('h2');
    h.textContent = 'Loading 360\u00B0 Tour';
    const p = document.createElement('p');
    p.textContent = message;
    this.overlayBoxEl.appendChild(h);
    this.overlayBoxEl.appendChild(p);
    this.overlayEl.classList.add('is-visible');
  }

  _showEmptyState(message) {
    this.overlayBoxEl.innerHTML = '';
    const h = document.createElement('h2');
    h.textContent = 'No Tour Viewpoints';
    const p = document.createElement('p');
    p.textContent = message;
    this.overlayBoxEl.appendChild(h);
    this.overlayBoxEl.appendChild(p);
    this.overlayEl.classList.add('is-visible');
  }

  _showErrorState(title, detail, onRetry) {
    this.overlayBoxEl.innerHTML = '';
    const h = document.createElement('h2');
    h.textContent = title;
    const p = document.createElement('p');
    p.textContent = detail;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sc-tp-action-btn';
    btn.textContent = 'Retry';
    btn.addEventListener('click', onRetry);
    this.overlayBoxEl.appendChild(h);
    this.overlayBoxEl.appendChild(p);
    this.overlayBoxEl.appendChild(btn);
    this.overlayEl.classList.add('is-visible');
  }

  _hideOverlay() {
    this.overlayEl.classList.remove('is-visible');
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.transitionRaf && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.transitionRaf);
    }
    this.resizeObserver?.disconnect();
    if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
      window.removeEventListener('resize', this._onResize);
    }
    this.stageEl?.removeEventListener('pointerdown', this._onPointerDown);
    this.stageEl?.removeEventListener('pointermove', this._onPointerMove);
    this.stageEl?.removeEventListener('pointerup', this._onPointerUp);
    this.stageEl?.removeEventListener('pointercancel', this._onPointerUp);
    this.stageEl?.removeEventListener('wheel', this._onWheel);
    this.stageEl?.removeEventListener('keydown', this._onKeyDown);
    this.turnLeftBtn?.removeEventListener('click', this._onTurnLeft);
    this.turnRightBtn?.removeEventListener('click', this._onTurnRight);
    this.stepBtn?.removeEventListener('click', this._onStepForward);
    this.fullscreenBtn?.removeEventListener('click', this._onFullscreen);
    this.renderer?.destroy();
    this.loadedTier.clear();
    this.inflightLoads.clear();
    if (this.rootEl && this.rootEl.parentNode === this.container) {
      this.container.removeChild(this.rootEl);
    }
  }
}

function mountTourPlayer(target, options = {}) {
  return new TourPlayer(target, options);
}

function registerTourPlayerElement() {
  if (
    typeof window === 'undefined' ||
    typeof HTMLElement === 'undefined' ||
    !window.customElements
  ) {
    return;
  }
  if (window.customElements.get('spatiocad-tour')) {
    return;
  }

  class SpatioCadTourElement extends HTMLElement {
    static get observedAttributes() {
      return [
        'tour-url',
        'start-node-id',
        'hide-minimap',
        'theme',
        'demo-watermark',
      ];
    }

    constructor() {
      super();
      this._player = null;
      this._manifest = null;
    }

    get player() {
      return this._player;
    }

    get manifest() {
      return this._manifest;
    }

    set manifest(value) {
      this._manifest = value;
      if (this._player && value) {
        this._player.setManifest(value, {
          startNodeId: this.getAttribute('start-node-id') || undefined,
        });
      }
    }

    connectedCallback() {
      if (!this.style.display) this.style.display = 'block';
      this._mount();
    }

    disconnectedCallback() {
      this._player?.destroy();
      this._player = null;
    }

    attributeChangedCallback(name, oldVal, newVal) {
      if (oldVal === newVal || !this.isConnected) return;
      if (name === 'hide-minimap' && this._player) {
        const hide = newVal !== null && newVal !== 'false';
        this._player.setShowMinimap(!hide);
        return;
      }
      if (name === 'theme' && this._player) {
        this._player.setTheme(newVal === 'light' ? 'light' : 'dark');
        return;
      }
      if (name === 'demo-watermark' && this._player) {
        this._player.setDemoWatermark(newVal !== 'false');
        return;
      }
      this._mount();
    }

    _mount() {
      this._player?.destroy();
      const hideMinimap =
        this.hasAttribute('hide-minimap') &&
        this.getAttribute('hide-minimap') !== 'false';
      const demoWatermark = this.getAttribute('demo-watermark') !== 'false';

      this._player = new TourPlayer(this, {
        tourUrl: this.getAttribute('tour-url') || undefined,
        manifest: this._manifest || undefined,
        startNodeId: this.getAttribute('start-node-id') || undefined,
        showMinimap: !hideMinimap,
        demoWatermark,
        theme: this.getAttribute('theme') === 'light' ? 'light' : 'dark',
        onReady: () => {
          this.dispatchEvent(new CustomEvent('spatiocad:tour-ready', { bubbles: true }));
        },
        onNodeChange: (detail) => {
          this.dispatchEvent(
            new CustomEvent('spatiocad:tour-node', { bubbles: true, detail }),
          );
        },
        onError: (error) => {
          this.dispatchEvent(
            new CustomEvent('spatiocad:tour-error', {
              bubbles: true,
              detail: { error, message: error?.message || String(error) },
            }),
          );
        },
      });
    }
  }

  window.customElements.define('spatiocad-tour', SpatioCadTourElement);
}

registerTourPlayerElement();

export const DEFAULT_CDN_BASE_URL = 'https://spatiocad.com/embed/';
export const GITHUB_PAGES_FALLBACK_URL =
  'https://spatiocad.github.io/react-bim-editor/spatiocad/';

export const SPATIOCAD_URLS = Object.freeze({
  home: 'https://spatiocad.com',
  homePl: 'https://spatiocad.com/pl',
  studio: 'https://spatiocad.com/studio/',
  embed: 'https://spatiocad.com/embed/',
  catalog: 'https://spatiocad.com/catalog',
  mcp: 'https://spatiocad.com/mcp',
  mcpEndpoint: 'https://mcp.spatiocad.com/mcp',
  manufacturers: 'https://spatiocad.com/manufacturers',
  services: 'https://spatiocad.com/services',
  pricing: 'https://spatiocad.com/pricing',
  reactDemo: 'https://spatiocad.github.io/react-bim-editor/',
  chromeExtension: 'https://github.com/SpatioCAD/chrome-extension',
  github: 'https://github.com/SpatioCAD',
  llmsTxt: 'https://spatiocad.com/llms.txt',
});

/** @deprecated Keyless Demo Version mode is now supported; kept for backwards compatibility. */
export const MISSING_API_KEY_ERROR =
  'SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account';

export const KEYLESS_DEMO_INFO_MESSAGE =
  '[SpatioCAD] Running in keyless Demo Version mode (bottom-right & export/print watermark active). Get a license key to remove watermarks: https://spatiocad.com/account';

const SDK_SHELL_CSS = `
.sc-sdk-shell {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background: #14171f;
  color: #f3f4f6;
  font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  box-sizing: border-box;
}
.sc-sdk-shell[data-theme="light"] {
  background: #faf7f2;
  color: #1f1d1a;
}
.sc-sdk-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  background: #14171f;
  border-bottom: 1px solid rgba(243, 244, 246, 0.16);
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-topbar {
  background: #faf7f2;
  border-bottom: 1px solid rgba(31, 29, 26, 0.18);
}
.sc-sdk-tabs {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 8px;
  background: #1d222e;
  border: 1px solid rgba(243, 244, 246, 0.16);
  max-width: 100%;
  overflow-x: auto;
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-tabs {
  background: #f1ece3;
  border: 1px solid rgba(31, 29, 26, 0.18);
}
.sc-sdk-tab {
  border: 1px solid transparent;
  background: transparent;
  color: #f3f4f6;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 13px;
  min-height: 36px;
  border-radius: 6px;
  white-space: nowrap;
  cursor: pointer;
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-tab {
  color: #1f1d1a;
}
.sc-sdk-tab:hover {
  background: #262d3d;
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-tab:hover {
  background: #e8e1d5;
}
.sc-sdk-tab[aria-selected="true"] {
  background: #f59e0b;
  color: #0c0f15;
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-tab[aria-selected="true"] {
  background: #9a4207;
  color: #ffffff;
}
.sc-sdk-tab:focus-visible {
  outline: 2.5px solid #f59e0b;
  outline-offset: 2px;
}
.sc-sdk-shell[data-theme="light"] .sc-sdk-tab:focus-visible {
  outline-color: #9a4207;
}
.sc-sdk-stage {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
}
.sc-sdk-tour-host {
  position: relative;
  width: 100%;
  height: 100%;
}
@media (max-width: 1024px), (pointer: coarse) {
  .sc-sdk-tab {
    min-height: 44px;
    min-width: 44px;
    padding: 8px 12px;
  }
}
@media (max-width: 639px) {
  .sc-sdk-tabs {
    width: 100%;
    justify-content: space-between;
  }
  .sc-sdk-tab {
    flex: 1 1 auto;
    padding: 8px;
  }
}
`;

function normalizeApiKey(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim();
}

function resolveEnabledTabs(options) {
  const hasExternalTour = Boolean(options.tourUrl || options.tourManifest);
  const feat = options.features;
  const preset = options.preset;

  let plan2d = true;
  let view3d = true;
  let render = true;
  let tour = hasExternalTour;

  if (preset === 'floor-plan') {
    view3d = false;
    render = false;
  } else if (preset === 'floor-plan-editor') {
    view3d = false;
    render = false;
  } else if (preset === 'bim-viewer' || preset === 'interior-configurator') {
    render = false;
    tour = true;
  } else if (preset === 'full') {
    tour = true;
  }

  if (typeof feat === 'string' && feat.trim()) {
    const set = new Set(
      feat
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
    );
    if (!set.has('all')) {
      plan2d = set.has('plan2d') || set.has('2d');
      view3d = set.has('view3d') || set.has('3d');
      render = set.has('render');
      tour = tour || set.has('tour') || set.has('360');
    }
  } else if (Array.isArray(feat)) {
    const set = new Set(feat.map((s) => String(s).toLowerCase()));
    plan2d = set.has('plan2d') || set.has('2d');
    view3d = set.has('view3d') || set.has('3d');
    render = set.has('render');
    tour = tour || set.has('tour') || set.has('360');
  } else if (feat && typeof feat === 'object') {
    if (feat.plan2d === false) plan2d = false;
    if (feat.view3d === false) view3d = false;
    if (feat.render === false) render = false;
    if (feat.tour === false && !hasExternalTour) tour = false;
    if (feat.tour === true) tour = true;
  }

  const tabs = [];
  if (plan2d) tabs.push({ id: '2d', label: '2D' });
  if (view3d) tabs.push({ id: '3d', label: '3D' });
  if (render) tabs.push({ id: 'render', label: 'Render' });
  if (tour || hasExternalTour) tabs.push({ id: 'tour', label: '360\u00B0' });
  if (tabs.length === 0) tabs.push({ id: '2d', label: '2D' });
  return tabs;
}

function renderSdkError(container, message) {
  if (!container || typeof document === 'undefined') return;
  const wrapper = document.createElement('div');
  wrapper.setAttribute('role', 'alert');
  wrapper.setAttribute('data-testid', 'spatiocad-sdk-error');
  wrapper.style.cssText =
    'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;min-height:220px;background:#090b10;color:#e2e8f0;text-align:center;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;box-sizing:border-box;';
  const card = document.createElement('div');
  card.style.cssText =
    'max-width:480px;padding:20px 24px;border-radius:12px;border:1px solid rgba(248,113,113,0.35);background:rgba(15,23,42,0.96);';
  const title = document.createElement('div');
  title.textContent = 'SpatioCAD SDK Initialization Error';
  title.style.cssText =
    'font-size:15px;font-weight:600;color:#fca5a5;margin-bottom:8px;';
  const body = document.createElement('div');
  body.textContent = message;
  body.style.cssText =
    'font-size:13px;line-height:1.55;color:#cbd5e1;margin-bottom:12px;';
  const link = document.createElement('a');
  link.href = 'https://spatiocad.com/account';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Get an SDK Key at spatiocad.com/account';
  link.style.cssText =
    'display:inline-block;padding:6px 12px;border-radius:6px;background:#0284c7;color:#f0f9ff;font-size:12px;font-weight:600;text-decoration:none;';
  card.appendChild(title);
  card.appendChild(body);
  card.appendChild(link);
  wrapper.appendChild(card);
  container.innerHTML = '';
  container.appendChild(wrapper);
}

export function buildEmbedUrl(options = {}) {
  const rawBase = options.baseUrl || DEFAULT_CDN_BASE_URL;
  const normalized = rawBase.endsWith('.html')
    ? rawBase
    : rawBase.endsWith('/')
      ? `${rawBase}index.html`
      : `${rawBase}/index.html`;

  const baseOrigin =
    typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : 'https://spatiocad.com/';
  const url = new URL(normalized, baseOrigin);
  const sp = url.searchParams;

  sp.set('host', 'parent');
  sp.set('embed', '1');
  sp.set('persist', options.persist ? '1' : '0');
  sp.set('onboarding', options.onboarding || 'skip');

  if (
    typeof window !== 'undefined' &&
    window.location?.origin &&
    window.location.origin !== 'null'
  ) {
    sp.set('parentOrigin', window.location.origin);
  }
  if (options.preset) sp.set('preset', options.preset);
  if (options.accessMode) {
    sp.set('accessMode', options.accessMode);
  } else if (typeof options.readOnly === 'boolean') {
    sp.set('accessMode', options.readOnly ? 'ro' : 'rw');
  }
  if (options.country) sp.set('country', options.country);
  if (options.features) {
    sp.set(
      'features',
      Array.isArray(options.features)
        ? options.features.join(',')
        : String(options.features),
    );
  }
  if (options.viewMode) sp.set('viewMode', options.viewMode);
  const effectiveWalk = Boolean(
    options.walk ||
      options.walkMode ||
      (options.viewMode === 'tour' &&
        !options.tourUrl &&
        !options.tourManifest),
  );
  if (effectiveWalk) sp.set('walk', '1');
  if (options.hideViewModeSwitcher) sp.set('hideViewModeSwitcher', '1');
  if (options.locale) sp.set('lang', options.locale);
  if (options.theme) sp.set('theme', options.theme);
  if (options.accentColor) sp.set('accentColor', options.accentColor);
  if (options.canvasColor) sp.set('modelBackground', options.canvasColor);
  if (options.panelColor) sp.set('panelColor', options.panelColor);
  if (options.backgroundColor) sp.set('backgroundColor', options.backgroundColor);
  if (options.webgl) sp.set('webgl', '1');

  const apiKey = normalizeApiKey(options.apiKey);
  if (options.includeApiKeyInUrl === true && apiKey) {
    sp.set('apiKey', apiKey);
  } else {
    sp.delete('apiKey');
    sp.delete('apikey');
  }

  if (options.projectUrl) {
    sp.set('file', options.projectUrl);
  } else if (options.sample) {
    sp.set('sample', '1');
  } else {
    sp.set('new', '1');
  }

  return url.toString();
}

export function mount(target, options = {}) {
  if (typeof document === 'undefined') {
    throw new Error('SpatioCAD.mount() requires a browser DOM environment.');
  }
  const container =
    typeof target === 'string' ? document.querySelector(target) : target;
  if (!container) {
    throw new Error(
      `SpatioCAD.mount(): target container not found (${String(target)})`,
    );
  }

  const apiKey = normalizeApiKey(options.apiKey);
  if (
    !apiKey &&
    typeof console !== 'undefined' &&
    typeof console.info === 'function'
  ) {
    console.info(KEYLESS_DEMO_INFO_MESSAGE);
  }

  const hasExternalTour = Boolean(options.tourUrl || options.tourManifest);
  const minHeightCss =
    typeof options.minHeight === 'number'
      ? `${options.minHeight}px`
      : options.minHeight || '560px';

  let activeMode = options.viewMode || (hasExternalTour ? 'tour' : '2d');
  let iframe = null;
  let targetOrigin = '*';
  let reqSeq = 1;
  let readyFired = false;
  let tourPlayer = null;
  let shellEl = null;
  let stageEl = null;
  let tourHostEl = null;
  const tabButtons = new Map();
  const pending = new Map();
  const readyWaiters = [];

  function sendAuthHandshake() {
    if (!iframe?.contentWindow) return;
    const pageOrigin =
      typeof window !== 'undefined' &&
      window.location?.origin &&
      window.location.origin !== 'null'
        ? window.location.origin
        : undefined;
    iframe.contentWindow.postMessage(
      {
        type: 'cadcraft:auth-sdk',
        apiKey: apiKey || '',
        ...(apiKey ? {} : { mode: 'demo' }),
        ...(pageOrigin ? { origin: pageOrigin } : {}),
      },
      targetOrigin,
    );
  }

  function onMessage(ev) {
    if (!iframe?.contentWindow || ev.source !== iframe.contentWindow) return;
    if (targetOrigin !== '*' && ev.origin !== targetOrigin) return;
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (
      data.type === 'cadcraft:auth-required' ||
      data.type === 'cadcraft:ready-for-auth'
    ) {
      sendAuthHandshake();
      return;
    }
    if (data.type === 'cadcraft:failed' || data.type === 'cadcraft:error') {
      const msg =
        typeof data.error === 'string'
          ? data.error
          : typeof data.message === 'string'
            ? data.message
            : 'SpatioCAD engine error';
      const err = new Error(msg);
      if (data.type === 'cadcraft:failed' || !readyFired) {
        renderSdkError(container, msg);
      }
      if (typeof options.onError === 'function') {
        options.onError(err);
      }
      return;
    }
    if (data.type === 'cadcraft:ready' && !readyFired) {
      readyFired = true;
      const walkActive = Boolean(
        options.walk ||
          options.walkMode ||
          (activeMode === 'tour' && !hasExternalTour),
      );
      if (
        walkActive ||
        options.walk !== undefined ||
        options.walkMode !== undefined
      ) {
        iframe.contentWindow.postMessage(
          {
            type: 'cadcraft:init',
            options: {
              walk: walkActive,
              walkMode: walkActive,
              ...(activeMode ? { viewMode: activeMode } : {}),
            },
          },
          targetOrigin,
        );
      }
      if (hasExternalTour) {
        // Ensure internal WASM view switcher stays hidden so there is only 1 tab bar
        sendRpc(
          'cadcraft:exec',
          { command: 'options', params: { hideViewModeSwitcher: true } },
          'options(hideViewModeSwitcher)',
        ).catch(() => {});
      }
      while (readyWaiters.length > 0) {
        const resolve = readyWaiters.shift();
        resolve();
      }
      if (typeof options.onReady === 'function') {
        options.onReady();
      }
    }
    if (data.id && pending.has(data.id)) {
      const entry = pending.get(data.id);
      pending.delete(data.id);
      clearTimeout(entry.timer);
      if (data.ok === false) {
        entry.reject(new Error(String(data.error || 'SpatioCAD RPC error')));
      } else {
        entry.resolve(data.result ?? data);
      }
    }
  }

  window.addEventListener('message', onMessage);

  function mountIframe(initialMode) {
    if (iframe) return iframe;
    const iframeOptions = {
      ...options,
      viewMode: initialMode,
      hideViewModeSwitcher: Boolean(
        options.hideViewModeSwitcher || hasExternalTour,
      ),
    };
    const iframeUrl = buildEmbedUrl(iframeOptions);
    const baseHref =
      typeof window !== 'undefined' && window.location?.href
        ? window.location.href
        : 'https://spatiocad.com/';
    const resolvedOrigin = new URL(iframeUrl, baseHref).origin;
    targetOrigin =
      resolvedOrigin && resolvedOrigin !== 'null' ? resolvedOrigin : '*';

    const el = document.createElement('iframe');
    el.src = iframeUrl;
    el.title = options.title || 'SpatioCAD 2D/3D BIM Embed';
    el.setAttribute('data-testid', 'spatiocad-iframe');
    el.allow = 'fullscreen; clipboard-read; clipboard-write';
    el.style.width = '100%';
    el.style.height = hasExternalTour ? '100%' : minHeightCss;
    el.style.border = '0';
    el.style.display = 'block';
    el.addEventListener('load', sendAuthHandshake);
    iframe = el;
    (stageEl || container).appendChild(el);
    return el;
  }

  function ensureTourPlayer() {
    if (tourPlayer || !tourHostEl) return tourPlayer;
    tourPlayer = new TourPlayer(tourHostEl, {
      tourUrl: options.tourUrl,
      manifest: options.tourManifest,
      startNodeId: options.startNodeId,
      showMinimap: options.showMinimap !== false,
      demoWatermark: !apiKey,
      theme: options.theme === 'light' ? 'light' : 'dark',
      onReady: () => {
        if (!iframe && typeof options.onReady === 'function') {
          options.onReady();
        }
      },
      onError: options.onError,
    });
    return tourPlayer;
  }

  function updateTabUi() {
    for (const [id, btn] of tabButtons.entries()) {
      btn.setAttribute('aria-selected', String(id === activeMode));
    }
    if (hasExternalTour && stageEl) {
      if (activeMode === 'tour') {
        if (tourHostEl) tourHostEl.style.display = 'block';
        if (iframe) iframe.style.display = 'none';
        ensureTourPlayer();
      } else {
        if (tourHostEl) tourHostEl.style.display = 'none';
        const el = mountIframe(activeMode);
        el.style.display = 'block';
      }
    }
  }

  if (hasExternalTour) {
    shellEl = document.createElement('div');
    shellEl.className = 'sc-sdk-shell';
    shellEl.setAttribute('data-theme', options.theme === 'light' ? 'light' : 'dark');
    shellEl.style.minHeight = minHeightCss;
    shellEl.style.height = minHeightCss;

    const styleEl = document.createElement('style');
    styleEl.textContent = SDK_SHELL_CSS;
    shellEl.appendChild(styleEl);

    if (!options.hideViewModeSwitcher) {
      const topbar = document.createElement('div');
      topbar.className = 'sc-sdk-topbar';
      const tablist = document.createElement('nav');
      tablist.className = 'sc-sdk-tabs';
      tablist.setAttribute('role', 'tablist');
      tablist.setAttribute('aria-label', 'View mode');

      const tabs = resolveEnabledTabs(options);
      for (const tab of tabs) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sc-sdk-tab';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('data-view', tab.id);
        btn.setAttribute('data-testid', `view-tab-${tab.id}`);
        btn.setAttribute('aria-selected', String(tab.id === activeMode));
        btn.textContent = tab.label;
        btn.addEventListener('click', () => {
          void switchViewMode(tab.id);
        });
        tabButtons.set(tab.id, btn);
        tablist.appendChild(btn);
      }

      topbar.appendChild(tablist);
      shellEl.appendChild(topbar);
    }

    stageEl = document.createElement('div');
    stageEl.className = 'sc-sdk-stage';

    tourHostEl = document.createElement('div');
    tourHostEl.className = 'sc-sdk-tour-host';
    tourHostEl.setAttribute('data-testid', 'spatiocad-tour-container');
    stageEl.appendChild(tourHostEl);
    shellEl.appendChild(stageEl);
    container.appendChild(shellEl);

    updateTabUi();
  } else {
    mountIframe(options.viewMode);
  }

  function waitUntilReady() {
    if (readyFired) return Promise.resolve();
    return new Promise((resolve) => readyWaiters.push(resolve));
  }

  function sendRpc(type, payload, label, timeoutMs = 30000) {
    return new Promise((resolve, reject) => {
      if (!iframe?.contentWindow) {
        reject(new Error('SpatioCAD iframe is not mounted'));
        return;
      }
      const id = `sc_${reqSeq++}`;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`SpatioCAD RPC timeout (${label})`));
      }, timeoutMs);
      pending.set(id, { resolve, reject, timer });
      iframe.contentWindow.postMessage(
        { ...payload, type, id },
        targetOrigin,
      );
    });
  }

  function sendControl(method, params = {}, timeoutMs = 30000) {
    return sendRpc(
      'cadcraft:control',
      { method, command: method, params },
      method,
      timeoutMs,
    );
  }

  function exec(command, params = {}, timeoutMs = 30000) {
    return sendRpc('cadcraft:exec', { command, params }, command, timeoutMs);
  }

  function openBytes(name, bytes) {
    if (!iframe?.contentWindow) {
      throw new Error('SpatioCAD iframe is not mounted');
    }
    const normalized =
      bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    iframe.contentWindow.postMessage(
      { type: 'cadcraft:open', name: name || 'Drawing.dxf', bytes: normalized },
      targetOrigin,
    );
  }

  async function switchViewMode(mode) {
    activeMode = mode;
    if (hasExternalTour) {
      const wasMounted = Boolean(iframe);
      updateTabUi();
      if (mode === 'tour') {
        return { ok: true, mode: 'tour' };
      }
      if (wasMounted) {
        await waitUntilReady();
        return exec('ui.view_mode', { mode });
      }
      return { ok: true, mode };
    }
    return exec('ui.view_mode', { mode });
  }

  return {
    get iframe() {
      return iframe;
    },
    get tourPlayer() {
      return tourPlayer;
    },
    sendControl,
    exec,
    openBytes,
    setEmbedConfig(config) {
      return sendControl('ui.embed.config', config);
    },
    setAccessMode(mode) {
      return sendControl('ui.embed.config', { accessMode: mode });
    },
    setViewMode(mode) {
      return switchViewMode(mode);
    },
    destroy() {
      if (iframe) {
        iframe.removeEventListener('load', sendAuthHandshake);
        iframe.remove();
      }
      tourPlayer?.destroy();
      tourPlayer = null;
      shellEl?.remove();
      if (typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
        window.removeEventListener('message', onMessage);
      }
      for (const [, entry] of pending) {
        clearTimeout(entry.timer);
        entry.reject(new Error('SpatioCAD instance destroyed'));
      }
      pending.clear();
    },
  };
}

function readElementOptions(el) {
  const boolAttr = (name) =>
    el.hasAttribute(name) && el.getAttribute(name) !== 'false';
  return {
    apiKey: el.getAttribute('api-key') || undefined,
    baseUrl: el.getAttribute('base-url') || undefined,
    projectUrl:
      el.getAttribute('project-url') || el.getAttribute('src') || undefined,
    sample: boolAttr('sample'),
    preset: el.getAttribute('preset') || undefined,
    accessMode:
      el.getAttribute('access-mode') ||
      el.getAttribute('mode') ||
      (boolAttr('read-only') ? 'ro' : undefined),
    country: el.getAttribute('country') || undefined,
    onboarding: el.getAttribute('onboarding') || 'skip',
    features: el.getAttribute('features') || undefined,
    viewMode: el.getAttribute('view-mode') || undefined,
    walk:
      boolAttr('walk') || boolAttr('walk-mode') || el._walkMode === true
        ? true
        : el.getAttribute('walk') === 'false' || el._walkMode === false
          ? false
          : undefined,
    walkMode:
      boolAttr('walk') || boolAttr('walk-mode') || el._walkMode === true
        ? true
        : el.getAttribute('walk-mode') === 'false' || el._walkMode === false
          ? false
          : undefined,
    tourUrl: el.getAttribute('tour-url') || undefined,
    tourManifest: el._tourManifest || undefined,
    showMinimap: !boolAttr('hide-minimap'),
    startNodeId: el.getAttribute('start-node-id') || undefined,
    hideViewModeSwitcher: boolAttr('hide-view-mode-switcher'),
    locale: el.getAttribute('locale') || el.getAttribute('lang') || undefined,
    theme: el.getAttribute('theme') || undefined,
    accentColor: el.getAttribute('accent-color') || undefined,
    canvasColor: el.getAttribute('canvas-color') || undefined,
    panelColor: el.getAttribute('panel-color') || undefined,
    backgroundColor: el.getAttribute('background-color') || undefined,
    webgl: boolAttr('webgl'),
    persist: boolAttr('persist'),
    minHeight: el.getAttribute('min-height') || '560px',
    title: el.getAttribute('title') || undefined,
    onReady: () => {
      el.dispatchEvent(new CustomEvent('spatiocad:ready', { bubbles: true }));
    },
    onError: (error) => {
      el.dispatchEvent(
        new CustomEvent('spatiocad:error', {
          bubbles: true,
          detail: { error, message: error?.message || String(error) },
        }),
      );
    },
  };
}

export function registerWebComponents() {
  if (
    typeof window === 'undefined' ||
    typeof HTMLElement === 'undefined' ||
    !window.customElements
  ) {
    return;
  }

  const BaseClass = class SpatioCadElement extends HTMLElement {
    static get observedAttributes() {
      return [
        'api-key',
        'src',
        'project-url',
        'base-url',
        'sample',
        'preset',
        'access-mode',
        'mode',
        'read-only',
        'country',
        'features',
        'view-mode',
        'walk',
        'walk-mode',
        'tour-url',
        'hide-minimap',
        'start-node-id',
        'hide-view-mode-switcher',
        'locale',
        'theme',
        'accent-color',
        'canvas-color',
        'min-height',
      ];
    }

    constructor() {
      super();
      this._instance = null;
      this._tourManifest = null;
      this._walkMode = undefined;
    }

    get editor() {
      return this._instance;
    }

    get walk() {
      return this._walkMode ?? this.hasAttribute('walk');
    }

    set walk(val) {
      this._walkMode = Boolean(val);
      if (this.isConnected) this._remount();
    }

    get walkMode() {
      return this._walkMode ?? (this.hasAttribute('walk') || this.hasAttribute('walk-mode'));
    }

    set walkMode(val) {
      this._walkMode = Boolean(val);
      if (this.isConnected) this._remount();
    }

    get tourManifest() {
      return this._tourManifest;
    }

    set tourManifest(val) {
      this._tourManifest = val;
      if (this.isConnected) this._remount();
    }

    connectedCallback() {
      this.style.display = this.style.display || 'block';
      this._remount();
    }

    disconnectedCallback() {
      if (this._instance) {
        this._instance.destroy();
        this._instance = null;
      }
    }

    attributeChangedCallback(name, oldVal, newVal) {
      if (oldVal === newVal || !this.isConnected) return;
      if (
        (name === 'access-mode' || name === 'mode') &&
        this._instance &&
        (newVal === 'ro' || newVal === 'rw')
      ) {
        this._instance.setAccessMode(newVal).catch(() => {});
        return;
      }
      if (name === 'view-mode' && this._instance && newVal) {
        this._instance.setViewMode(newVal).catch(() => {});
        return;
      }
      this._remount();
    }

    _remount() {
      if (this._instance) {
        this._instance.destroy();
        this._instance = null;
      }
      this.innerHTML = '';
      try {
        this._instance = mount(this, readElementOptions(this));
      } catch {
        this._instance = null;
      }
    }
  };

  for (const tagName of ['spatiocad-floorplan', 'spatiocad-editor']) {
    if (!window.customElements.get(tagName)) {
      window.customElements.define(tagName, class extends BaseClass {});
    }
  }
}

registerWebComponents();

export default {
  DEFAULT_CDN_BASE_URL,
  GITHUB_PAGES_FALLBACK_URL,
  KEYLESS_DEMO_INFO_MESSAGE,
  MISSING_API_KEY_ERROR,
  SPATIOCAD_URLS,
  buildEmbedUrl,
  mount,
  registerWebComponents,
};
