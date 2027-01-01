import type { CSSProperties } from 'react';
export type ThemeMode = 'dark' | 'light' | 'system';
export type ViewMode = '2d' | '3d' | 'render' | 'tour';
export type WorkspaceProfile = 'studio' | 'classic';
export type NavigationMode = 'auto' | 'touchpad' | 'mouse';
export type ExportFormat = 'dxf' | 'dwg' | 'glb' | 'svg' | 'png' | 'pdf';
export interface TourNode {
    id: string;
    roomId: string;
    label: string;
    areaM2?: number;
    levelId: string;
    posMm: [number, number];
    eyeHeightMm: number;
    defaultYawDeg: number;
    panoramas: Record<string, Record<string, {
        previewUrl: string;
        fullUrl: string;
    }>>;
    renderMeta?: {
        engine: 'gpu_pathtrace_oidn' | 'gpu_pathtrace' | 'cpu_fallback' | 'ai_360';
        spp: number;
        res: [number, number];
        seed?: number;
        stylePreset?: string;
    };
}
export interface TourLink {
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
}
export interface TourManifestV1 {
    schemaVersion: 'spatiocad.tour.v1';
    tourId: string;
    title: string;
    defaultNodeId: string;
    defaultVariantId: string;
    minimap: {
        svgUrl: string;
        worldBoundsMm: [number, number, number, number];
        levels: Array<{
            id: string;
            label: string;
            elevationMm: number;
        }>;
    };
    variants: Array<{
        id: string;
        label: string;
    }>;
    nodes: TourNode[];
    links: TourLink[];
}
/** Document mutation access mode: 'rw' (full authoring) or 'ro' (strict read-only viewer). */
export type AccessMode = 'rw' | 'ro';
/** First-run / Studio Profile onboarding wizard policy. */
export type OnboardingPolicy = 'auto' | 'force' | 'skip';
/** High-level embed presets configuring AccessMode, FeatureGroups, and initial viewMode. */
export type EmbedPreset = 'full' | 'floor-plan' | 'floor-plan-editor' | 'bim-viewer' | 'interior-configurator';
/** Coarse-grained functional capability groups (never individual buttons). */
export interface FeatureGroupsConfig {
    /** 2D architectural floor plan viewport */
    plan2d?: boolean;
    /** 3D BIM viewport, orbit/walk/pan handles, room switcher & roof visibility */
    view3d?: boolean;
    /** Photorealistic Render Studio & optics */
    render?: boolean;
    /** 360-degree virtual tour & Live Walkthrough mode */
    tour?: boolean;
    /** CAD & architectural authoring/modification tools & command line */
    drafting?: boolean;
    /** 3D furniture catalog & PBR material library */
    library?: boolean;
    /** Built-in AI Interior Agent chat & prompts */
    ai?: boolean;
    /** Project open/new/save/export menu, file tabs & sheets */
    projectIo?: boolean;
}
export type FeatureGroupKey = keyof FeatureGroupsConfig;
export interface AppearanceColors {
    /** Outer chrome / level-0 background (#rrggbb -> backgroundColor) */
    background?: string | null;
    /** Chrome strip / top bar background (#rrggbb -> chromeColor) */
    chrome?: string | null;
    /** Docked side panel background (#rrggbb -> panelColor) */
    panel?: string | null;
    /** Floating island / toolbar background (#rrggbb -> islandColor) */
    island?: string | null;
    /** Card / section surface (#rrggbb -> cardColor) */
    card?: string | null;
    /** Input / button control surface (#rrggbb -> controlColor) */
    control?: string | null;
    /** Hairline / divider border (#rrggbb -> borderColor) */
    border?: string | null;
    /** Primary UI text (#rrggbb -> textColor) */
    text?: string | null;
    /** Secondary / muted UI text (#rrggbb -> textDimColor) */
    textMuted?: string | null;
    /** Primary brand / active accent (#rrggbb -> accentColor) */
    accent?: string | null;
    /** Text rendered on accent surfaces (#rrggbb -> accentTextColor) */
    accentText?: string | null;
    /** 2D / 3D model viewport background (#rrggbb -> modelBackground) */
    canvas?: string | null;
    /** Paper layout sheet background (#rrggbb -> paperBackground) */
    paper?: string | null;
    /** Selection highlight color (#rrggbb -> selectionColor) */
    selection?: string | null;
    /** Minor CAD grid lines (#rrggbb -> gridMinorColor) */
    gridMinor?: string | null;
    /** Major CAD grid lines (#rrggbb -> gridMajorColor) */
    gridMajor?: string | null;
    /** Cursor crosshair lines (#rrggbb -> crosshairColor) */
    crosshair?: string | null;
    /** Vertex / entity grip handles (#rrggbb -> gripColor) */
    grip?: string | null;
    /** Object snap indicator markers (#rrggbb -> snapColor) */
    snap?: string | null;
}
export interface AppearanceConfig {
    theme?: ThemeMode;
    colors?: AppearanceColors;
}
export interface PanelsConfig {
    toolsets?: boolean;
    palettes?: boolean;
    toolbar?: boolean;
    fileTabs?: boolean;
    statusBar?: boolean;
    commandLine?: boolean;
    viewCube?: boolean;
    menuBar?: boolean;
}
export interface BimEditorOptions {
    /** Optional SpatioCAD developer SDK key (`sc_live_...`) from https://spatiocad.com/account. Omit for keyless Demo Version mode (watermarked); pass a valid key to remove watermarks. */
    apiKey?: string;
    /** Explicit opt-in to include apiKey in iframe URL query params for raw no-JS iframe embeds (default: false; uses postMessage handshake) */
    includeApiKeyInUrl?: boolean;
    /** URL path to directory containing SpatioCAD WASM runtime (default: './spatiocad/') */
    baseUrl?: string;
    /** Optional override for 3D/PBR assets URL (?assets=...) */
    assetsBaseUrl?: string;
    appearance?: AppearanceConfig;
    /** High-level use-case preset ('full' | 'floor-plan' | 'floor-plan-editor' | 'bim-viewer' | 'interior-configurator') */
    preset?: EmbedPreset | null;
    /** Document mutation access mode: 'rw' (read-write) or 'ro' (read-only viewer) */
    accessMode?: AccessMode;
    /** Boolean shorthand for accessMode ('ro' when true, 'rw' when false) */
    readOnly?: boolean;
    /** Onboarding wizard policy: 'auto' | 'force' | 'skip' (takes precedence over suppressOnboarding) */
    onboarding?: OnboardingPolicy;
    /** Enforced ISO-2 country code (195 countries, e.g. 'PL', 'DE', 'US', 'GB', 'FR', 'JP') */
    country?: string | null;
    /** Grouped functional capabilities (object, array of group names, comma-separated string, or null to reset) */
    features?: FeatureGroupsConfig | FeatureGroupKey[] | string | null;
    viewMode?: ViewMode;
    /** Enable interactive 3D Live Walkthrough mode (?walk=1 & cadcraft:init walk/walkMode) */
    walk?: boolean;
    /** Alias for walk: enable interactive 3D Live Walkthrough mode */
    walkMode?: boolean;
    /** URL to a TourManifestV1 JSON file for zero-WASM 360-degree playback */
    tourUrl?: string;
    /** Inline TourManifestV1 object for zero-WASM 360-degree playback */
    tourManifest?: TourManifestV1;
    /** Show or hide the 2D minimap inside the 360-degree tour player (default: true) */
    showMinimap?: boolean;
    /** Initial room/node ID to display in the 360-degree tour player */
    startNodeId?: string;
    /** Hide the internal view-mode switcher inside the WASM iframe (set automatically when tourUrl/tourManifest provides a unified tab bar) */
    hideViewModeSwitcher?: boolean;
    workspaceProfile?: WorkspaceProfile;
    locale?: string;
    interfaceScale?: number;
    navigationMode?: NavigationMode;
    panels?: PanelsConfig;
    /** Open built-in sample villa project on boot */
    sample?: boolean;
    /** URL of DXF/DWG file to load on boot */
    projectUrl?: string;
    /** Persist user prefs in browser localStorage (default: false for deterministic embed) */
    persist?: boolean;
    /** Suppress first-run onboarding wizard (default: true when onboarding is not set) */
    suppressOnboarding?: boolean;
    /** Force WebGL2 instead of WebGPU */
    webgl?: boolean;
}
export interface BimEditorInstance {
    setAppearance(appearance: AppearanceConfig): Promise<Record<string, unknown>>;
    updateOptions(options: Partial<BimEditorOptions>): Promise<Record<string, unknown>>;
    getOptions(): Promise<Record<string, unknown>>;
    inspect(): Promise<Record<string, unknown>>;
    loadDesign(input: {
        name: string;
        bytes: Uint8Array | ArrayBuffer;
    } | string): Promise<Record<string, unknown>>;
    loadSample(): Promise<unknown>;
    newDrawing(): Promise<unknown>;
    setViewMode(mode: ViewMode): Promise<unknown>;
    exportDesign(format?: ExportFormat): Promise<{
        name: string;
        bytes: Uint8Array;
    }>;
    screenshot(): Promise<{
        pngBase64: string;
        width: number;
        height: number;
    }>;
    exec(command: string, params?: Record<string, unknown>): Promise<unknown>;
    control(method: string, params?: Record<string, unknown>): Promise<unknown>;
    cmdline(text: string): Promise<unknown>;
}
export interface EditorRef {
    editor: BimEditorInstance | null;
}
export interface BimEditorProps {
    /** Optional SpatioCAD developer SDK key (`sc_live_...`) from https://spatiocad.com/account (overrides options.apiKey). Omit for keyless Demo Version mode (watermarked). */
    apiKey?: string;
    editorId?: string;
    style?: CSSProperties;
    className?: string;
    minHeight?: number | string;
    src?: string;
    options?: BimEditorOptions;
    /** Top-level appearance prop (merged over options.appearance) */
    appearance?: AppearanceConfig;
    /** Top-level viewMode convenience prop (overrides options.viewMode) */
    viewMode?: ViewMode;
    /** Top-level walk convenience prop (overrides options.walk) */
    walk?: boolean;
    /** Top-level walkMode convenience prop (overrides options.walkMode) */
    walkMode?: boolean;
    /** Top-level tourUrl convenience prop (overrides options.tourUrl) */
    tourUrl?: string;
    /** Top-level tourManifest convenience prop (overrides options.tourManifest) */
    tourManifest?: TourManifestV1;
    /** Top-level showMinimap convenience prop (overrides options.showMinimap) */
    showMinimap?: boolean;
    /** Top-level startNodeId convenience prop (overrides options.startNodeId) */
    startNodeId?: string;
    /** Top-level hideViewModeSwitcher convenience prop */
    hideViewModeSwitcher?: boolean;
    onLoad?: (editor: BimEditorInstance) => void;
    onReady?: (editor: BimEditorInstance) => void;
    onChange?: (event: {
        dirty: boolean;
    }) => void;
    onOpen?: (event: {
        name: string;
        inspect?: unknown;
        shapes?: unknown;
    }) => void;
    onSave?: (event: {
        name: string;
        bytes: Uint8Array;
    }) => void;
    onError?: (error: Error) => void;
}
//# sourceMappingURL=types.d.ts.map