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
  if (options.locale) sp.set('lang', options.locale);
  if (options.theme) sp.set('theme', options.theme);
  if (options.accentColor) sp.set('accentColor', options.accentColor);
  if (options.canvasColor) sp.set('modelBackground', options.canvasColor);
  if (options.panelColor) sp.set('panelColor', options.panelColor);
  if (options.backgroundColor) sp.set('backgroundColor', options.backgroundColor);
  if (options.webgl) sp.set('webgl', '1');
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

  const iframeUrl = buildEmbedUrl(options);
  const targetOrigin = new URL(iframeUrl).origin;
  const iframe = document.createElement('iframe');
  iframe.src = iframeUrl;
  iframe.title = options.title || 'SpatioCAD 2D/3D BIM Embed';
  iframe.allow = 'fullscreen; clipboard-read; clipboard-write';
  iframe.style.width = '100%';
  iframe.style.height =
    typeof options.minHeight === 'number'
      ? `${options.minHeight}px`
      : options.minHeight || '560px';
  iframe.style.border = '0';
  iframe.style.display = 'block';

  let reqSeq = 1;
  let readyFired = false;
  const pending = new Map();

  function onMessage(ev) {
    if (ev.source !== iframe.contentWindow) return;
    const data = ev.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'cadcraft:ready' && !readyFired) {
      readyFired = true;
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
  container.appendChild(iframe);

  function sendRpc(type, payload, label, timeoutMs = 30000) {
    return new Promise((resolve, reject) => {
      if (!iframe.contentWindow) {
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
    if (!iframe.contentWindow) {
      throw new Error('SpatioCAD iframe is not mounted');
    }
    const normalized =
      bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    iframe.contentWindow.postMessage(
      { type: 'cadcraft:open', name: name || 'Drawing.dxf', bytes: normalized },
      targetOrigin,
    );
  }

  return {
    iframe,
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
      return exec('ui.view_mode', { mode });
    },
    destroy() {
      window.removeEventListener('message', onMessage);
      for (const [, entry] of pending) {
        clearTimeout(entry.timer);
        entry.reject(new Error('SpatioCAD instance destroyed'));
      }
      pending.clear();
      iframe.remove();
    },
  };
}

function readElementOptions(el) {
  const boolAttr = (name) =>
    el.hasAttribute(name) && el.getAttribute(name) !== 'false';
  return {
    baseUrl: el.getAttribute('base-url') || undefined,
    projectUrl: el.getAttribute('project-url') || el.getAttribute('src') || undefined,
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
        'src',
        'project-url',
        'base-url',
        'sample',
        'preset',
        'access-mode',
        'mode',
        'read-only',
        'country',
        'view-mode',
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
    }

    get editor() {
      return this._instance;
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
      this._instance = mount(this, readElementOptions(this));
    }
  };

  for (const tagName of ['spatiocad-floorplan', 'spatiocad-editor']) {
    if (!window.customElements.get(tagName)) {
      window.customElements.define(
        tagName,
        class extends BaseClass {},
      );
    }
  }
}

registerWebComponents();

export default {
  DEFAULT_CDN_BASE_URL,
  GITHUB_PAGES_FALLBACK_URL,
  SPATIOCAD_URLS,
  buildEmbedUrl,
  mount,
  registerWebComponents,
};
