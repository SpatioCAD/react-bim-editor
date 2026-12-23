var Ke = Object.defineProperty;
var Le = (r, c, o) => c in r ? Ke(r, c, { enumerable: !0, configurable: !0, writable: !0, value: o }) : r[c] = o;
var ae = (r, c, o) => Le(r, typeof c != "symbol" ? c + "" : c, o);
import { jsxs as Pe, jsx as q } from "react/jsx-runtime";
import { forwardRef as $e, useState as We, useRef as p, useMemo as pe, useImperativeHandle as Fe, useEffect as P } from "react";
const Ne = [
  "plan2d",
  "view3d",
  "render",
  "drafting",
  "library",
  "ai",
  "projectIo"
], Ue = {
  plan2d: !0,
  view3d: !0,
  render: !0,
  drafting: !0,
  library: !0,
  ai: !0,
  projectIo: !0
};
function ze(r) {
  switch (r) {
    case "floor-plan":
      return {
        accessMode: "ro",
        features: {
          plan2d: !0,
          view3d: !1,
          render: !1,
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
        features: { ...Ue },
        viewMode: "2d"
      };
  }
}
function de(r) {
  if ((r == null ? void 0 : r.accessMode) === "ro" || (r == null ? void 0 : r.accessMode) === "rw")
    return r.accessMode;
  if (typeof (r == null ? void 0 : r.readOnly) == "boolean")
    return r.readOnly ? "ro" : "rw";
}
function le(r) {
  if ((r == null ? void 0 : r.onboarding) === "auto" || (r == null ? void 0 : r.onboarding) === "force" || (r == null ? void 0 : r.onboarding) === "skip")
    return r.onboarding;
  if (typeof (r == null ? void 0 : r.suppressOnboarding) == "boolean")
    return r.suppressOnboarding ? "skip" : "auto";
}
function qe(r, c) {
  if (r === void 0) return;
  if (r === null) return "all";
  if (typeof r == "string") {
    const u = r.trim();
    return u.length > 0 ? u : "all";
  }
  if (Array.isArray(r))
    return r.length > 0 ? r.join(",") : "plan2d";
  const a = {
    ...c ? ze(c).features : Ue,
    ...r
  }, m = Ne.filter((u) => a[u] !== !1);
  return m.length > 0 ? m.join(",") : "plan2d";
}
function je(r) {
  const c = {};
  r.preset !== void 0 && (c.preset = r.preset);
  const o = de(r);
  o !== void 0 && (c.accessMode = o);
  const a = le(r);
  return a !== void 0 && (c.onboarding = a), r.country !== void 0 && (c.country = r.country), r.features !== void 0 && (c.features = r.features), c;
}
const X = {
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
}, ne = Object.keys(
  X
), Ge = {
  toolsets: "showToolsets",
  palettes: "showPalettes",
  toolbar: "showToolbar",
  fileTabs: "showFileTabs",
  statusBar: "showStatusBar",
  commandLine: "showCommandLine",
  viewCube: "showViewcube",
  menuBar: "inWindowMenu"
};
function oe(r, c) {
  if (!r && !c) return;
  const o = (c == null ? void 0 : c.theme) ?? (r == null ? void 0 : r.theme), m = (r == null ? void 0 : r.colors) !== void 0 || (c == null ? void 0 : c.colors) !== void 0 ? {
    ...(r == null ? void 0 : r.colors) ?? {},
    ...(c == null ? void 0 : c.colors) ?? {}
  } : void 0;
  return {
    ...o !== void 0 ? { theme: o } : {},
    ...m !== void 0 ? { colors: m } : {}
  };
}
function ce(r, c) {
  const o = {}, a = {};
  if (!r) {
    for (const u of ne)
      u in c && (o[X[u]] = null);
    return { payload: o, nextAppliedColors: a };
  }
  r.theme && (o.theme = r.theme);
  const m = r.colors;
  if (m !== void 0) {
    const u = Object.keys(m).length === 0;
    for (const E of ne) {
      const t = X[E], b = m[E];
      if (typeof b == "string" && b.trim().length > 0) {
        const f = b.trim();
        o[t] = f, a[E] = f;
      } else (b === null || E in c || u) && (o[t] = null);
    }
  } else
    for (const u of ne)
      u in c && (o[X[u]] = null);
  return { payload: o, nextAppliedColors: a };
}
function ie(r) {
  const c = {};
  for (const [o, a] of Object.entries(Ge)) {
    const m = r[o];
    typeof m == "boolean" && (c[a] = m);
  }
  return c;
}
const tr = "SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account", He = "[SpatioCAD] Running in keyless Demo Version mode (bottom-right & export/print watermark active). Get a license key to remove watermarks: https://spatiocad.com/account";
function Be(r, c) {
  const o = r ?? (c == null ? void 0 : c.apiKey);
  if (typeof o != "string") return;
  const a = o.trim();
  return a.length > 0 ? a : void 0;
}
const Ye = "https://spatiocad.com/embed/", ar = "https://spatiocad.github.io/react-bim-editor/spatiocad/";
function Je(r) {
  var H, j, F, N, _, R;
  const { src: c, apiKey: o, options: a, appearance: m } = r, u = c ?? (a == null ? void 0 : a.baseUrl) ?? Ye;
  let E = u;
  if (!c) {
    const [S, O] = u.split("?"), x = S.endsWith(".html") ? S : S.endsWith("/") ? `${S}index.html` : `${S}/index.html`;
    E = O ? `${x}?${O}` : x;
  }
  const t = typeof window < "u" && ((H = window.location) != null && H.href) ? window.location.href : "http://localhost/", b = new URL(E, t), f = b.searchParams;
  f.set("host", "parent"), f.set("embed", "1"), f.set("persist", a != null && a.persist ? "1" : "0"), f.set("onboarding", le(a) ?? "skip"), typeof window < "u" && ((j = window.location) != null && j.origin) && window.location.origin !== "null" && f.set("parentOrigin", window.location.origin);
  const K = Be(o, a);
  (a == null ? void 0 : a.includeApiKeyInUrl) === !0 && K ? f.set("apiKey", K) : (f.delete("apiKey"), f.delete("apikey")), a != null && a.webgl && f.set("webgl", "1"), a != null && a.locale && f.set("lang", a.locale), a != null && a.assetsBaseUrl && f.set("assets", a.assetsBaseUrl), a != null && a.preset && f.set("preset", a.preset);
  const L = de(a);
  L && f.set("accessMode", L), a != null && a.country && a.country.trim().length > 0 && f.set("country", a.country.trim());
  const $ = qe(a == null ? void 0 : a.features, a == null ? void 0 : a.preset);
  $ && f.set("features", $);
  const g = oe(a == null ? void 0 : a.appearance, m);
  g != null && g.theme && f.set("theme", g.theme), (F = g == null ? void 0 : g.colors) != null && F.canvas && f.set("modelBackground", g.colors.canvas), (N = g == null ? void 0 : g.colors) != null && N.accent && f.set("accentColor", g.colors.accent), (_ = g == null ? void 0 : g.colors) != null && _.panel && f.set("panelColor", g.colors.panel), (R = g == null ? void 0 : g.colors) != null && R.background && f.set("backgroundColor", g.colors.background), a != null && a.viewMode && f.set("viewMode", a.viewMode), a != null && a.workspaceProfile && f.set("profile", a.workspaceProfile), a != null && a.projectUrl ? (f.set("file", _e(a.projectUrl)), f.delete("new"), f.delete("sample")) : a != null && a.sample ? (f.set("sample", "1"), f.delete("new")) : (f.set("new", "1"), f.delete("sample"));
  const W = b.origin && b.origin !== "null" ? b.origin : "*";
  return typeof window < "u" && b.origin === window.location.origin && !u.startsWith("http://") && !u.startsWith("https://") ? {
    iframeUrl: `${b.pathname}${b.search}${b.hash}`,
    targetOrigin: W
  } : {
    iframeUrl: b.toString(),
    targetOrigin: W
  };
}
function se(r) {
  const c = r.includes(",") ? r.split(",").pop() ?? "" : r, o = atob(c), a = new Uint8Array(o.length);
  for (let m = 0; m < o.length; m++)
    a[m] = o.charCodeAt(m);
  return a;
}
function Re(r) {
  return r instanceof Uint8Array ? r : r instanceof ArrayBuffer ? new Uint8Array(r) : ArrayBuffer.isView(r) ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength) : typeof r == "string" ? se(r) : new Uint8Array(0);
}
function _e(r) {
  var c;
  if (typeof window > "u" || !((c = window.location) != null && c.href))
    return r;
  try {
    return new URL(r, window.location.href).toString();
  } catch {
    return r;
  }
}
function Ve(r, c = "Drawing.dxf") {
  var o;
  try {
    const a = typeof window < "u" ? window.location.href : "http://localhost/", u = new URL(r, a).pathname.split("/").filter(Boolean).pop();
    return u ? decodeURIComponent(u) : c;
  } catch {
    const a = (o = r.split("/").pop()) == null ? void 0 : o.split("?")[0];
    return a ? decodeURIComponent(a) : c;
  }
}
class Qe {
  constructor() {
    ae(this, "seq", 0);
    ae(this, "pending", /* @__PURE__ */ new Map());
  }
  nextId() {
    return this.seq += 1, `sc_${Date.now().toString(36)}_${this.seq}`;
  }
  enqueue(c, o, a) {
    return new Promise((m, u) => {
      const E = setTimeout(() => {
        this.pending.delete(c), u(new Error(`SpatioCAD request timed out (${a}, id=${c})`));
      }, o);
      this.pending.set(c, { resolve: m, reject: u, timer: E });
    });
  }
  settle(c, o, a, m) {
    const u = this.pending.get(c);
    if (!u) return !1;
    if (clearTimeout(u.timer), this.pending.delete(c), o)
      u.resolve(a);
    else {
      const E = typeof m == "string" ? m : m instanceof Error ? m.message : JSON.stringify(m ?? "Unknown SpatioCAD error");
      u.reject(new Error(E));
    }
    return !0;
  }
  rejectAll(c) {
    for (const [o, a] of this.pending.entries())
      clearTimeout(a.timer), a.reject(new Error(c)), this.pending.delete(o);
  }
}
const w = 3e4, G = 6e4;
function Xe(r) {
  const c = r.ok !== !1, o = "result" in r ? r.result : r, a = "error" in r ? r.error : void 0;
  return { ok: c, result: o, error: a };
}
const nr = $e(
  function({
    apiKey: c,
    editorId: o,
    style: a,
    className: m,
    minHeight: u = "600px",
    src: E,
    options: t,
    appearance: b,
    onLoad: f,
    onReady: K,
    onChange: L,
    onOpen: $,
    onSave: g,
    onError: W
  }, H) {
    const j = Be(c, t), [F, N] = We(null), _ = p(null), R = p(
      new Qe()
    ), S = p({}), O = p(!1), x = p(!1), fe = p([]), I = p([]), y = p({
      apiKey: j,
      options: t,
      appearance: b,
      onLoad: f,
      onReady: K,
      onChange: L,
      onOpen: $,
      onSave: g,
      onError: W
    });
    y.current = {
      apiKey: j,
      options: t,
      appearance: b,
      onLoad: f,
      onReady: K,
      onChange: L,
      onOpen: $,
      onSave: g,
      onError: W
    };
    const ue = JSON.stringify([
      j ?? null,
      E ?? null,
      (t == null ? void 0 : t.baseUrl) ?? null,
      !!(t != null && t.webgl),
      !!(t != null && t.persist),
      (t == null ? void 0 : t.locale) ?? null,
      (t == null ? void 0 : t.assetsBaseUrl) ?? null,
      !!(t != null && t.includeApiKeyInUrl)
    ]), { iframeUrl: De, targetOrigin: me } = pe(() => Je({
      src: E,
      apiKey: j,
      options: y.current.options,
      appearance: y.current.appearance
    }), [ue]), z = p(me);
    z.current = me;
    const ge = (e) => {
      var i;
      const n = (i = _.current) == null ? void 0 : i.contentWindow;
      if (!n)
        throw new Error("SpatioCAD iframe is not mounted");
      n.postMessage(e, z.current);
    }, we = () => {
      var s, l;
      const e = y.current.apiKey, n = (s = _.current) == null ? void 0 : s.contentWindow;
      if (!n) return;
      const i = typeof window < "u" && ((l = window.location) != null && l.origin) && window.location.origin !== "null" ? window.location.origin : void 0;
      n.postMessage(
        {
          type: "cadcraft:auth-sdk",
          apiKey: e ?? "",
          ...e ? {} : { mode: "demo" },
          ...i ? { origin: i } : {}
        },
        z.current
      );
    }, Y = () => x.current ? Promise.resolve() : new Promise((e) => {
      fe.current.push(e);
    }), v = (e, n, i, s) => {
      const l = R.current.nextId(), h = R.current.enqueue(l, i, s);
      try {
        ge({ ...n, type: e, id: l });
      } catch (U) {
        R.current.settle(
          l,
          !1,
          void 0,
          U instanceof Error ? U.message : String(U)
        );
      }
      return h;
    }, C = async (e, n, i, s) => (await Y(), v(e, n, i, s)), ye = async (e) => {
      const { payload: n, nextAppliedColors: i } = ce(
        e,
        S.current
      );
      return S.current = i, Object.keys(n).length === 0 ? {} : await v(
        "cadcraft:exec",
        { command: "options", params: n },
        w,
        "options(appearance)"
      ) ?? {};
    }, Z = async (e) => {
      let n, i;
      if (typeof e == "string") {
        const l = _e(e), h = await fetch(l);
        if (!h.ok)
          throw new Error(
            `Failed to fetch design "${l}": HTTP ${h.status}`
          );
        i = new Uint8Array(await h.arrayBuffer()), n = Ve(l);
      } else
        n = e.name, i = Re(e.bytes);
      const s = new Promise(
        (l, h) => {
          const U = setTimeout(() => {
            I.current = I.current.filter((J) => J.timer !== U), l({ name: n });
          }, G);
          I.current.push({ resolve: l, reject: h, timer: U });
        }
      );
      return ge({
        type: "cadcraft:open",
        name: n,
        bytes: i
      }), s;
    }, T = pe(
      () => ({
        async setAppearance(e) {
          return await Y(), ye(e);
        },
        async updateOptions(e) {
          await Y();
          const n = {};
          if (e.appearance !== void 0) {
            const { payload: s, nextAppliedColors: l } = ce(
              e.appearance,
              S.current
            );
            S.current = l, Object.assign(n, s);
          }
          e.locale !== void 0 && (n.interfaceLanguage = e.locale), e.interfaceScale !== void 0 && (n.interfaceScale = e.interfaceScale), e.navigationMode !== void 0 && (n.navigationMode = e.navigationMode), Object.assign(n, je(e));
          let i = {};
          if (Object.keys(n).length > 0 && (i = await v(
            "cadcraft:exec",
            { command: "options", params: n },
            w,
            "options(update)"
          ) ?? {}), e.workspaceProfile !== void 0 && await v(
            "cadcraft:exec",
            {
              command: "ui.workspace.profile",
              params: { profile: e.workspaceProfile }
            },
            w,
            "ui.workspace.profile"
          ), e.viewMode !== void 0 && await v(
            "cadcraft:exec",
            {
              command: "ui.view_mode",
              params: { mode: e.viewMode }
            },
            w,
            "ui.view_mode"
          ), e.panels !== void 0) {
            const s = ie(e.panels);
            Object.keys(s).length > 0 && await v(
              "cadcraft:control",
              { method: "ui.set", params: s },
              w,
              "ui.set(panels)"
            );
          }
          return i;
        },
        async getOptions() {
          return await C(
            "cadcraft:exec",
            { command: "options", params: {} },
            w,
            "options(get)"
          ) ?? {};
        },
        async inspect() {
          return await C(
            "cadcraft:control",
            { method: "ui.inspect", params: {} },
            w,
            "ui.inspect"
          ) ?? {};
        },
        async loadDesign(e) {
          return await Y(), Z(e);
        },
        async loadSample() {
          return C(
            "cadcraft:exec",
            { command: "ui.sample", params: {} },
            G,
            "ui.sample"
          );
        },
        async newDrawing() {
          return C(
            "cadcraft:exec",
            { command: "new", params: {} },
            w,
            "new"
          );
        },
        async setViewMode(e) {
          return C(
            "cadcraft:exec",
            { command: "ui.view_mode", params: { mode: e } },
            w,
            "ui.view_mode"
          );
        },
        async exportDesign(e = "dxf") {
          if (e === "glb") {
            const s = await C(
              "cadcraft:exec",
              {
                command: "spatio.export.glb",
                params: { returnBase64: !0 }
              },
              G,
              "spatio.export.glb"
            ), l = typeof (s == null ? void 0 : s.glbBase64) == "string" ? s.glbBase64 : typeof (s == null ? void 0 : s.data) == "string" ? s.data : "";
            if (!l)
              throw new Error("GLB export returned no base64 payload");
            return {
              name: typeof (s == null ? void 0 : s.name) == "string" ? s.name : "model.glb",
              bytes: se(l)
            };
          }
          const n = await C(
            "cadcraft:exec",
            { command: "export", params: { format: e } },
            G,
            `export(${e})`
          ), i = typeof (n == null ? void 0 : n.data) == "string" ? n.data : "";
          if (!i)
            throw new Error(`Export (${e}) returned no base64 payload`);
          return {
            name: typeof (n == null ? void 0 : n.name) == "string" ? n.name : `drawing.${e}`,
            bytes: se(i)
          };
        },
        async screenshot() {
          const e = await C(
            "cadcraft:control",
            { method: "ui.screenshot", params: {} },
            G,
            "ui.screenshot"
          );
          return {
            pngBase64: typeof (e == null ? void 0 : e.pngBase64) == "string" ? e.pngBase64 : "",
            width: typeof (e == null ? void 0 : e.width) == "number" ? e.width : 0,
            height: typeof (e == null ? void 0 : e.height) == "number" ? e.height : 0
          };
        },
        async exec(e, n = {}) {
          return C(
            "cadcraft:exec",
            { command: e, params: n },
            w,
            e
          );
        },
        async control(e, n = {}) {
          return C(
            "cadcraft:control",
            { method: e, params: n },
            w,
            e
          );
        },
        async cmdline(e) {
          return C(
            "cadcraft:cmdline",
            { text: e },
            w,
            "cmdline"
          );
        }
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    Fe(
      H,
      () => ({
        editor: T
      }),
      [T]
    ), P(() => {
      var e, n;
      O.current = !1, x.current = !1, S.current = {}, R.current.rejectAll("SpatioCAD editor remounted"), !j && typeof console < "u" && typeof console.info == "function" && console.info(He), N(null), (n = (e = y.current).onLoad) == null || n.call(e, T);
    }, [ue, j, T]), P(() => {
      const e = (n) => {
        var U, J, ve, xe, Ee, Me, Se, ke, Ce;
        const i = (U = _.current) == null ? void 0 : U.contentWindow;
        if (!i || n.source !== i || z.current !== "*" && n.origin !== z.current)
          return;
        const s = n.data;
        if (!s || typeof s != "object") return;
        const l = s, h = typeof l.type == "string" ? l.type : "";
        if (h === "cadcraft:auth-required" || h === "cadcraft:ready-for-auth") {
          we();
          return;
        }
        if (h === "cadcraft:ready") {
          if (O.current) return;
          O.current = !0, (async () => {
            var M, k, B, V;
            try {
              const d = y.current.options, A = oe(
                d == null ? void 0 : d.appearance,
                y.current.appearance
              ), D = {};
              if (A) {
                const { payload: Q, nextAppliedColors: Ae } = ce(
                  A,
                  S.current
                );
                S.current = Ae, Object.assign(D, Q);
              }
              if ((d == null ? void 0 : d.locale) !== void 0 && (D.interfaceLanguage = d.locale), (d == null ? void 0 : d.interfaceScale) !== void 0 && (D.interfaceScale = d.interfaceScale), (d == null ? void 0 : d.navigationMode) !== void 0 && (D.navigationMode = d.navigationMode), d && Object.assign(D, je(d)), Object.keys(D).length > 0 && await v(
                "cadcraft:exec",
                { command: "options", params: D },
                w,
                "initial options"
              ), d != null && d.workspaceProfile && await v(
                "cadcraft:exec",
                {
                  command: "ui.workspace.profile",
                  params: { profile: d.workspaceProfile }
                },
                w,
                "initial workspaceProfile"
              ), d != null && d.viewMode)
                try {
                  await v(
                    "cadcraft:exec",
                    {
                      command: "ui.view_mode",
                      params: { mode: d.viewMode }
                    },
                    w,
                    "initial viewMode"
                  );
                } catch {
                }
              if (d != null && d.panels) {
                const Q = ie(
                  d.panels
                );
                Object.keys(Q).length > 0 && await v(
                  "cadcraft:control",
                  { method: "ui.set", params: Q },
                  w,
                  "initial panels"
                );
              }
              d != null && d.projectUrl && await Z(d.projectUrl);
            } catch (d) {
              const A = d instanceof Error ? d : new Error(String(d));
              (k = (M = y.current).onError) == null || k.call(M, A);
            } finally {
              x.current = !0;
              const d = fe.current.splice(0);
              for (const A of d) A();
              (V = (B = y.current).onReady) == null || V.call(B, T);
            }
          })();
          return;
        }
        if (h === "cadcraft:result") {
          const M = typeof l.id == "string" ? l.id : "";
          if (M) {
            const { ok: k, result: B, error: V } = Xe(l);
            R.current.settle(M, k, B, V);
          }
          return;
        }
        if (h === "cadcraft:dirty" || h === "cadcraft:change") {
          (ve = (J = y.current).onChange) == null || ve.call(J, {
            dirty: !!l.dirty
          });
          return;
        }
        if (h === "cadcraft:opened" || h === "cadcraft:open") {
          const M = {
            name: typeof l.name == "string" ? l.name : "Drawing.dxf",
            inspect: l.inspect,
            shapes: l.shapes
          }, k = I.current.shift();
          k && (clearTimeout(k.timer), k.resolve(M)), (Ee = (xe = y.current).onOpen) == null || Ee.call(xe, M);
          return;
        }
        if (h === "cadcraft:save") {
          const M = typeof l.name == "string" ? l.name : "Drawing.dxf", k = Re(l.bytes);
          (Se = (Me = y.current).onSave) == null || Se.call(Me, { name: M, bytes: k });
          return;
        }
        if (h === "cadcraft:failed" || h === "cadcraft:error") {
          const M = typeof l.error == "string" ? l.error : typeof l.message == "string" ? l.message : "SpatioCAD engine error", k = new Error(M);
          (h === "cadcraft:failed" || !x.current || /ERR_LICENSE|license|apiKey|origin/i.test(M)) && N(M);
          const B = I.current.shift();
          B && (clearTimeout(B.timer), B.reject(k)), (Ce = (ke = y.current).onError) == null || Ce.call(ke, k);
        }
      };
      return window.addEventListener("message", e), () => {
        window.removeEventListener("message", e), R.current.rejectAll("SpatioCAD editor unmounted");
        for (const n of I.current.splice(0))
          clearTimeout(n.timer), n.reject(new Error("SpatioCAD editor unmounted"));
      };
    }, [T]);
    const he = oe(t == null ? void 0 : t.appearance, b), Oe = JSON.stringify(he ?? null);
    P(() => {
      x.current && ye(he).catch((e) => {
        var n, i;
        (i = (n = y.current).onError) == null || i.call(
          n,
          e instanceof Error ? e : new Error(String(e))
        );
      });
    }, [Oe]);
    const ee = de(t), Ie = JSON.stringify((t == null ? void 0 : t.features) ?? void 0);
    P(() => {
      if (!x.current) return;
      const e = {};
      (t == null ? void 0 : t.preset) !== void 0 && (e.preset = t.preset), ee !== void 0 && (e.accessMode = ee), (t == null ? void 0 : t.features) !== void 0 && (e.features = t.features), Object.keys(e).length !== 0 && v(
        "cadcraft:exec",
        { command: "options", params: e },
        w,
        "options(embed)"
      ).catch((n) => {
        var i, s;
        (s = (i = y.current).onError) == null || s.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [t == null ? void 0 : t.preset, ee, Ie]);
    const re = le(t);
    P(() => {
      !x.current || re === void 0 || v(
        "cadcraft:exec",
        { command: "options", params: { onboarding: re } },
        w,
        "options(onboarding)"
      ).catch((e) => {
        var n, i;
        (i = (n = y.current).onError) == null || i.call(
          n,
          e instanceof Error ? e : new Error(String(e))
        );
      });
    }, [re]), P(() => {
      !x.current || (t == null ? void 0 : t.country) === void 0 || v(
        "cadcraft:exec",
        { command: "options", params: { country: t.country } },
        w,
        "options(country)"
      ).catch((e) => {
        var n, i;
        (i = (n = y.current).onError) == null || i.call(
          n,
          e instanceof Error ? e : new Error(String(e))
        );
      });
    }, [t == null ? void 0 : t.country]), P(() => {
      !x.current || !(t != null && t.viewMode) || v(
        "cadcraft:exec",
        { command: "ui.view_mode", params: { mode: t.viewMode } },
        w,
        "ui.view_mode"
      ).catch(() => {
      });
    }, [t == null ? void 0 : t.viewMode]), P(() => {
      !x.current || !(t != null && t.workspaceProfile) || v(
        "cadcraft:exec",
        {
          command: "ui.workspace.profile",
          params: { profile: t.workspaceProfile }
        },
        w,
        "ui.workspace.profile"
      ).catch((e) => {
        var n, i;
        (i = (n = y.current).onError) == null || i.call(
          n,
          e instanceof Error ? e : new Error(String(e))
        );
      });
    }, [t == null ? void 0 : t.workspaceProfile]);
    const Te = JSON.stringify((t == null ? void 0 : t.panels) ?? null);
    P(() => {
      if (!x.current || !(t != null && t.panels)) return;
      const e = ie(t.panels);
      Object.keys(e).length !== 0 && v(
        "cadcraft:control",
        { method: "ui.set", params: e },
        w,
        "ui.set(panels)"
      ).catch((n) => {
        var i, s;
        (s = (i = y.current).onError) == null || s.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [Te]), P(() => {
      if (!x.current) return;
      const e = {};
      (t == null ? void 0 : t.interfaceScale) !== void 0 && (e.interfaceScale = t.interfaceScale), (t == null ? void 0 : t.navigationMode) !== void 0 && (e.navigationMode = t.navigationMode), Object.keys(e).length !== 0 && v(
        "cadcraft:exec",
        { command: "options", params: e },
        w,
        "options(scale/navigation)"
      ).catch((n) => {
        var i, s;
        (s = (i = y.current).onError) == null || s.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [t == null ? void 0 : t.interfaceScale, t == null ? void 0 : t.navigationMode]);
    const be = p(t == null ? void 0 : t.projectUrl);
    P(() => {
      const e = t == null ? void 0 : t.projectUrl;
      e !== be.current && (be.current = e, !(!x.current || !e) && Z(e).catch((n) => {
        var i, s;
        (s = (i = y.current).onError) == null || s.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      }));
    }, [t == null ? void 0 : t.projectUrl]);
    const te = typeof u == "number" ? `${u}px` : u;
    return /* @__PURE__ */ Pe(
      "div",
      {
        id: o,
        className: m,
        style: {
          position: "relative",
          display: "flex",
          flex: 1,
          width: "100%",
          height: "100%",
          minHeight: te,
          ...a
        },
        children: [
          /* @__PURE__ */ q(
            "iframe",
            {
              ref: _,
              id: o ? `${o}-iframe` : void 0,
              title: "SpatioCAD React BIM Editor",
              src: De,
              onLoad: we,
              "data-testid": "spatiocad-iframe",
              allow: "clipboard-read; clipboard-write",
              style: {
                flex: 1,
                width: "100%",
                height: "100%",
                minHeight: te,
                border: 0,
                display: "block"
              }
            }
          ),
          F && /* @__PURE__ */ q(
            "div",
            {
              role: "alert",
              "data-testid": "spatiocad-sdk-error",
              style: {
                position: "absolute",
                inset: 0,
                flex: 1,
                width: "100%",
                minHeight: te,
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
              children: /* @__PURE__ */ Pe(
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
                    /* @__PURE__ */ q(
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
                    /* @__PURE__ */ q(
                      "div",
                      {
                        style: {
                          fontSize: "13px",
                          lineHeight: 1.55,
                          color: "#cbd5e1",
                          marginBottom: "12px"
                        },
                        children: F
                      }
                    ),
                    /* @__PURE__ */ q(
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
), cr = [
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
  ne as APPEARANCE_COLOR_KEYS,
  X as APPEARANCE_COLOR_MAP,
  cr as BIM_EDITOR_PRESETS,
  nr as BimEditor,
  Ye as DEFAULT_CDN_BASE_URL,
  Ne as FEATURE_GROUP_KEYS,
  ar as GITHUB_PAGES_BASE_URL,
  He as KEYLESS_DEMO_INFO_MESSAGE,
  tr as MISSING_API_KEY_ERROR,
  Ge as PANEL_KEY_MAP,
  nr as SpatioCadBimEditor,
  ce as buildAppearanceOptionsPayload,
  je as buildEmbedOptionsPayload,
  ie as buildPanelsUiSetPayload,
  nr as default,
  oe as mergeAppearance,
  de as resolveAccessMode,
  Be as resolveApiKey,
  le as resolveOnboardingPolicy,
  qe as serializeFeaturesParam
};
