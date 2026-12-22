var $e = Object.defineProperty;
var We = (r, c, s) => c in r ? $e(r, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : r[c] = s;
var ne = (r, c, s) => We(r, typeof c != "symbol" ? c + "" : c, s);
import { jsxs as Ue, jsx as q } from "react/jsx-runtime";
import { forwardRef as Fe, useState as Ne, useRef as U, useMemo as Re, useImperativeHandle as ze, useEffect as j } from "react";
const qe = [
  "plan2d",
  "view3d",
  "render",
  "drafting",
  "library",
  "ai",
  "projectIo"
], _e = {
  plan2d: !0,
  view3d: !0,
  render: !0,
  drafting: !0,
  library: !0,
  ai: !0,
  projectIo: !0
};
function He(r) {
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
        features: { ..._e },
        viewMode: "2d"
      };
  }
}
function fe(r) {
  if ((r == null ? void 0 : r.accessMode) === "ro" || (r == null ? void 0 : r.accessMode) === "rw")
    return r.accessMode;
  if (typeof (r == null ? void 0 : r.readOnly) == "boolean")
    return r.readOnly ? "ro" : "rw";
}
function ue(r) {
  if ((r == null ? void 0 : r.onboarding) === "auto" || (r == null ? void 0 : r.onboarding) === "force" || (r == null ? void 0 : r.onboarding) === "skip")
    return r.onboarding;
  if (typeof (r == null ? void 0 : r.suppressOnboarding) == "boolean")
    return r.suppressOnboarding ? "skip" : "auto";
}
function Ge(r, c) {
  if (r === void 0) return;
  if (r === null) return "all";
  if (typeof r == "string") {
    const u = r.trim();
    return u.length > 0 ? u : "all";
  }
  if (Array.isArray(r))
    return r.length > 0 ? r.join(",") : "plan2d";
  const a = {
    ...c ? He(c).features : _e,
    ...r
  }, m = qe.filter((u) => a[u] !== !1);
  return m.length > 0 ? m.join(",") : "plan2d";
}
function pe(r) {
  const c = {};
  r.preset !== void 0 && (c.preset = r.preset);
  const s = fe(r);
  s !== void 0 && (c.accessMode = s);
  const a = ue(r);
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
}, ce = Object.keys(
  X
), Je = {
  toolsets: "showToolsets",
  palettes: "showPalettes",
  toolbar: "showToolbar",
  fileTabs: "showFileTabs",
  statusBar: "showStatusBar",
  commandLine: "showCommandLine",
  viewCube: "showViewcube",
  menuBar: "inWindowMenu"
};
function de(r, c) {
  if (!r && !c) return;
  const s = (c == null ? void 0 : c.theme) ?? (r == null ? void 0 : r.theme), m = (r == null ? void 0 : r.colors) !== void 0 || (c == null ? void 0 : c.colors) !== void 0 ? {
    ...(r == null ? void 0 : r.colors) ?? {},
    ...(c == null ? void 0 : c.colors) ?? {}
  } : void 0;
  return {
    ...s !== void 0 ? { theme: s } : {},
    ...m !== void 0 ? { colors: m } : {}
  };
}
function ie(r, c) {
  const s = {}, a = {};
  if (!r) {
    for (const u of ce)
      u in c && (s[X[u]] = null);
    return { payload: s, nextAppliedColors: a };
  }
  r.theme && (s.theme = r.theme);
  const m = r.colors;
  if (m !== void 0) {
    const u = Object.keys(m).length === 0;
    for (const E of ce) {
      const t = X[E], b = m[E];
      if (typeof b == "string" && b.trim().length > 0) {
        const f = b.trim();
        s[t] = f, a[E] = f;
      } else (b === null || E in c || u) && (s[t] = null);
    }
  } else
    for (const u of ce)
      u in c && (s[X[u]] = null);
  return { payload: s, nextAppliedColors: a };
}
function oe(r) {
  const c = {};
  for (const [s, a] of Object.entries(Je)) {
    const m = r[s];
    typeof m == "boolean" && (c[a] = m);
  }
  return c;
}
const se = "SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account";
function De(r, c) {
  const s = r ?? (c == null ? void 0 : c.apiKey);
  if (typeof s != "string") return;
  const a = s.trim();
  return a.length > 0 ? a : void 0;
}
const Ye = "https://spatiocad.com/embed/", ar = "https://spatiocad.github.io/react-bim-editor/spatiocad/";
function Ve(r) {
  var G, C, N, O, _, R;
  const { src: c, apiKey: s, options: a, appearance: m } = r, u = c ?? (a == null ? void 0 : a.baseUrl) ?? Ye;
  let E = u;
  if (!c) {
    const [S, T] = u.split("?"), x = S.endsWith(".html") ? S : S.endsWith("/") ? `${S}index.html` : `${S}/index.html`;
    E = T ? `${x}?${T}` : x;
  }
  const t = typeof window < "u" && ((G = window.location) != null && G.href) ? window.location.href : "http://localhost/", b = new URL(E, t), f = b.searchParams;
  f.set("host", "parent"), f.set("embed", "1"), f.set("persist", a != null && a.persist ? "1" : "0"), f.set("onboarding", ue(a) ?? "skip"), typeof window < "u" && ((C = window.location) != null && C.origin) && window.location.origin !== "null" && f.set("parentOrigin", window.location.origin);
  const L = De(s, a);
  (a == null ? void 0 : a.includeApiKeyInUrl) === !0 && L ? f.set("apiKey", L) : (f.delete("apiKey"), f.delete("apikey")), a != null && a.webgl && f.set("webgl", "1"), a != null && a.locale && f.set("lang", a.locale), a != null && a.assetsBaseUrl && f.set("assets", a.assetsBaseUrl), a != null && a.preset && f.set("preset", a.preset);
  const $ = fe(a);
  $ && f.set("accessMode", $), a != null && a.country && a.country.trim().length > 0 && f.set("country", a.country.trim());
  const W = Ge(a == null ? void 0 : a.features, a == null ? void 0 : a.preset);
  W && f.set("features", W);
  const g = de(a == null ? void 0 : a.appearance, m);
  g != null && g.theme && f.set("theme", g.theme), (N = g == null ? void 0 : g.colors) != null && N.canvas && f.set("modelBackground", g.colors.canvas), (O = g == null ? void 0 : g.colors) != null && O.accent && f.set("accentColor", g.colors.accent), (_ = g == null ? void 0 : g.colors) != null && _.panel && f.set("panelColor", g.colors.panel), (R = g == null ? void 0 : g.colors) != null && R.background && f.set("backgroundColor", g.colors.background), a != null && a.viewMode && f.set("viewMode", a.viewMode), a != null && a.workspaceProfile && f.set("profile", a.workspaceProfile), a != null && a.projectUrl ? (f.set("file", Oe(a.projectUrl)), f.delete("new"), f.delete("sample")) : a != null && a.sample ? (f.set("sample", "1"), f.delete("new")) : (f.set("new", "1"), f.delete("sample"));
  const F = b.origin && b.origin !== "null" ? b.origin : "*";
  return typeof window < "u" && b.origin === window.location.origin && !u.startsWith("http://") && !u.startsWith("https://") ? {
    iframeUrl: `${b.pathname}${b.search}${b.hash}`,
    targetOrigin: F
  } : {
    iframeUrl: b.toString(),
    targetOrigin: F
  };
}
function le(r) {
  const c = r.includes(",") ? r.split(",").pop() ?? "" : r, s = atob(c), a = new Uint8Array(s.length);
  for (let m = 0; m < s.length; m++)
    a[m] = s.charCodeAt(m);
  return a;
}
function Be(r) {
  return r instanceof Uint8Array ? r : r instanceof ArrayBuffer ? new Uint8Array(r) : ArrayBuffer.isView(r) ? new Uint8Array(r.buffer, r.byteOffset, r.byteLength) : typeof r == "string" ? le(r) : new Uint8Array(0);
}
function Oe(r) {
  var c;
  if (typeof window > "u" || !((c = window.location) != null && c.href))
    return r;
  try {
    return new URL(r, window.location.href).toString();
  } catch {
    return r;
  }
}
function Qe(r, c = "Drawing.dxf") {
  var s;
  try {
    const a = typeof window < "u" ? window.location.href : "http://localhost/", u = new URL(r, a).pathname.split("/").filter(Boolean).pop();
    return u ? decodeURIComponent(u) : c;
  } catch {
    const a = (s = r.split("/").pop()) == null ? void 0 : s.split("?")[0];
    return a ? decodeURIComponent(a) : c;
  }
}
class Xe {
  constructor() {
    ne(this, "seq", 0);
    ne(this, "pending", /* @__PURE__ */ new Map());
  }
  nextId() {
    return this.seq += 1, `sc_${Date.now().toString(36)}_${this.seq}`;
  }
  enqueue(c, s, a) {
    return new Promise((m, u) => {
      const E = setTimeout(() => {
        this.pending.delete(c), u(new Error(`SpatioCAD request timed out (${a}, id=${c})`));
      }, s);
      this.pending.set(c, { resolve: m, reject: u, timer: E });
    });
  }
  settle(c, s, a, m) {
    const u = this.pending.get(c);
    if (!u) return !1;
    if (clearTimeout(u.timer), this.pending.delete(c), s)
      u.resolve(a);
    else {
      const E = typeof m == "string" ? m : m instanceof Error ? m.message : JSON.stringify(m ?? "Unknown SpatioCAD error");
      u.reject(new Error(E));
    }
    return !0;
  }
  rejectAll(c) {
    for (const [s, a] of this.pending.entries())
      clearTimeout(a.timer), a.reject(new Error(c)), this.pending.delete(s);
  }
}
const w = 3e4, H = 6e4;
function Ze(r) {
  const c = r.ok !== !1, s = "result" in r ? r.result : r, a = "error" in r ? r.error : void 0;
  return { ok: c, result: s, error: a };
}
const nr = Fe(
  function({
    apiKey: c,
    editorId: s,
    style: a,
    className: m,
    minHeight: u = "600px",
    src: E,
    options: t,
    appearance: b,
    onLoad: f,
    onReady: L,
    onChange: $,
    onOpen: W,
    onSave: g,
    onError: F
  }, G) {
    const C = De(c, t), [N, O] = Ne(
      () => C ? null : se
    ), _ = U(null), R = U(
      new Xe()
    ), S = U({}), T = U(!1), x = U(!1), me = U([]), I = U([]), y = U({
      apiKey: C,
      options: t,
      appearance: b,
      onLoad: f,
      onReady: L,
      onChange: $,
      onOpen: W,
      onSave: g,
      onError: F
    });
    y.current = {
      apiKey: C,
      options: t,
      appearance: b,
      onLoad: f,
      onReady: L,
      onChange: $,
      onOpen: W,
      onSave: g,
      onError: F
    };
    const ge = JSON.stringify([
      C ?? null,
      E ?? null,
      (t == null ? void 0 : t.baseUrl) ?? null,
      !!(t != null && t.webgl),
      !!(t != null && t.persist),
      (t == null ? void 0 : t.locale) ?? null,
      (t == null ? void 0 : t.assetsBaseUrl) ?? null,
      !!(t != null && t.includeApiKeyInUrl)
    ]), { iframeUrl: Te, targetOrigin: we } = Re(() => Ve({
      src: E,
      apiKey: C,
      options: y.current.options,
      appearance: y.current.appearance
    }), [ge]), z = U(we);
    z.current = we;
    const ye = (e) => {
      var i;
      const n = (i = _.current) == null ? void 0 : i.contentWindow;
      if (!n)
        throw new Error("SpatioCAD iframe is not mounted");
      n.postMessage(e, z.current);
    }, he = () => {
      var o, l;
      const e = y.current.apiKey, n = (o = _.current) == null ? void 0 : o.contentWindow;
      if (!e || !n) return;
      const i = typeof window < "u" && ((l = window.location) != null && l.origin) && window.location.origin !== "null" ? window.location.origin : void 0;
      n.postMessage(
        {
          type: "cadcraft:auth-sdk",
          apiKey: e,
          ...i ? { origin: i } : {}
        },
        z.current
      );
    }, J = () => x.current ? Promise.resolve() : new Promise((e) => {
      me.current.push(e);
    }), v = (e, n, i, o) => {
      const l = R.current.nextId(), h = R.current.enqueue(l, i, o);
      try {
        ye({ ...n, type: e, id: l });
      } catch (p) {
        R.current.settle(
          l,
          !1,
          void 0,
          p instanceof Error ? p.message : String(p)
        );
      }
      return h;
    }, P = async (e, n, i, o) => (await J(), v(e, n, i, o)), be = async (e) => {
      const { payload: n, nextAppliedColors: i } = ie(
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
        const l = Oe(e), h = await fetch(l);
        if (!h.ok)
          throw new Error(
            `Failed to fetch design "${l}": HTTP ${h.status}`
          );
        i = new Uint8Array(await h.arrayBuffer()), n = Qe(l);
      } else
        n = e.name, i = Be(e.bytes);
      const o = new Promise(
        (l, h) => {
          const p = setTimeout(() => {
            I.current = I.current.filter((Y) => Y.timer !== p), l({ name: n });
          }, H);
          I.current.push({ resolve: l, reject: h, timer: p });
        }
      );
      return ye({
        type: "cadcraft:open",
        name: n,
        bytes: i
      }), o;
    }, K = Re(
      () => ({
        async setAppearance(e) {
          return await J(), be(e);
        },
        async updateOptions(e) {
          await J();
          const n = {};
          if (e.appearance !== void 0) {
            const { payload: o, nextAppliedColors: l } = ie(
              e.appearance,
              S.current
            );
            S.current = l, Object.assign(n, o);
          }
          e.locale !== void 0 && (n.interfaceLanguage = e.locale), e.interfaceScale !== void 0 && (n.interfaceScale = e.interfaceScale), e.navigationMode !== void 0 && (n.navigationMode = e.navigationMode), Object.assign(n, pe(e));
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
            const o = oe(e.panels);
            Object.keys(o).length > 0 && await v(
              "cadcraft:control",
              { method: "ui.set", params: o },
              w,
              "ui.set(panels)"
            );
          }
          return i;
        },
        async getOptions() {
          return await P(
            "cadcraft:exec",
            { command: "options", params: {} },
            w,
            "options(get)"
          ) ?? {};
        },
        async inspect() {
          return await P(
            "cadcraft:control",
            { method: "ui.inspect", params: {} },
            w,
            "ui.inspect"
          ) ?? {};
        },
        async loadDesign(e) {
          return await J(), Z(e);
        },
        async loadSample() {
          return P(
            "cadcraft:exec",
            { command: "ui.sample", params: {} },
            H,
            "ui.sample"
          );
        },
        async newDrawing() {
          return P(
            "cadcraft:exec",
            { command: "new", params: {} },
            w,
            "new"
          );
        },
        async setViewMode(e) {
          return P(
            "cadcraft:exec",
            { command: "ui.view_mode", params: { mode: e } },
            w,
            "ui.view_mode"
          );
        },
        async exportDesign(e = "dxf") {
          if (e === "glb") {
            const o = await P(
              "cadcraft:exec",
              {
                command: "spatio.export.glb",
                params: { returnBase64: !0 }
              },
              H,
              "spatio.export.glb"
            ), l = typeof (o == null ? void 0 : o.glbBase64) == "string" ? o.glbBase64 : typeof (o == null ? void 0 : o.data) == "string" ? o.data : "";
            if (!l)
              throw new Error("GLB export returned no base64 payload");
            return {
              name: typeof (o == null ? void 0 : o.name) == "string" ? o.name : "model.glb",
              bytes: le(l)
            };
          }
          const n = await P(
            "cadcraft:exec",
            { command: "export", params: { format: e } },
            H,
            `export(${e})`
          ), i = typeof (n == null ? void 0 : n.data) == "string" ? n.data : "";
          if (!i)
            throw new Error(`Export (${e}) returned no base64 payload`);
          return {
            name: typeof (n == null ? void 0 : n.name) == "string" ? n.name : `drawing.${e}`,
            bytes: le(i)
          };
        },
        async screenshot() {
          const e = await P(
            "cadcraft:control",
            { method: "ui.screenshot", params: {} },
            H,
            "ui.screenshot"
          );
          return {
            pngBase64: typeof (e == null ? void 0 : e.pngBase64) == "string" ? e.pngBase64 : "",
            width: typeof (e == null ? void 0 : e.width) == "number" ? e.width : 0,
            height: typeof (e == null ? void 0 : e.height) == "number" ? e.height : 0
          };
        },
        async exec(e, n = {}) {
          return P(
            "cadcraft:exec",
            { command: e, params: n },
            w,
            e
          );
        },
        async control(e, n = {}) {
          return P(
            "cadcraft:control",
            { method: e, params: n },
            w,
            e
          );
        },
        async cmdline(e) {
          return P(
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
    ze(
      G,
      () => ({
        editor: K
      }),
      [K]
    ), j(() => {
      var e, n, i, o;
      if (T.current = !1, x.current = !1, S.current = {}, R.current.rejectAll("SpatioCAD editor remounted"), !C) {
        O(se), (n = (e = y.current).onError) == null || n.call(e, new Error(se));
        return;
      }
      O(null), (o = (i = y.current).onLoad) == null || o.call(i, K);
    }, [ge, C, K]), j(() => {
      const e = (n) => {
        var p, Y, Ee, Me, Se, ke, Ce, Pe, je;
        const i = (p = _.current) == null ? void 0 : p.contentWindow;
        if (!i || n.source !== i || z.current !== "*" && n.origin !== z.current)
          return;
        const o = n.data;
        if (!o || typeof o != "object") return;
        const l = o, h = typeof l.type == "string" ? l.type : "";
        if (h === "cadcraft:auth-required" || h === "cadcraft:ready-for-auth") {
          he();
          return;
        }
        if (h === "cadcraft:ready") {
          if (T.current) return;
          T.current = !0, (async () => {
            var M, k, B, V;
            try {
              const d = y.current.options, A = de(
                d == null ? void 0 : d.appearance,
                y.current.appearance
              ), D = {};
              if (A) {
                const { payload: Q, nextAppliedColors: Le } = ie(
                  A,
                  S.current
                );
                S.current = Le, Object.assign(D, Q);
              }
              if ((d == null ? void 0 : d.locale) !== void 0 && (D.interfaceLanguage = d.locale), (d == null ? void 0 : d.interfaceScale) !== void 0 && (D.interfaceScale = d.interfaceScale), (d == null ? void 0 : d.navigationMode) !== void 0 && (D.navigationMode = d.navigationMode), d && Object.assign(D, pe(d)), Object.keys(D).length > 0 && await v(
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
                const Q = oe(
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
              const d = me.current.splice(0);
              for (const A of d) A();
              (V = (B = y.current).onReady) == null || V.call(B, K);
            }
          })();
          return;
        }
        if (h === "cadcraft:result") {
          const M = typeof l.id == "string" ? l.id : "";
          if (M) {
            const { ok: k, result: B, error: V } = Ze(l);
            R.current.settle(M, k, B, V);
          }
          return;
        }
        if (h === "cadcraft:dirty" || h === "cadcraft:change") {
          (Ee = (Y = y.current).onChange) == null || Ee.call(Y, {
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
          k && (clearTimeout(k.timer), k.resolve(M)), (Se = (Me = y.current).onOpen) == null || Se.call(Me, M);
          return;
        }
        if (h === "cadcraft:save") {
          const M = typeof l.name == "string" ? l.name : "Drawing.dxf", k = Be(l.bytes);
          (Ce = (ke = y.current).onSave) == null || Ce.call(ke, { name: M, bytes: k });
          return;
        }
        if (h === "cadcraft:failed" || h === "cadcraft:error") {
          const M = typeof l.error == "string" ? l.error : typeof l.message == "string" ? l.message : "SpatioCAD engine error", k = new Error(M);
          (h === "cadcraft:failed" || !x.current || /ERR_LICENSE|license|apiKey|origin/i.test(M)) && O(M);
          const B = I.current.shift();
          B && (clearTimeout(B.timer), B.reject(k)), (je = (Pe = y.current).onError) == null || je.call(Pe, k);
        }
      };
      return window.addEventListener("message", e), () => {
        window.removeEventListener("message", e), R.current.rejectAll("SpatioCAD editor unmounted");
        for (const n of I.current.splice(0))
          clearTimeout(n.timer), n.reject(new Error("SpatioCAD editor unmounted"));
      };
    }, [K]);
    const ve = de(t == null ? void 0 : t.appearance, b), Ie = JSON.stringify(ve ?? null);
    j(() => {
      x.current && be(ve).catch((e) => {
        var n, i;
        (i = (n = y.current).onError) == null || i.call(
          n,
          e instanceof Error ? e : new Error(String(e))
        );
      });
    }, [Ie]);
    const ee = fe(t), Ke = JSON.stringify((t == null ? void 0 : t.features) ?? void 0);
    j(() => {
      if (!x.current) return;
      const e = {};
      (t == null ? void 0 : t.preset) !== void 0 && (e.preset = t.preset), ee !== void 0 && (e.accessMode = ee), (t == null ? void 0 : t.features) !== void 0 && (e.features = t.features), Object.keys(e).length !== 0 && v(
        "cadcraft:exec",
        { command: "options", params: e },
        w,
        "options(embed)"
      ).catch((n) => {
        var i, o;
        (o = (i = y.current).onError) == null || o.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [t == null ? void 0 : t.preset, ee, Ke]);
    const re = ue(t);
    j(() => {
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
    }, [re]), j(() => {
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
    }, [t == null ? void 0 : t.country]), j(() => {
      !x.current || !(t != null && t.viewMode) || v(
        "cadcraft:exec",
        { command: "ui.view_mode", params: { mode: t.viewMode } },
        w,
        "ui.view_mode"
      ).catch(() => {
      });
    }, [t == null ? void 0 : t.viewMode]), j(() => {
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
    const Ae = JSON.stringify((t == null ? void 0 : t.panels) ?? null);
    j(() => {
      if (!x.current || !(t != null && t.panels)) return;
      const e = oe(t.panels);
      Object.keys(e).length !== 0 && v(
        "cadcraft:control",
        { method: "ui.set", params: e },
        w,
        "ui.set(panels)"
      ).catch((n) => {
        var i, o;
        (o = (i = y.current).onError) == null || o.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [Ae]), j(() => {
      if (!x.current) return;
      const e = {};
      (t == null ? void 0 : t.interfaceScale) !== void 0 && (e.interfaceScale = t.interfaceScale), (t == null ? void 0 : t.navigationMode) !== void 0 && (e.navigationMode = t.navigationMode), Object.keys(e).length !== 0 && v(
        "cadcraft:exec",
        { command: "options", params: e },
        w,
        "options(scale/navigation)"
      ).catch((n) => {
        var i, o;
        (o = (i = y.current).onError) == null || o.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      });
    }, [t == null ? void 0 : t.interfaceScale, t == null ? void 0 : t.navigationMode]);
    const xe = U(t == null ? void 0 : t.projectUrl);
    j(() => {
      const e = t == null ? void 0 : t.projectUrl;
      e !== xe.current && (xe.current = e, !(!x.current || !e) && Z(e).catch((n) => {
        var i, o;
        (o = (i = y.current).onError) == null || o.call(
          i,
          n instanceof Error ? n : new Error(String(n))
        );
      }));
    }, [t == null ? void 0 : t.projectUrl]);
    const te = typeof u == "number" ? `${u}px` : u, ae = !C;
    return /* @__PURE__ */ Ue(
      "div",
      {
        id: s,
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
          !ae && /* @__PURE__ */ q(
            "iframe",
            {
              ref: _,
              id: s ? `${s}-iframe` : void 0,
              title: "SpatioCAD React BIM Editor",
              src: Te,
              onLoad: he,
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
          N && /* @__PURE__ */ q(
            "div",
            {
              role: "alert",
              "data-testid": "spatiocad-sdk-error",
              style: {
                position: ae ? "relative" : "absolute",
                inset: ae ? void 0 : 0,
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
              children: /* @__PURE__ */ Ue(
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
                        children: N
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
  ce as APPEARANCE_COLOR_KEYS,
  X as APPEARANCE_COLOR_MAP,
  cr as BIM_EDITOR_PRESETS,
  nr as BimEditor,
  Ye as DEFAULT_CDN_BASE_URL,
  qe as FEATURE_GROUP_KEYS,
  ar as GITHUB_PAGES_BASE_URL,
  se as MISSING_API_KEY_ERROR,
  Je as PANEL_KEY_MAP,
  nr as SpatioCadBimEditor,
  ie as buildAppearanceOptionsPayload,
  pe as buildEmbedOptionsPayload,
  oe as buildPanelsUiSetPayload,
  nr as default,
  de as mergeAppearance,
  fe as resolveAccessMode,
  De as resolveApiKey,
  ue as resolveOnboardingPolicy,
  Ge as serializeFeaturesParam
};
