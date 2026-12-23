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

function normalizeApiKey(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim();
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
  if (!apiKey && typeof console !== 'undefined' && typeof console.info === 'function') {
    console.info(KEYLESS_DEMO_INFO_MESSAGE);
  }

  const iframeUrl = buildEmbedUrl(options);
  const baseHref =
    typeof window !== 'undefined' && window.location?.href
      ? window.location.href
      : 'https://spatiocad.com/';
  const resolvedOrigin = new URL(iframeUrl, baseHref).origin;
  const targetOrigin =
    resolvedOrigin && resolvedOrigin !== 'null' ? resolvedOrigin : '*';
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

  function sendAuthHandshake() {
    if (!iframe.contentWindow) return;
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
    if (ev.source !== iframe.contentWindow) return;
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

  iframe.addEventListener('load', sendAuthHandshake);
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
      iframe.removeEventListener('load', sendAuthHandshake);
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
    apiKey: el.getAttribute('api-key') || undefined,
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
      try {
        this._instance = mount(this, readElementOptions(this));
      } catch {
        this._instance = null;
      }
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
  KEYLESS_DEMO_INFO_MESSAGE,
  MISSING_API_KEY_ERROR,
  SPATIOCAD_URLS,
  buildEmbedUrl,
  mount,
  registerWebComponents,
};
