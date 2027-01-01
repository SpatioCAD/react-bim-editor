import type { TourManifestV1 } from './types';
export interface MountedTourHandle {
    setShowMinimap(visible: boolean): void;
    setTheme(theme: 'dark' | 'light'): void;
    setDemoWatermark(visible: boolean): void;
    destroy(): void;
}
export declare function mountEmbeddedTourPlayer(container: HTMLElement, opts: {
    tourUrl?: string;
    manifest?: TourManifestV1;
    startNodeId?: string;
    showMinimap?: boolean;
    demoWatermark?: boolean;
    theme?: 'dark' | 'light';
    onReady?: () => void;
    onError?: (err: Error) => void;
}): MountedTourHandle;
//# sourceMappingURL=tourPlayerMount.d.ts.map