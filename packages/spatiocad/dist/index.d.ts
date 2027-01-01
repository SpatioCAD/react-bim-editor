export type EmbedPreset =
  | 'full'
  | 'floor-plan'
  | 'floor-plan-editor'
  | 'bim-viewer'
  | 'interior-configurator';

export type AccessMode = 'rw' | 'ro';
export type ViewMode = '2d' | '3d' | 'render' | 'tour';
export type OnboardingPolicy = 'skip' | 'auto' | 'force';
export type FeatureGroupKey =
  | 'plan2d'
  | 'view3d'
  | 'render'
  | 'tour'
  | 'drafting'
  | 'library'
  | 'ai'
  | 'projectIo';

export interface TourManifestV1 {
  schemaVersion: 'spatiocad.tour.v1';
  tourId: string;
  title: string;
  defaultNodeId: string;
  defaultVariantId: string;
  minimap: {
    svgUrl: string;
    worldBoundsMm: [number, number, number, number];
    levels: Array<{ id: string; label: string; elevationMm: number }>;
  };
  variants: Array<{ id: string; label: string }>;
  nodes: Array<{
    id: string;
    roomId: string;
    label: string;
    areaM2?: number;
    levelId: string;
    posMm: [number, number];
    eyeHeightMm: number;
    defaultYawDeg: number;
    panoramas: Record<
      string,
      Record<string, { previewUrl: string; fullUrl: string }>
    >;
    renderMeta?: {
      engine: 'gpu_pathtrace_oidn' | 'gpu_pathtrace' | 'cpu_fallback' | 'ai_360';
      spp: number;
      res: [number, number];
      seed?: number;
      stylePreset?: string;
    };
  }>;
  links: Array<{
    id: string;
    fromNodeId: string;
    toNodeId: string;
    kind: 'door' | 'waypoint';
    doorHandle?: string;
    doorWorldPosMm?: [number, number];
    azimuthDeg: number;
    pitchDeg: number;
    arrivalYawDeg: number;
    transitionMs: number;
  }>;
}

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
  features?: FeatureGroupKey[] | Record<string, boolean> | string;
  viewMode?: ViewMode;
  /** Enable interactive 3D Live Walkthrough mode (?walk=1 & cadcraft:init walk/walkMode) */
  walk?: boolean;
  /** Alias for walk: enable interactive 3D Live Walkthrough mode */
  walkMode?: boolean;
  tourUrl?: string;
  tourManifest?: TourManifestV1;
  showMinimap?: boolean;
  startNodeId?: string;
  hideViewModeSwitcher?: boolean;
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
  readonly iframe: HTMLIFrameElement | null;
  readonly tourPlayer: unknown | null;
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
