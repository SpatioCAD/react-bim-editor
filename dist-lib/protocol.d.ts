import type { AccessMode, AppearanceColors, AppearanceConfig, BimEditorOptions, EmbedPreset, FeatureGroupKey, FeatureGroupsConfig, OnboardingPolicy, PanelsConfig, ViewMode } from './types';
export type AppearanceColorKey = keyof AppearanceColors;
export type AppliedColorsMap = Partial<Record<AppearanceColorKey, string>>;
export declare const FEATURE_GROUP_KEYS: FeatureGroupKey[];
export declare const ALL_FEATURES_ENABLED: Required<FeatureGroupsConfig>;
export declare function getEmbedPresetDefaults(preset: EmbedPreset): {
    accessMode: AccessMode;
    features: Required<FeatureGroupsConfig>;
    viewMode: ViewMode;
};
export declare function resolveAccessMode(options?: Pick<BimEditorOptions, 'accessMode' | 'readOnly'>): AccessMode | undefined;
export declare function resolveOnboardingPolicy(options?: Pick<BimEditorOptions, 'onboarding' | 'suppressOnboarding'>): OnboardingPolicy | undefined;
export declare function serializeFeaturesParam(features: BimEditorOptions['features'], preset?: EmbedPreset | null): string | undefined;
export declare function buildEmbedOptionsPayload(partial: Partial<BimEditorOptions>): Record<string, unknown>;
export declare function resolveEnabledViewTabs(options?: Pick<BimEditorOptions, 'features' | 'preset' | 'tourUrl' | 'tourManifest'>): Array<{
    id: ViewMode;
    label: string;
}>;
export declare const APPEARANCE_COLOR_MAP: Record<AppearanceColorKey, string>;
export declare const APPEARANCE_COLOR_KEYS: AppearanceColorKey[];
export declare const PANEL_KEY_MAP: Record<keyof PanelsConfig, string>;
export declare function mergeAppearance(optionsAppearance?: AppearanceConfig, propAppearance?: AppearanceConfig): AppearanceConfig | undefined;
export declare function buildAppearanceOptionsPayload(appearance: AppearanceConfig | undefined, prevAppliedColors: AppliedColorsMap): {
    payload: Record<string, unknown>;
    nextAppliedColors: AppliedColorsMap;
};
export declare function buildPanelsUiSetPayload(panels: PanelsConfig): Record<string, boolean>;
/** @deprecated Keyless Demo Version mode is now supported; kept for backwards compatibility. */
export declare const MISSING_API_KEY_ERROR = "SpatioCAD SDK apiKey is required. Get a key at https://spatiocad.com/account";
export declare const KEYLESS_DEMO_INFO_MESSAGE = "[SpatioCAD] Running in keyless Demo Version mode (bottom-right & export/print watermark active). Get a license key to remove watermarks: https://spatiocad.com/account";
export declare function resolveApiKey(propsApiKey?: string, options?: Pick<BimEditorOptions, 'apiKey'>): string | undefined;
export declare const DEFAULT_CDN_BASE_URL = "https://spatiocad.com/embed/";
export declare const GITHUB_PAGES_BASE_URL = "https://spatiocad.github.io/react-bim-editor/spatiocad/";
export declare function resolveBootUrlAndOrigin(params: {
    src?: string;
    apiKey?: string;
    options?: BimEditorOptions;
    appearance?: AppearanceConfig;
}): {
    iframeUrl: string;
    targetOrigin: string;
};
export declare function decodeBase64ToBytes(base64: string): Uint8Array;
export declare function toUint8Array(data: unknown): Uint8Array;
export declare function resolveProjectUrl(projectUrl: string): string;
export declare function filenameFromUrl(urlString: string, fallback?: string): string;
export interface PendingRequest {
    resolve: (value: unknown) => void;
    reject: (reason: Error) => void;
    timer: ReturnType<typeof setTimeout>;
}
export declare class PostMessageCorrelationQueue {
    private seq;
    private pending;
    nextId(): string;
    enqueue(id: string, timeoutMs: number, label: string): Promise<unknown>;
    settle(id: string, ok: boolean, result: unknown, error?: unknown): boolean;
    rejectAll(reason: string): void;
}
//# sourceMappingURL=protocol.d.ts.map