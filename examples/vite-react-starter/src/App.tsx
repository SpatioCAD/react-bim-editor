import { useRef, useState } from 'react';
import BimEditor, {
  type EditorRef,
  type EmbedPreset,
  type ThemeMode,
} from '@spatiocad/react-bim-editor';

// Optional SDK key from https://spatiocad.com/account to remove the Demo Version watermark.
// When omitted, SpatioCAD runs in keyless Demo Version mode across all domains.
const SPATIOCAD_API_KEY =
  (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_SPATIOCAD_API_KEY;

export function App() {
  const editorRef = useRef<EditorRef>(null);
  const [preset, setPreset] = useState<EmbedPreset>('bim-viewer');
  const [theme, setTheme] = useState<ThemeMode>('dark');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 14px',
          background: '#111520',
          borderBottom: '1px solid #263045',
        }}
      >
        <strong style={{ marginRight: 8 }}>SpatioCAD React Starter</strong>
        {(['floor-plan', 'bim-viewer', 'interior-configurator', 'full'] as const).map(
          (p) => (
            <button
              key={p}
              onClick={() => setPreset(p)}
              style={{
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid #334155',
                background: preset === p ? '#38bdf8' : '#1e293b',
                color: preset === p ? '#082f49' : '#f1f5f9',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {p}
            </button>
          ),
        )}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{
            marginLeft: 'auto',
            padding: '6px 10px',
            borderRadius: 6,
            border: '1px solid #334155',
            background: '#1e293b',
            color: '#f1f5f9',
            cursor: 'pointer',
          }}
        >
          Theme: {theme}
        </button>
      </header>

      <div style={{ flex: 1, minHeight: 0 }}>
        <BimEditor
          ref={editorRef}
          apiKey={SPATIOCAD_API_KEY}
          minHeight="100%"
          options={{
            preset,
            country: 'PL',
            onboarding: 'skip',
            sample: true,
          }}
          appearance={{
            theme,
            colors: {
              accent: '#38bdf8',
            },
          }}
          onError={(err) => console.error('SpatioCAD SDK error:', err)}
        />
      </div>
    </div>
  );
}
