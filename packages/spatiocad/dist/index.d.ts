export type EmbedPreset =
  | 'full'
  | 'floor-plan'
  | 'floor-plan-editor'
  | 'bim-viewer'
  | 'interior-configurator';

export type AccessMode = 'rw' | 'ro';
export type ViewMode = '2d' | '3d' | 'render';
export type OnboardingPolicy = 'skip' | 'auto' | 'force';
export type FeatureGroupKey =
  | 'plan2d'
  | 'view3d'
  | 'render'
  | 'drafting'
  | 'library'
  | 'ai'
  | 'projectIo';

export interface SpatioCadEmbedOptions {
  /** Optional SpatioCAD developer SDK key (`sc_live_...`) from https://spatiocad.com/account. Omit for keyless Demo Version mode (watermarked); pass a valid key to remove watermarks. */
  apiKey?: string;
  /** Explicit opt-in to include apiKey in iframe URL query params for raw no-JS iframes (default: false) */
  includeApiKeyInUrl?: boolean;
  baseUrl?: string;
  projectUrl?: string;
  sample?: boolean;
  preset?: EmbedPreset;
  accessMode?: AccessMode;
  readOnly?: boolean;
  country?: string;
  onboarding?: OnboardingPolicy;
  features?: FeatureGroupKey[] | string;
  viewMode?: ViewMode;
  locale?: string;
  theme?: 'dark' | 'light' | 'system';
  accentColor?: string;
  canvasColor?: string;
  panelColor?: string;
  backgroundColor?: string;
  webgl?: boolean;
  persist?: boolean;
  minHeight?: number | string;
  title?: string;
  onReady?: () => void;
  onError?: (error: Error) => void;
}

export interface SpatioCadMountedInstance {
  iframe: HTMLIFrameElement;
  sendControl(
    method: string,
    params?: Record<string, unknown>,
    timeoutMs?: number,
  ): Promise<unknown>;
  exec(
    command: string,
    params?: Record<string, unknown>,
    timeoutMs?: number,
  ): Promise<unknown>;
  openBytes(name: string, bytes: Uint8Array | ArrayBuffer): void;
  setEmbedConfig(config: Record<string, unknown>): Promise<unknown>;
  setAccessMode(mode: AccessMode): Promise<unknown>;
  setViewMode(mode: ViewMode): Promise<unknown>;
  destroy(): void;
}

export declare const DEFAULT_CDN_BASE_URL: string;
export declare const GITHUB_PAGES_FALLBACK_URL: string;
export declare const KEYLESS_DEMO_INFO_MESSAGE: string;
/** @deprecated Keyless Demo Version mode is now supported; kept for backwards compatibility. */
export declare const MISSING_API_KEY_ERROR: string;
export declare const SPATIOCAD_URLS: Readonly<{
  home: string;
  homePl: string;
  studio: string;
  embed: string;
  catalog: string;
  mcp: string;
  mcpEndpoint: string;
  manufacturers: string;
  services: string;
  pricing: string;
  reactDemo: string;
  chromeExtension: string;
  github: string;
  llmsTxt: string;
}>;

export declare function buildEmbedUrl(options?: SpatioCadEmbedOptions): string;
export declare function mount(
  target: string | HTMLElement,
  options?: SpatioCadEmbedOptions,
): SpatioCadMountedInstance;
export declare function registerWebComponents(): void;
