var _e = Object.defineProperty;
var Ce = (n, e, i) => e in n ? _e(n, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : n[e] = i;
var Ot = (n, e, i) => Ce(n, typeof e != "symbol" ? e + "" : e, i);
import { jsxs as Tt, jsx as J } from "react/jsx-runtime";
import { forwardRef as Ne, useState as Vt, useRef as Z, useMemo as Kt, useImperativeHandle as Ae, useEffect as X } from "react";
const Ie = [
  "plan2d",
  "view3d",
  "render",
  "tour",
  "drafting",
  "library",
  "ai",
  "projectIo"
], te = {
  plan2d: !0,
  view3d: !0,
  render: !0,
  tour: !0,
  drafting: !0,
  library: !0,
  ai: !0,
  projectIo: !0
};
function we(n) {
  switch (n) {
    case "floor-plan":
      return {
        accessMode: "ro",
        features: {
          plan2d: !0,
          view3d: !1,
          render: !1,
          tour: !1,
          drafting: !1,
          library: !1,
          ai: !1,
          projectIo: !1
        },
        viewMode: "2d"
      };
    case "floor-plan-editor":
      return {
        accessMode: "rw",
        features: {
          plan2d: !0,
          view3d: !1,
          render: !1,
          tour: !1,
          drafting: !0,
          library: !0,
          ai: !1,
          projectIo: !1
        },
        viewMode: "2d"
      };
    case "bim-viewer":
      return {
        accessMode: "ro",
        features: {
          plan2d: !0,
          view3d: !0,
          render: !1,
          tour: !0,
          drafting: !1,
          library: !1,
          ai: !1,
          projectIo: !1
        },
        viewMode: "3d"
      };
    case "interior-configurator":
      return {
        accessMode: "rw",
        features: {
          plan2d: !0,
          view3d: !0,
          render: !1,
          tour: !0,
          drafting: !1,
          library: !0,
          ai: !1,
          projectIo: !1
        },
        viewMode: "3d"
      };
    case "full":
    default:
      return {
        accessMode: "rw",
        features: { ...te },
        viewMode: "2d"
      };
  }
}
function ee(n) {
  if ((n == null ? void 0 : n.accessMode) === "ro" || (n == null ? void 0 : n.accessMode) === "rw")
    return n.accessMode;
  if (typeof (n == null ? void 0 : n.readOnly) == "boolean")
    return n.readOnly ? "ro" : "rw";
}
function ie(n) {
  if ((n == null ? void 0 : n.onboarding) === "auto" || (n == null ? void 0 : n.onboarding) === "force" || (n == null ? void 0 : n.onboarding) === "skip")
    return n.onboarding;
  if (typeof (n == null ? void 0 : n.suppressOnboarding) == "boolean")
    return n.suppressOnboarding ? "skip" : "auto";
}
function Re(n, e) {
  if (n === void 0) return;
  if (n === null) return "all";
  if (typeof n == "string") {
    const a = n.trim();
    return a.length > 0 ? a : "all";
  }
  if (Array.isArray(n))
    return n.length > 0 ? n.join(",") : "plan2d";
  const t = {
    ...e ? we(e).features : te,
    ...n
  }, s = Ie.filter((a) => t[a] !== !1);
  return s.length > 0 ? s.join(",") : "plan2d";
}
function fe(n) {
  const e = {};
  n.preset !== void 0 && (e.preset = n.preset);
  const i = ee(n);
  i !== void 0 && (e.accessMode = i);
  const t = ie(n);
  if (t !== void 0 && (e.onboarding = t), n.country !== void 0 && (e.country = n.country), n.features !== void 0 && (e.features = n.features), n.hideViewModeSwitcher !== void 0 && (e.hideViewModeSwitcher = !!n.hideViewModeSwitcher), n.walk !== void 0 || n.walkMode !== void 0) {
    const s = !!(n.walk ?? n.walkMode);
    e.walk = s, e.walkMode = s;
  }
  return e;
}
function Be(n) {
  const e = !!(n != null && n.tourUrl || n != null && n.tourManifest), i = n != null && n.preset ? we(n.preset).features : te;
  let t = i.plan2d !== !1, s = i.view3d !== !1, a = i.render !== !1, c = i.tour !== !1 || e;
  const r = n == null ? void 0 : n.features;
  if (typeof r == "string" && r.trim()) {
    const d = new Set(
      r.split(",").map((v) => v.trim().toLowerCase()).filter(Boolean)
    );
    d.has("all") || (t = d.has("plan2d") || d.has("2d"), s = d.has("view3d") || d.has("3d"), a = d.has("render"), c = e || d.has("tour") || d.has("360"));
  } else if (Array.isArray(r)) {
    const d = new Set(r.map((v) => String(v).toLowerCase()));
    t = d.has("plan2d") || d.has("2d"), s = d.has("view3d") || d.has("3d"), a = d.has("render"), c = e || d.has("tour") || d.has("360");
  } else r && typeof r == "object" && (r.plan2d === !1 && (t = !1), r.view3d === !1 && (s = !1), r.render === !1 && (a = !1), r.tour === !1 && !e && (c = !1), r.tour === !0 && (c = !0));
  const h = [];
  return t && h.push({ id: "2d", label: "2D" }), s && h.push({ id: "3d", label: "3D" }), a && h.push({ id: "render", label: "Render" }), c && h.push({ id: "tour", label: "360°" }), h.length === 0 && h.push({ id: "2d", label: "2D" }), h;
}
const jt = {
  background: "backgroundColor",
  chrome: "chromeColor",
  panel: "panelColor",
  island: "islandColor",
  card: "cardColor",
  control: "controlColor",
  border: "borderColor",
  text: "textColor",
  textMuted: "textDimColor",
  accent: "accentColor",
  accentText: "accentTextColor",
  canvas: "modelBackground",
  paper: "paperBackground",
  selection: "selectionColor",
  gridMinor: "gridMinorColor",
  gridMajor: "gridMajorColor",
  crosshair: "crosshairColor",
  grip: "gripColor",
  snap: "snapColor"
}, Yt = Object.keys(
  jt
), Le = {
  toolsets: "showToolsets",
  palettes: "showPalettes",
  toolbar: "showToolbar",
  fileTabs: "showFileTabs",
  statusBar: "showStatusBar",
  commandLine: "showCommandLine",
  viewCube: "showViewcube",
  menuBar: "inWindowMenu"
};
function Jt(n, e) {
  if (!n && !e) return;
  const i = (e == null ? void 0 : e.theme) ?? (n == null ? void 0 : n.theme), s = (n == null ? void 0 : n.colors) !== void 0 || (e == null ? void 0 : e.colors) !== void 0 ? {
    ...(n == null ? void 0 : n.colors) ?? {},
    ...(e == null ? void 0 : e.colors) ?? {}
  } : void 0;
  return {
    ...i !== void 0 ? { theme: i } : {},
    ...s !== void 0 ? { colors: s } : {}
  };
}
function Xt(n, e) {
  const i = {}, t = {};
  if (!n) {
    for (const a of Yt)
      a in e && (i[jt[a]] = null);
    return { payload: i, nextAppliedColors: t };
  }
  n.theme && (i.theme = n.theme);
  const s = n.colors;
  if (s !== void 0) {
    const a = Object.keys(s).length === 0;
    for (const c of Yt) {
      const r = jt[c], h = s[c];
      if (typeof h == "string" && h.trim().length > 0) {
        const d = h.trim();
        i[r] = d, t[c] = d;
      } else (h === null || c in e || a) && (i[r] = null);
    }
  } else
    for (const a of Yt)
      a in e && (i[jt[a]] = null);
  return { payload: i, nextAppliedColors: t };
}
function qt(n) {
  const e = {};
  for (const [i, t] of Object.entries(Le)) {
    const s = n[i];
    typeof s == "boolean" && (e[t] = s);
  }
  return e;
}
const si = "SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account", Pe = "[SpatioCAD] Running in keyless Demo Version mode (bottom-right & export/print watermark active). Get a license key to remove watermarks: https://spatiocad.com/account";
function ye(n, e) {
  const i = n ?? (e == null ? void 0 : e.apiKey);
  if (typeof i != "string") return;
  const t = i.trim();
  return t.length > 0 ? t : void 0;
}
const Ue = "https://spatiocad.com/embed/", ai = "https://spatiocad.github.io/react-bim-editor/spatiocad/";
function Fe(n) {
  var I, L, M, O, R, _;
  const { src: e, apiKey: i, options: t, appearance: s } = n, a = e ?? (t == null ? void 0 : t.baseUrl) ?? Ue;
  let c = a;
  if (!e) {
    const [C, P] = a.split("?"), F = C.endsWith(".html") ? C : C.endsWith("/") ? `${C}index.html` : `${C}/index.html`;
    c = P ? `${F}?${P}` : F;
  }
  const r = typeof window < "u" && ((I = window.location) != null && I.href) ? window.location.href : "http://localhost/", h = new URL(c, r), d = h.searchParams;
  d.set("host", "parent"), d.set("embed", "1"), d.set("persist", t != null && t.persist ? "1" : "0"), d.set("onboarding", ie(t) ?? "skip"), typeof window < "u" && ((L = window.location) != null && L.origin) && window.location.origin !== "null" && d.set("parentOrigin", window.location.origin);
  const v = ye(i, t);
  (t == null ? void 0 : t.includeApiKeyInUrl) === !0 && v ? d.set("apiKey", v) : (d.delete("apiKey"), d.delete("apikey")), t != null && t.webgl && d.set("webgl", "1"), t != null && t.locale && d.set("lang", t.locale), t != null && t.assetsBaseUrl && d.set("assets", t.assetsBaseUrl), t != null && t.preset && d.set("preset", t.preset);
  const x = ee(t);
  x && d.set("accessMode", x), t != null && t.country && t.country.trim().length > 0 && d.set("country", t.country.trim());
  const b = Re(t == null ? void 0 : t.features, t == null ? void 0 : t.preset);
  b && d.set("features", b);
  const f = Jt(t == null ? void 0 : t.appearance, s);
  f != null && f.theme && d.set("theme", f.theme), (M = f == null ? void 0 : f.colors) != null && M.canvas && d.set("modelBackground", f.colors.canvas), (O = f == null ? void 0 : f.colors) != null && O.accent && d.set("accentColor", f.colors.accent), (R = f == null ? void 0 : f.colors) != null && R.panel && d.set("panelColor", f.colors.panel), (_ = f == null ? void 0 : f.colors) != null && _.background && d.set("backgroundColor", f.colors.background), t != null && t.viewMode && d.set("viewMode", t.viewMode), !!(t != null && t.walk || t != null && t.walkMode || (t == null ? void 0 : t.viewMode) === "tour" && !(t != null && t.tourUrl) && !(t != null && t.tourManifest)) && d.set("walk", "1"), t != null && t.hideViewModeSwitcher && d.set("hideViewModeSwitcher", "1"), t != null && t.workspaceProfile && d.set("profile", t.workspaceProfile), t != null && t.projectUrl ? (d.set("file", xe(t.projectUrl)), d.delete("new"), d.delete("sample")) : t != null && t.sample ? (d.set("sample", "1"), d.delete("new")) : (d.set("new", "1"), d.delete("sample"));
  const S = h.origin && h.origin !== "null" ? h.origin : "*";
  return typeof window < "u" && h.origin === window.location.origin && !a.startsWith("http://") && !a.startsWith("https://") ? {
    iframeUrl: `${h.pathname}${h.search}${h.hash}`,
    targetOrigin: S
  } : {
    iframeUrl: h.toString(),
    targetOrigin: S
  };
}
function Zt(n) {
  const e = n.includes(",") ? n.split(",").pop() ?? "" : n, i = atob(e), t = new Uint8Array(i.length);
  for (let s = 0; s < i.length; s++)
    t[s] = i.charCodeAt(s);
  return t;
}
function ue(n) {
  return n instanceof Uint8Array ? n : n instanceof ArrayBuffer ? new Uint8Array(n) : ArrayBuffer.isView(n) ? new Uint8Array(n.buffer, n.byteOffset, n.byteLength) : typeof n == "string" ? Zt(n) : new Uint8Array(0);
}
function xe(n) {
  var e;
  if (typeof window > "u" || !((e = window.location) != null && e.href))
    return n;
  try {
    return new URL(n, window.location.href).toString();
  } catch {
    return n;
  }
}
function ze(n, e = "Drawing.dxf") {
  var i;
  try {
    const t = typeof window < "u" ? window.location.href : "http://localhost/", a = new URL(n, t).pathname.split("/").filter(Boolean).pop();
    return a ? decodeURIComponent(a) : e;
  } catch {
    const t = (i = n.split("/").pop()) == null ? void 0 : i.split("?")[0];
    return t ? decodeURIComponent(t) : e;
  }
}
class He {
  constructor() {
    Ot(this, "seq", 0);
    Ot(this, "pending", /* @__PURE__ */ new Map());
  }
  nextId() {
    return this.seq += 1, `sc_${Date.now().toString(36)}_${this.seq}`;
  }
  enqueue(e, i, t) {
    return new Promise((s, a) => {
      const c = setTimeout(() => {
        this.pending.delete(e), a(new Error(`SpatioCAD request timed out (${t}, id=${e})`));
      }, i);
      this.pending.set(e, { resolve: s, reject: a, timer: c });
    });
  }
  settle(e, i, t, s) {
    const a = this.pending.get(e);
    if (!a) return !1;
    if (clearTimeout(a.timer), this.pending.delete(e), i)
      a.resolve(t);
    else {
      const c = typeof s == "string" ? s : s instanceof Error ? s.message : JSON.stringify(s ?? "Unknown SpatioCAD error");
      a.reject(new Error(c));
    }
    return !0;
  }
  rejectAll(e) {
    for (const [i, t] of this.pending.entries())
      clearTimeout(t.timer), t.reject(new Error(e)), this.pending.delete(i);
  }
}
const _t = Math.PI / 180, je = Math.PI * 2;
function mt(n) {
  const e = Number(n);
  return Number.isFinite(e) ? (e % 360 + 360) % 360 : 0;
}
function me(n) {
  const e = Number(n);
  return Number.isFinite(e) ? Math.max(-65, Math.min(65, e)) : 0;
}
function pe(n) {
  const e = Number(n);
  return Number.isFinite(e) ? Math.max(42, Math.min(96, e)) : 75;
}
function Gt(n, e) {
  let i = mt(n - e);
  return i > 180 && (i -= 360), i;
}
function We(n) {
  const e = mt(90 - n), i = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"], t = Math.round(e / 45) % 8;
  return `${Math.round(e) % 360}° ${i[t]}`;
}
function Ee(n, e) {
  const i = n * _t, t = e * _t, s = Math.cos(t);
  return [s * Math.cos(i), s * Math.sin(i), Math.sin(t)];
}
function Qt(n, e) {
  const i = Ee(n, e), t = n * _t, s = Math.sin(t), a = -Math.cos(t), c = 0, r = a * i[2] - c * i[1], h = c * i[0] - s * i[2], d = s * i[1] - a * i[0];
  return {
    forward: i,
    right: [s, a, c],
    up: [r, h, d]
  };
}
function $e(n, e, i, t, s, a, c) {
  if (a <= 0 || c <= 0) return null;
  const r = Ee(n, e), { forward: h, right: d, up: v } = Qt(i, t), x = r[0] * h[0] + r[1] * h[1] + r[2] * h[2];
  if (x <= 0.14) return null;
  const b = r[0] * d[0] + r[1] * d[1] + r[2] * d[2], f = r[0] * v[0] + r[1] * v[1] + r[2] * v[2], E = Math.tan(s * _t * 0.5), S = c * 0.5 / E, I = a * 0.5 + b / x * S, L = c * 0.5 - f / x * S;
  return I < -48 || I > a + 48 || L < -48 || L > c + 48 ? null : { x: I, y: L };
}
function ge(n, e) {
  const i = /* @__PURE__ */ new Map();
  if (!n || !Array.isArray(n.nodes) || !e)
    return i;
  const t = /* @__PURE__ */ new Map();
  for (const c of n.nodes)
    c && c.id && t.set(c.id, []);
  for (const c of n.links || [])
    !c || !c.fromNodeId || !c.toNodeId || (t.has(c.fromNodeId) && t.get(c.fromNodeId).push(c.toNodeId), t.has(c.toNodeId) && t.get(c.toNodeId).push(c.fromNodeId));
  if (!t.has(e)) return i;
  const s = [e];
  i.set(e, 0);
  let a = 0;
  for (; a < s.length; ) {
    const c = s[a++], r = i.get(c);
    for (const h of t.get(c) || [])
      i.has(h) || (i.set(h, r + 1), s.push(h));
  }
  return i;
}
const Oe = `#version 300 es
precision highp float;
out vec2 vNdc;
void main() {
  vec2 pos = vec2((gl_VertexID == 1 || gl_VertexID == 3) ? 1.0 : -1.0,
                  (gl_VertexID >= 2) ? 1.0 : -1.0);
  vNdc = pos;
  gl_Position = vec4(pos, 0.0, 1.0);
}`, Ve = `#version 300 es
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
function ve(n, e, i) {
  const t = n.createShader(e);
  return t ? (n.shaderSource(t, i), n.compileShader(t), n.getShaderParameter(t, n.COMPILE_STATUS) ? t : (n.deleteShader(t), null)) : null;
}
function Ke(n) {
  const e = ve(n, n.VERTEX_SHADER, Oe), i = ve(n, n.FRAGMENT_SHADER, Ve);
  if (!e || !i) return null;
  const t = n.createProgram();
  return t ? (n.attachShader(t, e), n.attachShader(t, i), n.linkProgram(t), n.deleteShader(e), n.deleteShader(i), n.getProgramParameter(t, n.LINK_STATUS) ? t : (n.deleteProgram(t), null)) : null;
}
function Ye(n) {
  if (!n) return null;
  if (n.data && n.width && n.height)
    return n;
  if (typeof document > "u") return null;
  const e = n.naturalWidth || n.videoWidth || n.width || 0, i = n.naturalHeight || n.videoHeight || n.height || 0;
  if (e <= 0 || i <= 0) return null;
  const t = Math.min(1024, e), s = Math.min(512, i), a = document.createElement("canvas");
  a.width = t, a.height = s;
  const c = a.getContext("2d", { willReadFrequently: !0 });
  return c ? (c.drawImage(n, 0, 0, t, s), c.getImageData(0, 0, t, s)) : null;
}
class Xe {
  constructor(e, i = {}) {
    this.canvas = e, this.mode = "none", this.gl = null, this.ctx2d = null, this.program = null, this.vao = null, this.uniforms = null, this.textures = /* @__PURE__ */ new Map(), this.imageData2d = /* @__PURE__ */ new Map(), this.outBuf2d = null, this.cssWidth = 960, this.cssHeight = 540;
    let t = null;
    if (!i.forceCanvas2D)
      try {
        t = e.getContext("webgl2", {
          antialias: !0,
          alpha: !1,
          depth: !1,
          stencil: !1,
          powerPreference: "high-performance"
        });
      } catch {
        t = null;
      }
    if (t) {
      const s = Ke(t);
      s && (this.gl = t, this.program = s, this.vao = t.createVertexArray(), this.mode = "webgl2", this.uniforms = {
        uForward: t.getUniformLocation(s, "uForward"),
        uRight: t.getUniformLocation(s, "uRight"),
        uUp: t.getUniformLocation(s, "uUp"),
        uAspect: t.getUniformLocation(s, "uAspect"),
        uTanHalfFov: t.getUniformLocation(s, "uTanHalfFov"),
        uTexFrom: t.getUniformLocation(s, "uTexFrom"),
        uTexTo: t.getUniformLocation(s, "uTexTo"),
        uMix: t.getUniformLocation(s, "uMix"),
        uHasFrom: t.getUniformLocation(s, "uHasFrom"),
        uHasTo: t.getUniformLocation(s, "uHasTo")
      });
    }
    if (this.mode === "none") {
      try {
        this.ctx2d = e.getContext("2d", { alpha: !1 });
      } catch {
        this.ctx2d = null;
      }
      this.ctx2d && (this.mode = "canvas2d");
    }
  }
  resize(e, i, t = 1) {
    const s = Math.max(1, Math.round(e)), a = Math.max(1, Math.round(i));
    if (this.cssWidth = s, this.cssHeight = a, this.mode === "webgl2") {
      const c = Math.min(2, Math.max(1, t || 1)), r = Math.max(1, Math.round(s * c)), h = Math.max(1, Math.round(a * c));
      (this.canvas.width !== r || this.canvas.height !== h) && (this.canvas.width = r, this.canvas.height = h), this.gl.viewport(0, 0, r, h);
    } else if (this.mode === "canvas2d") {
      const r = s > 640 ? 640 / s : 1, h = Math.max(160, Math.round(s * r)), d = Math.max(90, Math.round(a * r));
      (this.canvas.width !== h || this.canvas.height !== d) && (this.canvas.width = h, this.canvas.height = d);
    }
  }
  uploadTexture(e, i) {
    if (!(!e || !i)) {
      if (this.mode === "webgl2" && this.gl) {
        const t = this.gl;
        let s = this.textures.get(e);
        if (!s) {
          if (s = t.createTexture(), !s) return;
          this.textures.set(e, s);
        }
        t.bindTexture(t.TEXTURE_2D, s), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !1), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.REPEAT), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, i), t.bindTexture(t.TEXTURE_2D, null);
      } else if (this.mode === "canvas2d") {
        const t = Ye(i);
        t && this.imageData2d.set(e, t);
      }
    }
  }
  hasTexture(e) {
    return e ? this.mode === "webgl2" ? this.textures.has(e) : this.imageData2d.has(e) : !1;
  }
  disposeTexture(e) {
    if (!e) return;
    const i = this.textures.get(e);
    i && this.gl && this.gl.deleteTexture(i), this.textures.delete(e), this.imageData2d.delete(e);
  }
  render({ yawDeg: e, pitchDeg: i, fovDeg: t, fromKey: s, toKey: a, mix: c = 1 }) {
    this.mode === "webgl2" ? this._renderWebGL2(e, i, t, s, a, c) : this.mode === "canvas2d" && this._renderCanvas2D(e, i, t, s, a, c);
  }
  _renderWebGL2(e, i, t, s, a, c) {
    const r = this.gl;
    if (!r || !this.program) return;
    const { forward: h, right: d, up: v } = Qt(e, i), x = Math.max(1, this.canvas.width), b = Math.max(1, this.canvas.height), f = x / b, E = Math.tan(t * _t * 0.5), S = s ? this.textures.get(s) : null, I = a ? this.textures.get(a) : null;
    r.useProgram(this.program), r.bindVertexArray(this.vao), r.uniform3fv(this.uniforms.uForward, h), r.uniform3fv(this.uniforms.uRight, d), r.uniform3fv(this.uniforms.uUp, v), r.uniform1f(this.uniforms.uAspect, f), r.uniform1f(this.uniforms.uTanHalfFov, E), r.uniform1f(this.uniforms.uMix, c), r.uniform1i(this.uniforms.uHasFrom, S ? 1 : 0), r.uniform1i(this.uniforms.uHasTo, I ? 1 : 0), r.activeTexture(r.TEXTURE0), r.bindTexture(r.TEXTURE_2D, S), r.uniform1i(this.uniforms.uTexFrom, 0), r.activeTexture(r.TEXTURE1), r.bindTexture(r.TEXTURE_2D, I), r.uniform1i(this.uniforms.uTexTo, 1), r.drawArrays(r.TRIANGLE_STRIP, 0, 4), r.bindVertexArray(null);
  }
  _renderCanvas2D(e, i, t, s, a, c) {
    const r = this.ctx2d;
    if (!r) return;
    const h = this.canvas.width, d = this.canvas.height, v = s ? this.imageData2d.get(s) : null, x = a ? this.imageData2d.get(a) : null;
    if (!v && !x) {
      const Q = r.createLinearGradient(0, 0, 0, d);
      Q.addColorStop(0, "#1e2430"), Q.addColorStop(0.5, "#3b4250"), Q.addColorStop(1, "#252830"), r.fillStyle = Q, r.fillRect(0, 0, h, d);
      return;
    }
    (!this.outBuf2d || this.outBuf2d.width !== h || this.outBuf2d.height !== d) && (this.outBuf2d = r.createImageData(h, d));
    const b = this.outBuf2d.data, { forward: f, right: E, up: S } = Qt(e, i), I = f[0], L = f[1], M = f[2], O = E[0], R = E[1], _ = E[2], C = S[0], P = S[1], F = S[2], et = h / d, ct = Math.tan(t * _t * 0.5), pt = 1 / je, vt = 1 / Math.PI, dt = 2 / h, j = 2 / d, p = Math.max(0, Math.min(1, c)), y = !!(v && x && p > 0.01 && p < 0.99), $ = p >= 0.5 ? x || v : v || x, z = $.data, N = $.width, A = $.height, H = y ? v.data : null, W = y ? v.width : 0, V = y ? v.height : 0, it = y ? x.data : null, q = y ? x.width : 0, st = y ? x.height : 0;
    for (let Q = 0; Q < d; Q++) {
      const at = (1 - Q * j) * ct, lt = I + at * C, Nt = L + at * P, K = M + at * F, Pt = Q * h * 4;
      for (let rt = 0; rt < h; rt++) {
        const k = (rt * dt - 1) * et * ct, At = lt + k * O, It = Nt + k * R, Rt = K + k * _, ht = 1 / Math.hypot(At, It, Rt), Mt = At * ht, kt = It * ht, St = Rt * ht;
        let T = Math.atan2(kt, Mt) * pt;
        T = T - Math.floor(T);
        const Y = Math.atan2(Math.hypot(Mt, kt), St) * vt, nt = Pt + rt * 4;
        if (y) {
          const bt = Math.min(W - 1, Math.floor(T * W)), B = (Math.max(0, Math.min(V - 1, Math.floor(Y * V))) * W + bt) * 4, $t = Math.min(q - 1, Math.floor(T * q)), Bt = (Math.max(0, Math.min(st - 1, Math.floor(Y * st))) * q + $t) * 4, wt = 1 - p;
          b[nt] = H[B] * wt + it[Bt] * p | 0, b[nt + 1] = H[B + 1] * wt + it[Bt + 1] * p | 0, b[nt + 2] = H[B + 2] * wt + it[Bt + 2] * p | 0, b[nt + 3] = 255;
        } else {
          const bt = Math.min(N - 1, Math.floor(T * N)), B = (Math.max(0, Math.min(A - 1, Math.floor(Y * A))) * N + bt) * 4;
          b[nt] = z[B], b[nt + 1] = z[B + 1], b[nt + 2] = z[B + 2], b[nt + 3] = 255;
        }
      }
    }
    r.putImageData(this.outBuf2d, 0, 0);
  }
  destroy() {
    for (const e of Array.from(this.textures.keys()))
      this.disposeTexture(e);
    this.imageData2d.clear(), this.gl && (this.vao && this.gl.deleteVertexArray(this.vao), this.program && this.gl.deleteProgram(this.program)), this.gl = null, this.ctx2d = null, this.program = null, this.vao = null, this.outBuf2d = null;
  }
}
const qe = `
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
function Dt(n, e) {
  var t;
  if (!n || typeof n != "string") return "";
  if (/^(data:|blob:|https?:)/i.test(n)) return n;
  const i = e || (typeof window < "u" && ((t = window.location) != null && t.href) ? window.location.href : "https://spatiocad.com/");
  try {
    return new URL(n, i).toString();
  } catch {
    return n;
  }
}
function Ge(n) {
  return new Promise((e, i) => {
    if (typeof Image > "u") {
      i(new Error("Image constructor unavailable"));
      return;
    }
    const t = new Image();
    !n.startsWith("data:") && !n.startsWith("blob:") && (t.crossOrigin = "anonymous"), t.onload = () => e(t), t.onerror = () => i(new Error(`Failed to load panorama: ${n}`)), t.src = n;
  });
}
function be(n, e, i) {
  const t = n == null ? void 0 : n.panoramas;
  if (!t || typeof t != "object") return null;
  const s = t[e] || t.default || Object.values(t)[0];
  if (!s || typeof s != "object") return null;
  const a = s[i] || s.day || Object.values(s)[0];
  return !a || typeof a != "object" ? null : {
    previewUrl: a.previewUrl || a.fullUrl || "",
    fullUrl: a.fullUrl || a.previewUrl || ""
  };
}
function Je(n) {
  var d, v, x;
  const e = (d = n == null ? void 0 : n.minimap) == null ? void 0 : d.worldBoundsMm;
  if (Array.isArray(e) && e.length === 4 && e.every((b) => typeof b == "number" && Number.isFinite(b)) && e[2] > e[0] && e[3] > e[1])
    return e;
  const i = (n == null ? void 0 : n.nodes) || [];
  if (i.length === 0) return [0, 0, 6e3, 4e3];
  let t = 1 / 0, s = 1 / 0, a = -1 / 0, c = -1 / 0;
  for (const b of i) {
    const f = Number((v = b == null ? void 0 : b.posMm) == null ? void 0 : v[0]) || 0, E = Number((x = b == null ? void 0 : b.posMm) == null ? void 0 : x[1]) || 0;
    f < t && (t = f), E < s && (s = E), f > a && (a = f), E > c && (c = E);
  }
  const r = Math.max(1800, (a - t) * 0.28), h = Math.max(1800, (c - s) * 0.28);
  return [t - r, s - h, a + r, c + h];
}
function Ze() {
  try {
    return !!(typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch {
    return !1;
  }
}
class Me {
  constructor(e, i = {}) {
    if (typeof document > "u")
      throw new Error("TourPlayer requires a browser DOM environment.");
    const t = typeof e == "string" ? document.querySelector(e) : e;
    if (!t)
      throw new Error(`TourPlayer: target container not found (${String(e)})`);
    this.container = t, this.options = { ...i }, this.baseHref = i.tourUrl ? Dt(i.tourUrl) : void 0, this.loadImageFn = i.loadImage || Ge, this.fetchFn = i.fetch || (typeof globalThis.fetch == "function" ? globalThis.fetch.bind(globalThis) : null), this.manifest = null, this.currentNodeId = "", this.prevNodeId = "", this.variantId = i.variantId || "default", this.mood = i.mood || "day", this.yawDeg = 0, this.pitchDeg = -3, this.fovDeg = pe(i.fovDeg ?? 74), this.baseFovDeg = this.fovDeg, this.showMinimap = i.showMinimap !== !1, this.demoWatermark = i.demoWatermark !== !1, this.theme = i.theme === "light" ? "light" : "dark", this.destroyed = !1, this.transitioning = !1, this.transitionMix = 1, this.transitionRaf = 0, this.dragActive = !1, this.lastPointer = null, this.resizeObserver = null, this.loadedTier = /* @__PURE__ */ new Map(), this.inflightLoads = /* @__PURE__ */ new Map(), this.nodeButtons = /* @__PURE__ */ new Map(), this.cachedMinimapKey = "", this._buildDom(), this._bindEvents(), i.manifest ? this.setManifest(i.manifest, {
      startNodeId: i.startNodeId
    }) : i.tourUrl ? this.loadManifestUrl(i.tourUrl, {
      startNodeId: i.startNodeId
    }) : this._showEmptyState("No virtual tour manifest was provided.");
  }
  _buildDom() {
    this.container.innerHTML = "";
    const e = document.createElement("style");
    e.textContent = qe, this.rootEl = document.createElement("div"), this.rootEl.className = "sc-tp-root", this.rootEl.setAttribute("data-theme", this.theme), this.stageEl = document.createElement("div"), this.stageEl.className = "sc-tp-stage", this.stageEl.setAttribute("tabindex", "0"), this.stageEl.setAttribute("role", "region"), this.stageEl.setAttribute(
      "aria-label",
      "360-degree virtual tour viewport. Drag or use Left and Right arrows to look around, Up or W to walk through the nearest door."
    ), this.canvasEl = document.createElement("canvas"), this.canvasEl.className = "sc-tp-canvas", this.canvasEl.width = 960, this.canvasEl.height = 540, this.canvasEl.setAttribute("aria-label", "Interactive 360-degree panorama"), this.hotspotsEl = document.createElement("div"), this.hotspotsEl.className = "sc-tp-hotspots", this.topbarEl = document.createElement("div"), this.topbarEl.className = "sc-tp-topbar", this.roomChipEl = document.createElement("div"), this.roomChipEl.className = "sc-tp-chip", this.roomTitleEl = document.createElement("strong"), this.roomTitleEl.className = "sc-tp-chip-title", this.roomMetaEl = document.createElement("span"), this.roomMetaEl.className = "sc-tp-chip-meta", this.roomChipEl.appendChild(this.roomTitleEl), this.roomChipEl.appendChild(this.roomMetaEl), this.topRightEl = document.createElement("div"), this.topRightEl.className = "sc-tp-top-right", this.topActionsEl = document.createElement("div"), this.topActionsEl.className = "sc-tp-top-actions", this.compassEl = document.createElement("div"), this.compassEl.className = "sc-tp-compass", this.compassEl.textContent = "0° N", this.fullscreenBtn = document.createElement("button"), this.fullscreenBtn.type = "button", this.fullscreenBtn.className = "sc-tp-icon-btn", this.fullscreenBtn.setAttribute("aria-label", "Toggle fullscreen view"), this.fullscreenBtn.textContent = "Fullscreen", this.topActionsEl.appendChild(this.compassEl), this.topActionsEl.appendChild(this.fullscreenBtn), this.demoBadgeEl = document.createElement("div"), this.demoBadgeEl.className = `sc-tp-demo${this.demoWatermark ? "" : " is-hidden"}`, this.demoBadgeEl.textContent = "Demo Version · SpatioCAD", this.topRightEl.appendChild(this.topActionsEl), this.topRightEl.appendChild(this.demoBadgeEl), this.topbarEl.appendChild(this.roomChipEl), this.topbarEl.appendChild(this.topRightEl), this.controlsEl = document.createElement("div"), this.controlsEl.className = "sc-tp-controls", this.controlsEl.setAttribute("role", "group"), this.controlsEl.setAttribute("aria-label", "Walkthrough controls"), this.turnLeftBtn = document.createElement("button"), this.turnLeftBtn.type = "button", this.turnLeftBtn.className = "sc-tp-nav-btn", this.turnLeftBtn.setAttribute("aria-label", "Turn camera left"), this.turnLeftBtn.textContent = "←", this.stepBtn = document.createElement("button"), this.stepBtn.type = "button", this.stepBtn.className = "sc-tp-nav-btn sc-tp-step-btn", this.stepBtn.setAttribute("aria-label", "Walk through nearest forward door"), this.stepBtn.textContent = "Step ↑", this.turnRightBtn = document.createElement("button"), this.turnRightBtn.type = "button", this.turnRightBtn.className = "sc-tp-nav-btn", this.turnRightBtn.setAttribute("aria-label", "Turn camera right"), this.turnRightBtn.textContent = "→", this.controlsEl.appendChild(this.turnLeftBtn), this.controlsEl.appendChild(this.stepBtn), this.controlsEl.appendChild(this.turnRightBtn), this.minimapEl = document.createElement("aside"), this.minimapEl.className = `sc-tp-minimap${this.showMinimap ? "" : " is-hidden"}`, this.minimapEl.setAttribute("aria-label", "2D floor plan minimap");
    const i = document.createElement("div");
    i.className = "sc-tp-minimap-head";
    const t = document.createElement("span");
    t.textContent = "Plan", this.minimapActiveEl = document.createElement("span"), i.appendChild(t), i.appendChild(this.minimapActiveEl), this.minimapSvgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg"), this.minimapSvgEl.setAttribute("class", "sc-tp-minimap-svg"), this.minimapSvgEl.setAttribute("viewBox", "0 0 220 154"), this.minimapSvgEl.setAttribute("role", "img"), this.minimapSvgEl.setAttribute("aria-label", "Interactive room map and camera direction"), this.minimapEl.appendChild(i), this.minimapEl.appendChild(this.minimapSvgEl), this.overlayEl = document.createElement("div"), this.overlayEl.className = "sc-tp-overlay", this.overlayEl.setAttribute("role", "status"), this.overlayBoxEl = document.createElement("div"), this.overlayBoxEl.className = "sc-tp-overlay-box", this.overlayEl.appendChild(this.overlayBoxEl), this.liveRegionEl = document.createElement("div"), this.liveRegionEl.className = "sc-tp-sr", this.liveRegionEl.setAttribute("aria-live", "polite"), this.stageEl.appendChild(this.canvasEl), this.stageEl.appendChild(this.hotspotsEl), this.stageEl.appendChild(this.topbarEl), this.stageEl.appendChild(this.controlsEl), this.stageEl.appendChild(this.minimapEl), this.stageEl.appendChild(this.overlayEl), this.stageEl.appendChild(this.liveRegionEl), this.rootEl.appendChild(e), this.rootEl.appendChild(this.stageEl), this.container.appendChild(this.rootEl), this.renderer = new Xe(this.canvasEl, {
      forceCanvas2D: this.options.forceCanvas2D
    }), this._syncViewportSize();
  }
  _bindEvents() {
    this._onPointerDown = (e) => {
      if (!(this.destroyed || this.transitioning) && !(e.target && typeof e.target.closest == "function" && (e.target.closest("button") || e.target.closest(".sc-tp-minimap"))) && (this.dragActive = !0, this.lastPointer = { x: e.clientX, y: e.clientY }, typeof this.stageEl.setPointerCapture == "function" && e.pointerId != null))
        try {
          this.stageEl.setPointerCapture(e.pointerId);
        } catch {
        }
    }, this._onPointerMove = (e) => {
      if (!this.dragActive || !this.lastPointer || this.destroyed) return;
      const i = e.clientX - this.lastPointer.x, t = e.clientY - this.lastPointer.y;
      this.lastPointer = { x: e.clientX, y: e.clientY }, this.yawDeg = mt(this.yawDeg + i * 0.28), this.pitchDeg = me(this.pitchDeg + t * 0.2), this._renderScene();
    }, this._onPointerUp = () => {
      this.dragActive = !1, this.lastPointer = null;
    }, this._onWheel = (e) => {
      this.destroyed || !this.manifest || (typeof e.preventDefault == "function" && e.preventDefault(), this.fovDeg = pe(this.fovDeg + Math.sign(e.deltaY || 0) * 4), this.baseFovDeg = this.fovDeg, this._renderScene());
    }, this._onKeyDown = (e) => {
      if (this.destroyed || !this.manifest) return;
      const i = e.key || "", t = i.toLowerCase();
      if (i === "ArrowLeft" || t === "a")
        typeof e.preventDefault == "function" && e.preventDefault(), this.lookBy(18, 0);
      else if (i === "ArrowRight" || t === "d")
        typeof e.preventDefault == "function" && e.preventDefault(), this.lookBy(-18, 0);
      else if (i === "ArrowUp" || t === "w")
        typeof e.preventDefault == "function" && e.preventDefault(), this.stepForward();
      else if (i === "ArrowDown" || t === "s")
        typeof e.preventDefault == "function" && e.preventDefault(), this.lookBy(180, 0);
      else if (i === "Home") {
        typeof e.preventDefault == "function" && e.preventDefault();
        const s = this.getCurrentNode();
        s && (this.yawDeg = mt(s.defaultYawDeg), this.pitchDeg = -3, this._renderScene());
      }
    }, this._onTurnLeft = () => this.lookBy(25, 0), this._onTurnRight = () => this.lookBy(-25, 0), this._onStepForward = () => this.stepForward(), this._onFullscreen = () => {
      var e, i, t, s, a;
      typeof document > "u" || (document.fullscreenElement === this.rootEl ? (t = (e = document.exitFullscreen) == null ? void 0 : (i = e.call(document)).catch) == null || t.call(i, () => {
      }) : typeof this.rootEl.requestFullscreen == "function" && ((a = (s = this.rootEl.requestFullscreen()).catch) == null || a.call(s, () => {
      })));
    }, this._onResize = () => {
      this._syncViewportSize(), this._renderScene();
    }, this.stageEl.addEventListener("pointerdown", this._onPointerDown), this.stageEl.addEventListener("pointermove", this._onPointerMove), this.stageEl.addEventListener("pointerup", this._onPointerUp), this.stageEl.addEventListener("pointercancel", this._onPointerUp), this.stageEl.addEventListener("wheel", this._onWheel, { passive: !1 }), this.stageEl.addEventListener("keydown", this._onKeyDown), this.turnLeftBtn.addEventListener("click", this._onTurnLeft), this.turnRightBtn.addEventListener("click", this._onTurnRight), this.stepBtn.addEventListener("click", this._onStepForward), this.fullscreenBtn.addEventListener("click", this._onFullscreen), typeof window < "u" && typeof window.addEventListener == "function" && window.addEventListener("resize", this._onResize), typeof ResizeObserver == "function" && (this.resizeObserver = new ResizeObserver(this._onResize), this.resizeObserver.observe(this.stageEl));
  }
  _syncViewportSize() {
    var s;
    let e = 960, i = 540;
    if (typeof this.stageEl.getBoundingClientRect == "function") {
      const a = this.stageEl.getBoundingClientRect();
      a && a.width > 0 && a.height > 0 && (e = a.width, i = a.height);
    }
    const t = typeof window < "u" && window.devicePixelRatio || 1;
    (s = this.renderer) == null || s.resize(e, i, t);
  }
  _textureKey(e, i = this.variantId, t = this.mood) {
    return `${e}|${i}|${t}`;
  }
  getNode(e) {
    var i;
    return (((i = this.manifest) == null ? void 0 : i.nodes) || []).find((t) => t.id === e) || null;
  }
  getCurrentNode() {
    return this.getNode(this.currentNodeId);
  }
  getOutgoingLinks(e = this.currentNodeId) {
    var i;
    return (((i = this.manifest) == null ? void 0 : i.links) || []).filter((t) => t.fromNodeId === e);
  }
  getState() {
    var e;
    return {
      nodeId: this.currentNodeId,
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg,
      fovDeg: this.fovDeg,
      variantId: this.variantId,
      mood: this.mood,
      rendererMode: ((e = this.renderer) == null ? void 0 : e.mode) || "none",
      loadedTextures: Array.from(this.loadedTier.entries()).map(([i, t]) => ({
        key: i,
        tier: t
      }))
    };
  }
  setShowMinimap(e) {
    var i;
    this.showMinimap = !!e, (i = this.minimapEl) == null || i.classList.toggle("is-hidden", !this.showMinimap);
  }
  setDemoWatermark(e) {
    var i;
    this.demoWatermark = !!e, (i = this.demoBadgeEl) == null || i.classList.toggle("is-hidden", !this.demoWatermark);
  }
  setTheme(e) {
    var i;
    this.theme = e === "light" ? "light" : "dark", (i = this.rootEl) == null || i.setAttribute("data-theme", this.theme), this._renderMinimap();
  }
  lookBy(e, i = 0) {
    this.yawDeg = mt(this.yawDeg + e), this.pitchDeg = me(this.pitchDeg + i), this._renderScene();
  }
  async loadManifestUrl(e, i = {}) {
    var t, s;
    if (!this.destroyed) {
      this.baseHref = Dt(e), this._showLoadingState("Loading virtual tour manifest...");
      try {
        if (!this.fetchFn)
          throw new Error("fetch API is unavailable in this environment.");
        const a = await this.fetchFn(this.baseHref);
        if (!a.ok)
          throw new Error(`Failed to fetch tour manifest (HTTP ${a.status})`);
        const c = await a.json();
        if (this.destroyed) return;
        this.setManifest(c, i);
      } catch (a) {
        const c = a instanceof Error ? a : new Error(String(a));
        this._showErrorState("Could not load virtual tour", c.message, () => {
          this.loadManifestUrl(e, i);
        }), (s = (t = this.options).onError) == null || s.call(t, c);
      }
    }
  }
  setManifest(e, i = {}) {
    var s, a, c, r, h, d, v;
    if (this.destroyed) return;
    if (!e || !Array.isArray(e.nodes) || e.nodes.length === 0) {
      this.manifest = e || null, this._showEmptyState("This project has no 360-degree viewpoints yet.");
      return;
    }
    this.manifest = e, this.variantId = i.variantId || this.options.variantId || e.defaultVariantId || ((a = (s = e.variants) == null ? void 0 : s[0]) == null ? void 0 : a.id) || "default";
    const t = i.startNodeId && ((c = this.getNode(i.startNodeId)) == null ? void 0 : c.id) || this.options.startNodeId && ((r = this.getNode(this.options.startNodeId)) == null ? void 0 : r.id) || e.defaultNodeId && ((h = this.getNode(e.defaultNodeId)) == null ? void 0 : h.id) || e.nodes[0].id;
    this._hideOverlay(), this.jumpToNode(t), (v = (d = this.options).onReady) == null || v.call(d, this);
  }
  jumpToNode(e, i) {
    var s, a, c;
    const t = this.getNode(e);
    !t || this.destroyed || (this.transitioning = !1, (s = this.stageEl) == null || s.setAttribute("data-transitioning", "false"), this.transitionRaf && typeof cancelAnimationFrame == "function" && (cancelAnimationFrame(this.transitionRaf), this.transitionRaf = 0), this.prevNodeId = this.currentNodeId, this.currentNodeId = t.id, this.yawDeg = mt(
      i !== void 0 ? i : t.defaultYawDeg
    ), this.pitchDeg = -3, this.fovDeg = this.baseFovDeg, this.transitionMix = 1, this._disposeFarTextures(t.id), this._loadNodeProgressive(t.id, !0), this._prefetchNeighbors(t.id), this._updateHud(t), this._renderScene(), this._announceNode(t), (c = (a = this.options).onNodeChange) == null || c.call(a, {
      nodeId: t.id,
      node: t,
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg
    }));
  }
  stepForward() {
    const e = this.getOutgoingLinks(this.currentNodeId);
    if (e.length === 0) return !1;
    let i = e[0], t = Math.abs(Gt(i.azimuthDeg, this.yawDeg));
    for (let s = 1; s < e.length; s++) {
      const a = Math.abs(Gt(e[s].azimuthDeg, this.yawDeg));
      a < t && (i = e[s], t = a);
    }
    return this.navigateToLink(i);
  }
  navigateToLink(e) {
    var S;
    if (!e || this.destroyed || this.transitioning) return !1;
    const i = this.getNode(e.toNodeId);
    if (!i) return !1;
    const t = mt(
      e.arrivalYawDeg !== void 0 ? e.arrivalYawDeg : i.defaultYawDeg
    );
    if (Ze())
      return this.jumpToNode(i.id, t), !0;
    this._loadNodeProgressive(i.id, !1);
    const s = this.currentNodeId, a = this.yawDeg, c = this.pitchDeg, r = mt(e.azimuthDeg), h = Gt(r, a), d = this.baseFovDeg, v = Math.max(44, d - 16), x = Math.max(120, Number(e.transitionMs) || 420);
    this.transitioning = !0, (S = this.stageEl) == null || S.setAttribute("data-transitioning", "true"), this.prevNodeId = s, this.transitionMix = 0;
    let b = !1;
    const f = typeof performance < "u" ? performance.now() : Date.now(), E = (I) => {
      var O, R, _;
      if (this.destroyed) return;
      const L = (I || Date.now()) - f, M = Math.min(1, L / x);
      if (M < 0.45) {
        const C = M / 0.45, P = C * C * (3 - 2 * C);
        this.yawDeg = mt(a + h * P * 0.65), this.pitchDeg = c * (1 - P) + -3 * P, this.fovDeg = d - (d - v) * P, this.transitionMix = P * 0.35, this._renderScene();
      } else {
        b || (b = !0, this.currentNodeId = i.id, this.yawDeg = t, this.pitchDeg = -3, this._updateHud(i), this._announceNode(i));
        const C = (M - 0.45) / 0.55, P = 1 - Math.pow(1 - C, 2);
        this.fovDeg = v + (d - v) * P, this.transitionMix = 0.35 + 0.65 * P, this._renderScene();
      }
      M < 1 ? this.transitionRaf = typeof requestAnimationFrame == "function" ? requestAnimationFrame(E) : setTimeout(() => E(Date.now()), 16) : (this.transitioning = !1, (O = this.stageEl) == null || O.setAttribute("data-transitioning", "false"), this.transitionRaf = 0, this.prevNodeId = "", this.fovDeg = d, this.yawDeg = t, this.pitchDeg = -3, this.transitionMix = 1, this._disposeFarTextures(i.id), this._prefetchNeighbors(i.id), this._renderScene(), (_ = (R = this.options).onNodeChange) == null || _.call(R, {
        nodeId: i.id,
        node: i,
        yawDeg: this.yawDeg,
        pitchDeg: this.pitchDeg
      }));
    };
    return typeof requestAnimationFrame == "function" ? this.transitionRaf = requestAnimationFrame(E) : E(f + x), !0;
  }
  _loadNodeProgressive(e, i) {
    const t = this.getNode(e);
    if (!t || this.destroyed) return;
    const s = be(t, this.variantId, this.mood);
    if (!s || !s.previewUrl && !s.fullUrl) return;
    const a = this._textureKey(e), c = this.loadedTier.get(a);
    if (c === "full") return;
    const r = Dt(s.previewUrl, this.baseHref), h = Dt(s.fullUrl, this.baseHref);
    !c && r ? this._fetchTextureTier(e, a, r, "preview", i).then(
      () => {
        h && h !== r && !this.destroyed && this._fetchTextureTier(e, a, h, "full", !1);
      }
    ) : h && c !== "full" && this._fetchTextureTier(e, a, h, "full", i);
  }
  _fetchTextureTier(e, i, t, s, a) {
    const c = `${i}|${s}`;
    if (this.inflightLoads.has(c))
      return this.inflightLoads.get(c);
    const r = this.loadImageFn(t).then((h) => {
      var b;
      if (this.destroyed) return;
      const v = ge(this.manifest, this.currentNodeId).get(e);
      this.currentNodeId && v !== void 0 && v > 2 || this.loadedTier.get(i) === "full" && s === "preview" || ((b = this.renderer) == null || b.uploadTexture(i, h), this.loadedTier.set(i, s), (e === this.currentNodeId || e === this.prevNodeId) && this._renderScene());
    }).catch(() => {
      a && e === this.currentNodeId && this._renderScene();
    }).finally(() => {
      this.inflightLoads.delete(c);
    });
    return this.inflightLoads.set(c, r), r;
  }
  _prefetchNeighbors(e) {
    const i = this.getOutgoingLinks(e);
    for (const t of i) {
      if (!t.toNodeId || t.toNodeId === e) continue;
      const s = this.getNode(t.toNodeId);
      if (!s) continue;
      const a = be(s, this.variantId, this.mood);
      if (!(a != null && a.previewUrl)) continue;
      const c = this._textureKey(s.id);
      if (this.loadedTier.has(c)) continue;
      const r = Dt(a.previewUrl, this.baseHref);
      r && this._fetchTextureTier(s.id, c, r, "preview", !1);
    }
  }
  _disposeFarTextures(e) {
    var t;
    if (!this.manifest || !e) return;
    const i = ge(this.manifest, e);
    for (const s of Array.from(this.loadedTier.keys())) {
      const a = s.split("|")[0], c = i.get(a);
      (c === void 0 || c > 2) && ((t = this.renderer) == null || t.disposeTexture(s), this.loadedTier.delete(s));
    }
  }
  _updateHud(e) {
    var s, a, c;
    this.roomTitleEl.textContent = e.label || e.id;
    const i = [];
    typeof e.areaM2 == "number" && Number.isFinite(e.areaM2) && i.push(`${e.areaM2.toFixed(1)} m²`);
    const t = (c = (((a = (s = this.manifest) == null ? void 0 : s.minimap) == null ? void 0 : a.levels) || []).find(
      (r) => r.id === e.levelId
    )) == null ? void 0 : c.label;
    t && i.push(t), this.roomMetaEl.textContent = i.join(" · "), this.minimapActiveEl.textContent = e.label || e.id;
  }
  _announceNode(e) {
    const t = this.getOutgoingLinks(e.id).map((s) => {
      var a;
      return ((a = this.getNode(s.toNodeId)) == null ? void 0 : a.label) || s.toNodeId;
    }).join(", ");
    this.liveRegionEl.textContent = t ? `Entered ${e.label || e.id}. Connected rooms: ${t}.` : `Entered ${e.label || e.id}.`;
  }
  _renderScene() {
    var a;
    if (this.destroyed || !this.manifest) return;
    const e = this.getCurrentNode();
    if (!e) return;
    const i = this._textureKey(e.id), t = this.transitioning && this.prevNodeId ? this._textureKey(this.prevNodeId) : i, s = this.transitioning ? this.transitionMix : 1;
    (a = this.renderer) == null || a.render({
      yawDeg: this.yawDeg,
      pitchDeg: this.pitchDeg,
      fovDeg: this.fovDeg,
      fromKey: t,
      toKey: i,
      mix: s
    }), this.compassEl.textContent = We(this.yawDeg), this._renderHotspots(e), this._renderMinimap();
  }
  _renderHotspots(e) {
    var v, x, b;
    if (!this.hotspotsEl || typeof document > "u") return;
    const i = document.activeElement, t = i && typeof this.hotspotsEl.contains == "function" && this.hotspotsEl.contains(i) && ((v = i.getAttribute) == null ? void 0 : v.call(i, "data-link-id")) || null;
    if (this.transitioning) {
      if (this.hotspotsEl.children.length > 0) {
        if (t && typeof this.stageEl.focus == "function")
          try {
            this.stageEl.focus({ preventScroll: !0 });
          } catch {
            this.stageEl.focus();
          }
        this.hotspotsEl.innerHTML = "";
      }
      return;
    }
    let s = 960, a = 540;
    if (typeof this.stageEl.getBoundingClientRect == "function") {
      const f = this.stageEl.getBoundingClientRect();
      f && f.width > 0 && f.height > 0 && (s = f.width, a = f.height);
    }
    const c = /* @__PURE__ */ new Map();
    for (const f of Array.from(this.hotspotsEl.children || [])) {
      const E = (x = f.getAttribute) == null ? void 0 : x.call(f, "data-link-id");
      E && c.set(E, f);
    }
    const r = /* @__PURE__ */ new Set(), h = this.getOutgoingLinks(e.id);
    for (const f of h) {
      const E = typeof f.pitchDeg == "number" ? f.pitchDeg : -15, S = $e(
        f.azimuthDeg,
        E,
        this.yawDeg,
        this.pitchDeg,
        this.fovDeg,
        s,
        a
      );
      if (!S) continue;
      r.add(f.id);
      const I = this.getNode(f.toNodeId), L = (I == null ? void 0 : I.label) || f.toNodeId;
      let M = c.get(f.id);
      if (!M) {
        M = document.createElement("button"), M.type = "button", M.className = "sc-tp-door", M.setAttribute("data-link-id", f.id);
        const R = document.createElement("span");
        R.className = "sc-tp-door-ring", R.setAttribute("aria-hidden", "true");
        const _ = document.createElement("span");
        _.className = "sc-tp-door-label", M.appendChild(R), M.appendChild(_), M.addEventListener("click", (C) => {
          if (C.stopPropagation(), typeof this.stageEl.focus == "function")
            try {
              this.stageEl.focus({ preventScroll: !0 });
            } catch {
              this.stageEl.focus();
            }
          const P = this.getOutgoingLinks(this.currentNodeId).find(
            (F) => F.id === f.id
          );
          this.navigateToLink(P || f);
        }), this.hotspotsEl.appendChild(M);
      }
      M.setAttribute("data-to-node", f.toNodeId), M.setAttribute("aria-label", `Go to ${L}`), M.style.left = `${S.x.toFixed(1)}px`, M.style.top = `${S.y.toFixed(1)}px`;
      const O = (b = M.children) == null ? void 0 : b[1];
      O && O.textContent !== L && (O.textContent = L);
    }
    let d = !1;
    for (const [f, E] of c.entries())
      r.has(f) || (f === t && (d = !0), typeof E.remove == "function" ? E.remove() : typeof this.hotspotsEl.removeChild == "function" && this.hotspotsEl.removeChild(E));
    if (d && typeof this.stageEl.focus == "function")
      try {
        this.stageEl.focus({ preventScroll: !0 });
      } catch {
        this.stageEl.focus();
      }
  }
  _renderMinimap() {
    var pt, vt, dt, j;
    if (!this.minimapSvgEl || !this.manifest || !this.showMinimap) return;
    const e = this.manifest.nodes || [];
    if (e.length === 0) return;
    const [i, t, s, a] = Je(this.manifest), c = 220, r = 154, h = 16, d = Math.max(1, s - i), v = Math.max(1, a - t), x = Math.min((c - h * 2) / d, (r - h * 2) / v), b = (c - d * x) * 0.5, f = (r - v * x) * 0.5, E = (p) => [
      b + ((Number(p == null ? void 0 : p[0]) || 0) - i) * x,
      f + (a - (Number(p == null ? void 0 : p[1]) || 0)) * x
    ], S = this.theme === "dark", I = S ? "#1d222e" : "#f1ece3", L = S ? "#9ca3af" : "#3a352f", M = S ? "#f59e0b" : "#9a4207", O = S ? "#f3f4f6" : "#1f1d1a", R = "http://www.w3.org/2000/svg";
    this.minimapSvgEl.innerHTML = "";
    const _ = document.createElementNS(R, "rect");
    _.setAttribute("x", "1"), _.setAttribute("y", "1"), _.setAttribute("width", String(c - 2)), _.setAttribute("height", String(r - 2)), _.setAttribute("rx", "4"), _.setAttribute("fill", I), _.setAttribute("stroke", L), _.setAttribute("stroke-width", "1"), this.minimapSvgEl.appendChild(_);
    const C = (vt = (pt = this.manifest) == null ? void 0 : pt.minimap) == null ? void 0 : vt.svgUrl;
    if (C && typeof C == "string" && C.trim()) {
      const p = Dt(C.trim(), this.baseHref);
      if (p && !((dt = this._failedMinimapUrls) != null && dt.has(p))) {
        const y = document.createElementNS(R, "image");
        y.setAttribute("data-testid", "minimap-svg-underlay"), y.setAttribute("href", p), y.setAttribute("x", "4"), y.setAttribute("y", "4"), y.setAttribute("width", String(c - 8)), y.setAttribute("height", String(r - 8)), y.setAttribute("preserveAspectRatio", "xMidYMid meet"), y.setAttribute("opacity", "0.82"), y.addEventListener("error", () => {
          this._failedMinimapUrls = this._failedMinimapUrls || /* @__PURE__ */ new Set(), this._failedMinimapUrls.add(p), typeof y.remove == "function" && y.remove();
        }), this.minimapSvgEl.appendChild(y);
      }
    }
    const P = /* @__PURE__ */ new Set();
    for (const p of this.manifest.links || []) {
      const y = [p.fromNodeId, p.toNodeId].sort().join(":");
      if (P.has(y)) continue;
      P.add(y);
      const $ = this.getNode(p.fromNodeId), z = this.getNode(p.toNodeId);
      if (!$ || !z) continue;
      const [N, A] = E($.posMm), [H, W] = E(z.posMm), V = document.createElementNS(R, "line");
      V.setAttribute("x1", N.toFixed(1)), V.setAttribute("y1", A.toFixed(1)), V.setAttribute("x2", H.toFixed(1)), V.setAttribute("y2", W.toFixed(1)), V.setAttribute("stroke", L), V.setAttribute("stroke-width", "1.4"), V.setAttribute("stroke-dasharray", "4 3"), this.minimapSvgEl.appendChild(V);
    }
    const F = this.getCurrentNode();
    if (F) {
      const [p, y] = E(F.posMm), $ = Math.min(44, Math.max(20, this.fovDeg * 0.42)), z = (this.yawDeg - $) * Math.PI / 180, N = (this.yawDeg + $) * Math.PI / 180, A = 30, H = p + Math.cos(z) * A, W = y - Math.sin(z) * A, V = p + Math.cos(N) * A, it = y - Math.sin(N) * A, q = document.createElementNS(R, "path");
      q.setAttribute("data-testid", "minimap-fov-cone"), q.setAttribute("data-yaw", String(Math.round(this.yawDeg))), q.setAttribute(
        "d",
        `M ${p.toFixed(1)} ${y.toFixed(1)} L ${H.toFixed(1)} ${W.toFixed(1)} A ${A} ${A} 0 0 0 ${V.toFixed(1)} ${it.toFixed(1)} Z`
      ), q.setAttribute("fill", M), q.setAttribute("opacity", "0.38"), this.minimapSvgEl.appendChild(q);
    }
    let et = 0;
    if (typeof this.minimapSvgEl.getBoundingClientRect == "function" && (et = this.minimapSvgEl.getBoundingClientRect().width || 0), et <= 0) {
      let p = 960;
      typeof ((j = this.stageEl) == null ? void 0 : j.getBoundingClientRect) == "function" && (p = this.stageEl.getBoundingClientRect().width || 960), et = p <= 639 ? 104 : 176;
    }
    const ct = Math.max(
      18,
      Math.ceil(22.5 * c / Math.max(80, et))
    );
    for (const p of e) {
      const y = p.id === this.currentNodeId, [$, z] = E(p.posMm), N = document.createElementNS(R, "g");
      N.setAttribute("role", "button"), N.setAttribute("tabindex", "0"), N.setAttribute("data-minimap-node", p.id), N.setAttribute("aria-label", `Jump to ${p.label || p.id}`), N.style.cursor = "pointer";
      const A = document.createElementNS(R, "circle");
      A.setAttribute("cx", $.toFixed(1)), A.setAttribute("cy", z.toFixed(1)), A.setAttribute("r", String(ct)), A.setAttribute("fill", "transparent");
      const H = document.createElementNS(R, "circle");
      H.setAttribute("cx", $.toFixed(1)), H.setAttribute("cy", z.toFixed(1)), H.setAttribute("r", y ? "5.5" : "4"), H.setAttribute("fill", y ? M : I), H.setAttribute("stroke", y ? O : M), H.setAttribute("stroke-width", "1.8"), N.appendChild(A), N.appendChild(H), N.addEventListener("click", (W) => {
        W.stopPropagation(), this.jumpToNode(p.id);
      }), N.addEventListener("keydown", (W) => {
        (W.key === "Enter" || W.key === " ") && (W.preventDefault(), this.jumpToNode(p.id));
      }), this.minimapSvgEl.appendChild(N);
    }
  }
  _showLoadingState(e) {
    this.overlayBoxEl.innerHTML = "";
    const i = document.createElement("h2");
    i.textContent = "Loading 360° Tour";
    const t = document.createElement("p");
    t.textContent = e, this.overlayBoxEl.appendChild(i), this.overlayBoxEl.appendChild(t), this.overlayEl.classList.add("is-visible");
  }
  _showEmptyState(e) {
    this.overlayBoxEl.innerHTML = "";
    const i = document.createElement("h2");
    i.textContent = "No Tour Viewpoints";
    const t = document.createElement("p");
    t.textContent = e, this.overlayBoxEl.appendChild(i), this.overlayBoxEl.appendChild(t), this.overlayEl.classList.add("is-visible");
  }
  _showErrorState(e, i, t) {
    this.overlayBoxEl.innerHTML = "";
    const s = document.createElement("h2");
    s.textContent = e;
    const a = document.createElement("p");
    a.textContent = i;
    const c = document.createElement("button");
    c.type = "button", c.className = "sc-tp-action-btn", c.textContent = "Retry", c.addEventListener("click", t), this.overlayBoxEl.appendChild(s), this.overlayBoxEl.appendChild(a), this.overlayBoxEl.appendChild(c), this.overlayEl.classList.add("is-visible");
  }
  _hideOverlay() {
    this.overlayEl.classList.remove("is-visible");
  }
  destroy() {
    var e, i, t, s, a, c, r, h, d, v, x, b;
    this.destroyed || (this.destroyed = !0, this.transitionRaf && typeof cancelAnimationFrame == "function" && cancelAnimationFrame(this.transitionRaf), (e = this.resizeObserver) == null || e.disconnect(), typeof window < "u" && typeof window.removeEventListener == "function" && window.removeEventListener("resize", this._onResize), (i = this.stageEl) == null || i.removeEventListener("pointerdown", this._onPointerDown), (t = this.stageEl) == null || t.removeEventListener("pointermove", this._onPointerMove), (s = this.stageEl) == null || s.removeEventListener("pointerup", this._onPointerUp), (a = this.stageEl) == null || a.removeEventListener("pointercancel", this._onPointerUp), (c = this.stageEl) == null || c.removeEventListener("wheel", this._onWheel), (r = this.stageEl) == null || r.removeEventListener("keydown", this._onKeyDown), (h = this.turnLeftBtn) == null || h.removeEventListener("click", this._onTurnLeft), (d = this.turnRightBtn) == null || d.removeEventListener("click", this._onTurnRight), (v = this.stepBtn) == null || v.removeEventListener("click", this._onStepForward), (x = this.fullscreenBtn) == null || x.removeEventListener("click", this._onFullscreen), (b = this.renderer) == null || b.destroy(), this.loadedTier.clear(), this.inflightLoads.clear(), this.rootEl && this.rootEl.parentNode === this.container && this.container.removeChild(this.rootEl));
  }
}
function Qe() {
  if (typeof window > "u" || typeof HTMLElement > "u" || !window.customElements || window.customElements.get("spatiocad-tour"))
    return;
  class n extends HTMLElement {
    static get observedAttributes() {
      return [
        "tour-url",
        "start-node-id",
        "hide-minimap",
        "theme",
        "demo-watermark"
      ];
    }
    constructor() {
      super(), this._player = null, this._manifest = null;
    }
    get player() {
      return this._player;
    }
    get manifest() {
      return this._manifest;
    }
    set manifest(i) {
      this._manifest = i, this._player && i && this._player.setManifest(i, {
        startNodeId: this.getAttribute("start-node-id") || void 0
      });
    }
    connectedCallback() {
      this.style.display || (this.style.display = "block"), this._mount();
    }
    disconnectedCallback() {
      var i;
      (i = this._player) == null || i.destroy(), this._player = null;
    }
    attributeChangedCallback(i, t, s) {
      if (!(t === s || !this.isConnected)) {
        if (i === "hide-minimap" && this._player) {
          const a = s !== null && s !== "false";
          this._player.setShowMinimap(!a);
          return;
        }
        if (i === "theme" && this._player) {
          this._player.setTheme(s === "light" ? "light" : "dark");
          return;
        }
        if (i === "demo-watermark" && this._player) {
          this._player.setDemoWatermark(s !== "false");
          return;
        }
        this._mount();
      }
    }
    _mount() {
      var s;
      (s = this._player) == null || s.destroy();
      const i = this.hasAttribute("hide-minimap") && this.getAttribute("hide-minimap") !== "false", t = this.getAttribute("demo-watermark") !== "false";
      this._player = new Me(this, {
        tourUrl: this.getAttribute("tour-url") || void 0,
        manifest: this._manifest || void 0,
        startNodeId: this.getAttribute("start-node-id") || void 0,
        showMinimap: !i,
        demoWatermark: t,
        theme: this.getAttribute("theme") === "light" ? "light" : "dark",
        onReady: () => {
          this.dispatchEvent(new CustomEvent("spatiocad:tour-ready", { bubbles: !0 }));
        },
        onNodeChange: (a) => {
          this.dispatchEvent(
            new CustomEvent("spatiocad:tour-node", { bubbles: !0, detail: a })
          );
        },
        onError: (a) => {
          this.dispatchEvent(
            new CustomEvent("spatiocad:tour-error", {
              bubbles: !0,
              detail: { error: a, message: (a == null ? void 0 : a.message) || String(a) }
            })
          );
        }
      });
    }
  }
  window.customElements.define("spatiocad-tour", n);
}
Qe();
function ti(n, e) {
  return new Me(n, e);
}
const D = 3e4, Lt = 6e4;
function ei(n) {
  const e = n.ok !== !1, i = "result" in n ? n.result : n, t = "error" in n ? n.error : void 0;
  return { ok: e, result: i, error: t };
}
const oi = Ne(
  function({
    apiKey: e,
    editorId: i,
    style: t,
    className: s,
    minHeight: a = "600px",
    src: c,
    options: r,
    appearance: h,
    viewMode: d,
    walk: v,
    walkMode: x,
    tourUrl: b,
    tourManifest: f,
    showMinimap: E,
    startNodeId: S,
    hideViewModeSwitcher: I,
    onLoad: L,
    onReady: M,
    onChange: O,
    onOpen: R,
    onSave: _,
    onError: C
  }, P) {
    const F = ye(e, r), et = b ?? (r == null ? void 0 : r.tourUrl), ct = f ?? (r == null ? void 0 : r.tourManifest), pt = E ?? (r == null ? void 0 : r.showMinimap) ?? !0, vt = S ?? (r == null ? void 0 : r.startNodeId), dt = I ?? (r == null ? void 0 : r.hideViewModeSwitcher) ?? !1, j = !!(et || ct), p = d ?? (r == null ? void 0 : r.viewMode), y = v ?? x ?? (r == null ? void 0 : r.walk) ?? (r == null ? void 0 : r.walkMode), $ = p ?? (j ? "tour" : "2d"), [z, N] = Vt($), [A, H] = Vt(
      !j || $ !== "tour"
    ), [W, V] = Vt(null), it = Z(null), q = Z(null), st = Z(null), Q = Z(A);
    Q.current = A;
    const Ct = Z(
      $ !== "tour" ? $ : "2d"
    ), at = Z(
      new He()
    ), lt = Z({}), Nt = Z(!1), K = Z(!1), Pt = Z([]), rt = Z([]), Wt = Kt(() => !r && !j && !p && y === void 0 && !dt ? r : {
      ...r ?? {},
      ...p ? { viewMode: p } : {},
      ...y !== void 0 ? { walk: !!y, walkMode: !!y } : {},
      ...j ? {
        hideViewModeSwitcher: !0,
        viewMode: z !== "tour" ? z : Ct.current
      } : dt ? { hideViewModeSwitcher: !0 } : {}
    }, [
      r,
      j,
      p,
      y,
      dt,
      z
    ]), k = Z({
      apiKey: F,
      options: Wt,
      appearance: h,
      hasExternalTour: j,
      onLoad: L,
      onReady: M,
      onChange: O,
      onOpen: R,
      onSave: _,
      onError: C
    });
    k.current = {
      apiKey: F,
      options: Wt,
      appearance: h,
      hasExternalTour: j,
      onLoad: L,
      onReady: M,
      onChange: O,
      onOpen: R,
      onSave: _,
      onError: C
    };
    const At = JSON.stringify([
      F ?? null,
      c ?? null,
      (r == null ? void 0 : r.baseUrl) ?? null,
      !!(r != null && r.webgl),
      !!(r != null && r.persist),
      (r == null ? void 0 : r.locale) ?? null,
      (r == null ? void 0 : r.assetsBaseUrl) ?? null,
      !!(r != null && r.includeApiKeyInUrl),
      j
    ]), { iframeUrl: It, targetOrigin: Rt } = Kt(() => Fe({
      src: c,
      apiKey: F,
      options: k.current.options,
      appearance: k.current.appearance
    }), [At, A]), ht = Z(Rt);
    ht.current = Rt;
    const Mt = (o) => {
      var m;
      const l = (m = it.current) == null ? void 0 : m.contentWindow;
      if (!l)
        throw new Error("SpatioCAD iframe is not mounted");
      l.postMessage(o, ht.current);
    }, kt = () => {
      var g, w;
      const o = k.current.apiKey, l = (g = it.current) == null ? void 0 : g.contentWindow;
      if (!l) return;
      const m = typeof window < "u" && ((w = window.location) != null && w.origin) && window.location.origin !== "null" ? window.location.origin : void 0;
      l.postMessage(
        {
          type: "cadcraft:auth-sdk",
          apiKey: o ?? "",
          ...o ? {} : { mode: "demo" },
          ...m ? { origin: m } : {}
        },
        ht.current
      );
    }, St = () => K.current ? Promise.resolve() : new Promise((o) => {
      Pt.current.push(o);
    }), T = (o, l, m, g) => {
      const w = at.current.nextId(), U = at.current.enqueue(w, m, g);
      try {
        Mt({ ...l, type: o, id: w });
      } catch (ut) {
        at.current.settle(
          w,
          !1,
          void 0,
          ut instanceof Error ? ut.message : String(ut)
        );
      }
      return U;
    }, Y = async (o, l, m, g) => (await St(), T(o, l, m, g)), nt = async (o) => {
      const { payload: l, nextAppliedColors: m } = Xt(
        o,
        lt.current
      );
      return lt.current = m, Object.keys(l).length === 0 ? {} : await T(
        "cadcraft:exec",
        { command: "options", params: l },
        D,
        "options(appearance)"
      ) ?? {};
    }, bt = async (o) => {
      let l, m;
      if (typeof o == "string") {
        const w = xe(o), U = await fetch(w);
        if (!U.ok)
          throw new Error(
            `Failed to fetch design "${w}": HTTP ${U.status}`
          );
        m = new Uint8Array(await U.arrayBuffer()), l = ze(w);
      } else
        l = o.name, m = ue(o.bytes);
      const g = new Promise(
        (w, U) => {
          const ut = setTimeout(() => {
            rt.current = rt.current.filter((Ft) => Ft.timer !== ut), w({ name: l });
          }, Lt);
          rt.current.push({ resolve: w, reject: U, timer: ut });
        }
      );
      return Mt({
        type: "cadcraft:open",
        name: l,
        bytes: m
      }), g;
    }, ft = Kt(
      () => ({
        async setAppearance(o) {
          return await St(), nt(o);
        },
        async updateOptions(o) {
          await St();
          const l = {};
          if (o.appearance !== void 0) {
            const { payload: g, nextAppliedColors: w } = Xt(
              o.appearance,
              lt.current
            );
            lt.current = w, Object.assign(l, g);
          }
          o.locale !== void 0 && (l.interfaceLanguage = o.locale), o.interfaceScale !== void 0 && (l.interfaceScale = o.interfaceScale), o.navigationMode !== void 0 && (l.navigationMode = o.navigationMode), Object.assign(l, fe(o));
          let m = {};
          if (Object.keys(l).length > 0 && (m = await T(
            "cadcraft:exec",
            { command: "options", params: l },
            D,
            "options(update)"
          ) ?? {}), o.workspaceProfile !== void 0 && await T(
            "cadcraft:exec",
            {
              command: "ui.workspace.profile",
              params: { profile: o.workspaceProfile }
            },
            D,
            "ui.workspace.profile"
          ), o.viewMode !== void 0 && await T(
            "cadcraft:exec",
            {
              command: "ui.view_mode",
              params: { mode: o.viewMode }
            },
            D,
            "ui.view_mode"
          ), o.panels !== void 0) {
            const g = qt(o.panels);
            Object.keys(g).length > 0 && await T(
              "cadcraft:control",
              { method: "ui.set", params: g },
              D,
              "ui.set(panels)"
            );
          }
          return m;
        },
        async getOptions() {
          return await Y(
            "cadcraft:exec",
            { command: "options", params: {} },
            D,
            "options(get)"
          ) ?? {};
        },
        async inspect() {
          return await Y(
            "cadcraft:control",
            { method: "ui.inspect", params: {} },
            D,
            "ui.inspect"
          ) ?? {};
        },
        async loadDesign(o) {
          return await St(), bt(o);
        },
        async loadSample() {
          return Y(
            "cadcraft:exec",
            { command: "ui.sample", params: {} },
            Lt,
            "ui.sample"
          );
        },
        async newDrawing() {
          return Y(
            "cadcraft:exec",
            { command: "new", params: {} },
            D,
            "new"
          );
        },
        async setViewMode(o) {
          if (k.current.hasExternalTour) {
            if (N(o), o === "tour")
              return { ok: !0, mode: "tour" };
            Ct.current = o, Q.current || H(!0);
          }
          return Y(
            "cadcraft:exec",
            { command: "ui.view_mode", params: { mode: o } },
            D,
            "ui.view_mode"
          );
        },
        async exportDesign(o = "dxf") {
          if (o === "glb") {
            const g = await Y(
              "cadcraft:exec",
              {
                command: "spatio.export.glb",
                params: { returnBase64: !0 }
              },
              Lt,
              "spatio.export.glb"
            ), w = typeof (g == null ? void 0 : g.glbBase64) == "string" ? g.glbBase64 : typeof (g == null ? void 0 : g.data) == "string" ? g.data : "";
            if (!w)
              throw new Error("GLB export returned no base64 payload");
            return {
              name: typeof (g == null ? void 0 : g.name) == "string" ? g.name : "model.glb",
              bytes: Zt(w)
            };
          }
          const l = await Y(
            "cadcraft:exec",
            { command: "export", params: { format: o } },
            Lt,
            `export(${o})`
          ), m = typeof (l == null ? void 0 : l.data) == "string" ? l.data : "";
          if (!m)
            throw new Error(`Export (${o}) returned no base64 payload`);
          return {
            name: typeof (l == null ? void 0 : l.name) == "string" ? l.name : `drawing.${o}`,
            bytes: Zt(m)
          };
        },
        async screenshot() {
          const o = await Y(
            "cadcraft:control",
            { method: "ui.screenshot", params: {} },
            Lt,
            "ui.screenshot"
          );
          return {
            pngBase64: typeof (o == null ? void 0 : o.pngBase64) == "string" ? o.pngBase64 : "",
            width: typeof (o == null ? void 0 : o.width) == "number" ? o.width : 0,
            height: typeof (o == null ? void 0 : o.height) == "number" ? o.height : 0
          };
        },
        async exec(o, l = {}) {
          return Y(
            "cadcraft:exec",
            { command: o, params: l },
            D,
            o
          );
        },
        async control(o, l = {}) {
          return Y(
            "cadcraft:control",
            { method: o, params: l },
            D,
            o
          );
        },
        async cmdline(o) {
          return Y(
            "cadcraft:cmdline",
            { text: o },
            D,
            "cmdline"
          );
        }
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    Ae(
      P,
      () => ({
        editor: ft
      }),
      [ft]
    ), X(() => {
      var o, l;
      Nt.current = !1, K.current = !1, lt.current = {}, at.current.rejectAll("SpatioCAD editor remounted"), !F && typeof console < "u" && typeof console.info == "function" && console.info(Pe), V(null), (l = (o = k.current).onLoad) == null || l.call(o, ft);
    }, [At, F, ft]), X(() => {
      const o = (l) => {
        var ut, Ft, ne, se, ae, oe, ce, de, le;
        const m = (ut = it.current) == null ? void 0 : ut.contentWindow;
        if (!m || l.source !== m || ht.current !== "*" && l.origin !== ht.current)
          return;
        const g = l.data;
        if (!g || typeof g != "object") return;
        const w = g, U = typeof w.type == "string" ? w.type : "";
        if (U === "cadcraft:auth-required" || U === "cadcraft:ready-for-auth") {
          kt();
          return;
        }
        if (U === "cadcraft:ready") {
          if (Nt.current) return;
          Nt.current = !0, (async () => {
            var G, tt, gt, zt;
            try {
              const u = k.current.options, xt = !!(u != null && u.walk || u != null && u.walkMode || (u == null ? void 0 : u.viewMode) === "tour" && !k.current.hasExternalTour);
              if (xt || (u == null ? void 0 : u.walk) !== void 0 || (u == null ? void 0 : u.walkMode) !== void 0)
                try {
                  Mt({
                    type: "cadcraft:init",
                    options: {
                      walk: xt,
                      walkMode: xt,
                      ...u != null && u.viewMode ? { viewMode: u.viewMode } : {}
                    }
                  });
                } catch {
                }
              const he = Jt(
                u == null ? void 0 : u.appearance,
                k.current.appearance
              ), Et = {};
              if (he) {
                const { payload: Ht, nextAppliedColors: De } = Xt(
                  he,
                  lt.current
                );
                lt.current = De, Object.assign(Et, Ht);
              }
              if ((u == null ? void 0 : u.locale) !== void 0 && (Et.interfaceLanguage = u.locale), (u == null ? void 0 : u.interfaceScale) !== void 0 && (Et.interfaceScale = u.interfaceScale), (u == null ? void 0 : u.navigationMode) !== void 0 && (Et.navigationMode = u.navigationMode), u && Object.assign(Et, fe(u)), Object.keys(Et).length > 0 && await T(
                "cadcraft:exec",
                { command: "options", params: Et },
                D,
                "initial options"
              ), u != null && u.workspaceProfile && await T(
                "cadcraft:exec",
                {
                  command: "ui.workspace.profile",
                  params: { profile: u.workspaceProfile }
                },
                D,
                "initial workspaceProfile"
              ), u != null && u.viewMode)
                try {
                  await T(
                    "cadcraft:exec",
                    {
                      command: "ui.view_mode",
                      params: { mode: u.viewMode }
                    },
                    D,
                    "initial viewMode"
                  );
                } catch {
                }
              if (u != null && u.panels) {
                const Ht = qt(
                  u.panels
                );
                Object.keys(Ht).length > 0 && await T(
                  "cadcraft:control",
                  { method: "ui.set", params: Ht },
                  D,
                  "initial panels"
                );
              }
              u != null && u.projectUrl && await bt(u.projectUrl);
            } catch (u) {
              const xt = u instanceof Error ? u : new Error(String(u));
              (tt = (G = k.current).onError) == null || tt.call(G, xt);
            } finally {
              K.current = !0;
              const u = Pt.current.splice(0);
              for (const xt of u) xt();
              (zt = (gt = k.current).onReady) == null || zt.call(gt, ft);
            }
          })();
          return;
        }
        if (U === "cadcraft:result") {
          const G = typeof w.id == "string" ? w.id : "";
          if (G) {
            const { ok: tt, result: gt, error: zt } = ei(w);
            at.current.settle(G, tt, gt, zt);
          }
          return;
        }
        if (U === "cadcraft:dirty" || U === "cadcraft:change") {
          (ne = (Ft = k.current).onChange) == null || ne.call(Ft, {
            dirty: !!w.dirty
          });
          return;
        }
        if (U === "cadcraft:opened" || U === "cadcraft:open") {
          const G = {
            name: typeof w.name == "string" ? w.name : "Drawing.dxf",
            inspect: w.inspect,
            shapes: w.shapes
          }, tt = rt.current.shift();
          tt && (clearTimeout(tt.timer), tt.resolve(G)), (ae = (se = k.current).onOpen) == null || ae.call(se, G);
          return;
        }
        if (U === "cadcraft:save") {
          const G = typeof w.name == "string" ? w.name : "Drawing.dxf", tt = ue(w.bytes);
          (ce = (oe = k.current).onSave) == null || ce.call(oe, { name: G, bytes: tt });
          return;
        }
        if (U === "cadcraft:failed" || U === "cadcraft:error") {
          const G = typeof w.error == "string" ? w.error : typeof w.message == "string" ? w.message : "SpatioCAD engine error", tt = new Error(G);
          (U === "cadcraft:failed" || !K.current || /ERR_LICENSE|license|apiKey|origin/i.test(G)) && V(G);
          const gt = rt.current.shift();
          gt && (clearTimeout(gt.timer), gt.reject(tt)), (le = (de = k.current).onError) == null || le.call(de, tt);
        }
      };
      return window.addEventListener("message", o), () => {
        window.removeEventListener("message", o), at.current.rejectAll("SpatioCAD editor unmounted");
        for (const l of rt.current.splice(0))
          clearTimeout(l.timer), l.reject(new Error("SpatioCAD editor unmounted"));
      };
    }, [ft]);
    const B = Jt(r == null ? void 0 : r.appearance, h), $t = JSON.stringify(B ?? null);
    X(() => {
      K.current && nt(B).catch((o) => {
        var l, m;
        (m = (l = k.current).onError) == null || m.call(
          l,
          o instanceof Error ? o : new Error(String(o))
        );
      });
    }, [$t]);
    const Ut = ee(r), Bt = JSON.stringify((r == null ? void 0 : r.features) ?? void 0);
    X(() => {
      if (!K.current) return;
      const o = {};
      (r == null ? void 0 : r.preset) !== void 0 && (o.preset = r.preset), Ut !== void 0 && (o.accessMode = Ut), (r == null ? void 0 : r.features) !== void 0 && (o.features = r.features), Object.keys(o).length !== 0 && T(
        "cadcraft:exec",
        { command: "options", params: o },
        D,
        "options(embed)"
      ).catch((l) => {
        var m, g;
        (g = (m = k.current).onError) == null || g.call(
          m,
          l instanceof Error ? l : new Error(String(l))
        );
      });
    }, [r == null ? void 0 : r.preset, Ut, Bt]);
    const wt = ie(r);
    X(() => {
      !K.current || wt === void 0 || T(
        "cadcraft:exec",
        { command: "options", params: { onboarding: wt } },
        D,
        "options(onboarding)"
      ).catch((o) => {
        var l, m;
        (m = (l = k.current).onError) == null || m.call(
          l,
          o instanceof Error ? o : new Error(String(o))
        );
      });
    }, [wt]), X(() => {
      !K.current || (r == null ? void 0 : r.country) === void 0 || T(
        "cadcraft:exec",
        { command: "options", params: { country: r.country } },
        D,
        "options(country)"
      ).catch((o) => {
        var l, m;
        (m = (l = k.current).onError) == null || m.call(
          l,
          o instanceof Error ? o : new Error(String(o))
        );
      });
    }, [r == null ? void 0 : r.country]), X(() => {
      if (!(!K.current || !p)) {
        if (j) {
          if (N(p), p === "tour") return;
          Ct.current = p, H(!0);
        }
        T(
          "cadcraft:exec",
          { command: "ui.view_mode", params: { mode: p } },
          D,
          "ui.view_mode"
        ).catch(() => {
        });
      }
    }, [p]), X(() => {
      !K.current || !(r != null && r.workspaceProfile) || T(
        "cadcraft:exec",
        {
          command: "ui.workspace.profile",
          params: { profile: r.workspaceProfile }
        },
        D,
        "ui.workspace.profile"
      ).catch((o) => {
        var l, m;
        (m = (l = k.current).onError) == null || m.call(
          l,
          o instanceof Error ? o : new Error(String(o))
        );
      });
    }, [r == null ? void 0 : r.workspaceProfile]);
    const ke = JSON.stringify((r == null ? void 0 : r.panels) ?? null);
    X(() => {
      if (!K.current || !(r != null && r.panels)) return;
      const o = qt(r.panels);
      Object.keys(o).length !== 0 && T(
        "cadcraft:control",
        { method: "ui.set", params: o },
        D,
        "ui.set(panels)"
      ).catch((l) => {
        var m, g;
        (g = (m = k.current).onError) == null || g.call(
          m,
          l instanceof Error ? l : new Error(String(l))
        );
      });
    }, [ke]), X(() => {
      if (!K.current) return;
      const o = {};
      (r == null ? void 0 : r.interfaceScale) !== void 0 && (o.interfaceScale = r.interfaceScale), (r == null ? void 0 : r.navigationMode) !== void 0 && (o.navigationMode = r.navigationMode), Object.keys(o).length !== 0 && T(
        "cadcraft:exec",
        { command: "options", params: o },
        D,
        "options(scale/navigation)"
      ).catch((l) => {
        var m, g;
        (g = (m = k.current).onError) == null || g.call(
          m,
          l instanceof Error ? l : new Error(String(l))
        );
      });
    }, [r == null ? void 0 : r.interfaceScale, r == null ? void 0 : r.navigationMode]);
    const re = Z(r == null ? void 0 : r.projectUrl);
    X(() => {
      const o = r == null ? void 0 : r.projectUrl;
      o !== re.current && (re.current = o, !(!K.current || !o) && bt(o).catch((l) => {
        var m, g;
        (g = (m = k.current).onError) == null || g.call(
          m,
          l instanceof Error ? l : new Error(String(l))
        );
      }));
    }, [r == null ? void 0 : r.projectUrl]), X(() => {
      var l;
      if (!j || !q.current) return;
      (l = st.current) == null || l.destroy();
      const o = (B == null ? void 0 : B.theme) === "light" ? "light" : "dark";
      return st.current = ti(q.current, {
        tourUrl: et,
        manifest: ct,
        startNodeId: vt,
        showMinimap: pt,
        demoWatermark: !F,
        theme: o,
        onReady: () => {
          var m, g;
          Q.current || (g = (m = k.current).onReady) == null || g.call(m, ft);
        },
        onError: (m) => {
          var g, w;
          (w = (g = k.current).onError) == null || w.call(g, m);
        }
      }), () => {
        var m;
        (m = st.current) == null || m.destroy(), st.current = null;
      };
    }, [j, et, ct, vt]), X(() => {
      var o;
      (o = st.current) == null || o.setShowMinimap(pt);
    }, [pt]), X(() => {
      var o;
      (o = st.current) == null || o.setDemoWatermark(!F);
    }, [F]), X(() => {
      var o;
      (o = st.current) == null || o.setTheme(
        (B == null ? void 0 : B.theme) === "light" ? "light" : "dark"
      );
    }, [B == null ? void 0 : B.theme]);
    const yt = typeof a == "number" ? `${a}px` : a, Se = (o) => {
      N(o), o !== "tour" && (Ct.current = o, A ? K.current && T(
        "cadcraft:exec",
        { command: "ui.view_mode", params: { mode: o } },
        D,
        "ui.view_mode"
      ).catch(() => {
      }) : H(!0));
    }, Te = j ? Be({
      preset: r == null ? void 0 : r.preset,
      features: r == null ? void 0 : r.features,
      tourUrl: et,
      tourManifest: ct
    }) : [], ot = (B == null ? void 0 : B.theme) === "light";
    return j ? /* @__PURE__ */ Tt(
      "div",
      {
        id: i,
        className: s,
        style: {
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          width: "100%",
          height: "100%",
          minHeight: yt,
          background: ot ? "#faf7f2" : "#14171f",
          color: ot ? "#1f1d1a" : "#f3f4f6",
          ...t
        },
        children: [
          !dt && /* @__PURE__ */ Tt(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                padding: "6px 10px",
                background: ot ? "#faf7f2" : "#14171f",
                borderBottom: ot ? "1px solid rgba(31, 29, 26, 0.18)" : "1px solid rgba(243, 244, 246, 0.16)"
              },
              children: [
                /* @__PURE__ */ J("style", { children: `
                .sc-react-tab { min-height: 36px; padding: 6px 13px; }
                .sc-react-tab:focus-visible { outline: 2.5px solid ${ot ? "#9a4207" : "#f59e0b"}; outline-offset: 2px; }
                @media (max-width: 1024px), (pointer: coarse) {
                  .sc-react-tab { min-height: 44px; min-width: 44px; padding: 8px 12px; }
                }
              ` }),
                /* @__PURE__ */ J(
                  "nav",
                  {
                    role: "tablist",
                    "aria-label": "View mode",
                    style: {
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "3px",
                      borderRadius: "8px",
                      background: ot ? "#f1ece3" : "#1d222e",
                      border: ot ? "1px solid rgba(31, 29, 26, 0.18)" : "1px solid rgba(243, 244, 246, 0.16)"
                    },
                    children: Te.map((o) => {
                      const l = z === o.id;
                      return /* @__PURE__ */ J(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          className: "sc-react-tab",
                          "data-view": o.id,
                          "data-testid": `view-tab-${o.id}`,
                          "aria-selected": l,
                          onClick: () => Se(o.id),
                          style: {
                            border: "1px solid transparent",
                            background: l ? ot ? "#9a4207" : "#f59e0b" : "transparent",
                            color: l ? ot ? "#ffffff" : "#0c0f15" : ot ? "#1f1d1a" : "#f3f4f6",
                            font: "inherit",
                            fontSize: "13px",
                            fontWeight: 600,
                            borderRadius: "6px",
                            cursor: "pointer",
                            whiteSpace: "nowrap"
                          },
                          children: o.label
                        },
                        o.id
                      );
                    })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ Tt(
            "div",
            {
              style: {
                position: "relative",
                flex: 1,
                minHeight: 0,
                width: "100%"
              },
              children: [
                /* @__PURE__ */ J(
                  "div",
                  {
                    ref: q,
                    "data-testid": "spatiocad-tour-container",
                    style: {
                      width: "100%",
                      height: "100%",
                      minHeight: yt,
                      display: z === "tour" ? "block" : "none"
                    }
                  }
                ),
                A && /* @__PURE__ */ J(
                  "iframe",
                  {
                    ref: it,
                    id: i ? `${i}-iframe` : void 0,
                    title: "SpatioCAD React BIM Editor",
                    src: It,
                    onLoad: kt,
                    "data-testid": "spatiocad-iframe",
                    allow: "clipboard-read; clipboard-write",
                    style: {
                      width: "100%",
                      height: "100%",
                      minHeight: yt,
                      border: 0,
                      display: z === "tour" ? "none" : "block"
                    }
                  }
                )
              ]
            }
          ),
          W && /* @__PURE__ */ J(
            "div",
            {
              role: "alert",
              "data-testid": "spatiocad-sdk-error",
              style: {
                position: "absolute",
                inset: 0,
                flex: 1,
                width: "100%",
                minHeight: yt,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                background: "#090b10",
                color: "#e2e8f0",
                textAlign: "center",
                zIndex: 30,
                fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
              },
              children: /* @__PURE__ */ Tt(
                "div",
                {
                  style: {
                    maxWidth: "480px",
                    padding: "20px 24px",
                    borderRadius: "12px",
                    border: "1px solid rgba(248, 113, 113, 0.35)",
                    background: "rgba(15, 23, 42, 0.96)",
                    boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)"
                  },
                  children: [
                    /* @__PURE__ */ J(
                      "div",
                      {
                        style: {
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#fca5a5",
                          marginBottom: "8px"
                        },
                        children: "SpatioCAD SDK Initialization Error"
                      }
                    ),
                    /* @__PURE__ */ J(
                      "div",
                      {
                        style: {
                          fontSize: "13px",
                          lineHeight: 1.55,
                          color: "#cbd5e1",
                          marginBottom: "12px"
                        },
                        children: W
                      }
                    ),
                    /* @__PURE__ */ J(
                      "a",
                      {
                        href: "https://spatiocad.com/account",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        style: {
                          display: "inline-block",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          background: "#0284c7",
                          color: "#f0f9ff",
                          fontSize: "12px",
                          fontWeight: 600,
                          textDecoration: "none"
                        },
                        children: "Get an SDK Key at spatiocad.com/account"
                      }
                    )
                  ]
                }
              )
            }
          )
        ]
      }
    ) : /* @__PURE__ */ Tt(
      "div",
      {
        id: i,
        className: s,
        style: {
          position: "relative",
          display: "flex",
          flex: 1,
          width: "100%",
          height: "100%",
          minHeight: yt,
          ...t
        },
        children: [
          /* @__PURE__ */ J(
            "iframe",
            {
              ref: it,
              id: i ? `${i}-iframe` : void 0,
              title: "SpatioCAD React BIM Editor",
              src: It,
              onLoad: kt,
              "data-testid": "spatiocad-iframe",
              allow: "clipboard-read; clipboard-write",
              style: {
                flex: 1,
                width: "100%",
                height: "100%",
                minHeight: yt,
                border: 0,
                display: "block"
              }
            }
          ),
          W && /* @__PURE__ */ J(
            "div",
            {
              role: "alert",
              "data-testid": "spatiocad-sdk-error",
              style: {
                position: "absolute",
                inset: 0,
                flex: 1,
                width: "100%",
                minHeight: yt,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                background: "#090b10",
                color: "#e2e8f0",
                textAlign: "center",
                zIndex: 30,
                fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
              },
              children: /* @__PURE__ */ Tt(
                "div",
                {
                  style: {
                    maxWidth: "480px",
                    padding: "20px 24px",
                    borderRadius: "12px",
                    border: "1px solid rgba(248, 113, 113, 0.35)",
                    background: "rgba(15, 23, 42, 0.96)",
                    boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)"
                  },
                  children: [
                    /* @__PURE__ */ J(
                      "div",
                      {
                        style: {
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#fca5a5",
                          marginBottom: "8px"
                        },
                        children: "SpatioCAD SDK Initialization Error"
                      }
                    ),
                    /* @__PURE__ */ J(
                      "div",
                      {
                        style: {
                          fontSize: "13px",
                          lineHeight: 1.55,
                          color: "#cbd5e1",
                          marginBottom: "12px"
                        },
                        children: W
                      }
                    ),
                    /* @__PURE__ */ J(
                      "a",
                      {
                        href: "https://spatiocad.com/account",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        style: {
                          display: "inline-block",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          background: "#0284c7",
                          color: "#f0f9ff",
                          fontSize: "12px",
                          fontWeight: 600,
                          textDecoration: "none"
                        },
                        children: "Get an SDK Key at spatiocad.com/account"
                      }
                    )
                  ]
                }
              )
            }
          )
        ]
      }
    );
  }
), ci = [
  {
    id: "obsidian-studio",
    name: "Obsidian Studio",
    description: "Deep obsidian CAD chrome with high-contrast cyan-blue accent.",
    appearance: {
      theme: "dark",
      colors: {
        background: "#090b10",
        chrome: "#111520",
        panel: "#151a26",
        island: "#1b2232",
        card: "#1a202e",
        control: "#22293b",
        border: "#2d374e",
        text: "#f1f5f9",
        textMuted: "#94a3b8",
        accent: "#38bdf8",
        accentText: "#082f49",
        canvas: "#0b0e14",
        paper: "#ffffff",
        selection: "#38bdf8",
        gridMinor: "#161d2b",
        gridMajor: "#243047",
        crosshair: "#7dd3fc",
        grip: "#38bdf8",
        snap: "#f59e0b"
      }
    }
  },
  {
    id: "warm-architectural",
    name: "Warm Architectural",
    description: "Charcoal drafting table with warm amber accents.",
    appearance: {
      theme: "dark",
      colors: {
        background: "#171412",
        chrome: "#211c18",
        panel: "#26201b",
        island: "#2f2822",
        card: "#2c251f",
        control: "#382f28",
        border: "#4a3e35",
        text: "#faf6f2",
        textMuted: "#b8aa9e",
        accent: "#f59e0b",
        accentText: "#1c1408",
        canvas: "#1a1613",
        paper: "#fcfaf7",
        selection: "#fbbf24",
        gridMinor: "#26201b",
        gridMajor: "#3b322a",
        crosshair: "#fcd34d",
        grip: "#f59e0b",
        snap: "#fb7185"
      }
    }
  },
  {
    id: "light-daylight",
    name: "Light Daylight",
    description: "Crisp studio daylight palette for bright architectural review.",
    appearance: {
      theme: "light",
      colors: {
        background: "#e2e8f0",
        chrome: "#f1f5f9",
        panel: "#eef2ff",
        island: "#ffffff",
        card: "#f8fafc",
        control: "#e2e8f0",
        border: "#cbd5e1",
        text: "#0f172a",
        textMuted: "#475569",
        accent: "#2563eb",
        accentText: "#ffffff",
        canvas: "#f8fafc",
        paper: "#ffffff",
        selection: "#2563eb",
        gridMinor: "#e2e8f0",
        gridMajor: "#cbd5e1",
        crosshair: "#1d4ed8",
        grip: "#2563eb",
        snap: "#ea580c"
      }
    }
  },
  {
    id: "blueprint",
    name: "Blueprint",
    description: "Classic architectural Prussian blueprint drafting palette.",
    appearance: {
      theme: "dark",
      colors: {
        background: "#071a33",
        chrome: "#0b2547",
        panel: "#0f2d56",
        island: "#133766",
        card: "#11325c",
        control: "#184278",
        border: "#245899",
        text: "#eff6ff",
        textMuted: "#93c5fd",
        accent: "#60a5fa",
        accentText: "#071a33",
        canvas: "#0a254d",
        paper: "#f8fafc",
        selection: "#93c5fd",
        gridMinor: "#12366b",
        gridMajor: "#1e4e94",
        crosshair: "#bae6fd",
        grip: "#60a5fa",
        snap: "#fde047"
      }
    }
  },
  {
    id: "emerald-bim",
    name: "Emerald BIM",
    description: "Sustainable BIM slate workspace with emerald highlights.",
    appearance: {
      theme: "dark",
      colors: {
        background: "#071310",
        chrome: "#0d201b",
        panel: "#112721",
        island: "#16322a",
        card: "#142c25",
        control: "#1b3b32",
        border: "#265246",
        text: "#ecfdf5",
        textMuted: "#86efac",
        accent: "#10b981",
        accentText: "#022c22",
        canvas: "#091814",
        paper: "#ffffff",
        selection: "#34d399",
        gridMinor: "#102922",
        gridMajor: "#1a4035",
        crosshair: "#6ee7b7",
        grip: "#10b981",
        snap: "#facc15"
      }
    }
  }
];
export {
  Yt as APPEARANCE_COLOR_KEYS,
  jt as APPEARANCE_COLOR_MAP,
  ci as BIM_EDITOR_PRESETS,
  oi as BimEditor,
  Ue as DEFAULT_CDN_BASE_URL,
  Ie as FEATURE_GROUP_KEYS,
  ai as GITHUB_PAGES_BASE_URL,
  Pe as KEYLESS_DEMO_INFO_MESSAGE,
  si as MISSING_API_KEY_ERROR,
  Le as PANEL_KEY_MAP,
  oi as SpatioCadBimEditor,
  Xt as buildAppearanceOptionsPayload,
  fe as buildEmbedOptionsPayload,
  qt as buildPanelsUiSetPayload,
  oi as default,
  Jt as mergeAppearance,
  ee as resolveAccessMode,
  ye as resolveApiKey,
  Be as resolveEnabledViewTabs,
  ie as resolveOnboardingPolicy,
  Re as serializeFeaturesParam
};
