export const OS_CONFIG_STORAGE_KEY = 'otellia-os-ui-config-v1';

export const GLASS_PRESETS = [
  {
    id: 'spec',
    label: '仕様標準',
    blur: 22,
    lightAlpha: 0.78,
    darkAlpha: 0.80,
    saturate: 165,
    specular: 0.94,
    shadowScale: 1,
  },
  {
    id: 'airy',
    label: 'クリア（弱）',
    blur: 14,
    lightAlpha: 0.58,
    darkAlpha: 0.62,
    saturate: 185,
    specular: 0.86,
    shadowScale: 0.85,
  },
  {
    id: 'frosted',
    label: 'フロスト（強）',
    blur: 32,
    lightAlpha: 0.86,
    darkAlpha: 0.88,
    saturate: 140,
    specular: 1.0,
    shadowScale: 1.15,
  },
  {
    id: 'solid-ish',
    label: 'マット寄り',
    blur: 8,
    lightAlpha: 0.94,
    darkAlpha: 0.94,
    saturate: 110,
    specular: 0.55,
    shadowScale: 0.75,
  },
];

export const PALETTE_PRESETS = [
  {
    id: 'ice-gray',
    label: 'アイスグレー（仕様標準）',
    light: {
      bg: '#eef1f5',
      surface1: '#ffffff',
      surface2: '#f4f6fa',
      surface3: '#e5e9f0',
      ink1: '#111318',
      ink2: '#525b6b',
      ink3: '#8b95a5',
      activeBg: '#14161a',
      activeInk: '#ffffff',
      glassRgb: '255, 255, 255',
    },
    dark: {
      bg: '#0e1014',
      surface1: '#171a21',
      surface2: '#1f232c',
      surface3: '#2a303c',
      ink1: '#f3f5f9',
      ink2: '#9ea7b6',
      ink3: '#6c7484',
      activeBg: '#f3f5f9',
      activeInk: '#0e1014',
      glassRgb: '23, 26, 33',
    },
  },
  {
    id: 'apple-neutral',
    label: 'ピュアニュートラル',
    light: {
      bg: '#f2f2f7',
      surface1: '#ffffff',
      surface2: '#f5f5f7',
      surface3: '#e5e5ea',
      ink1: '#1c1c1e',
      ink2: '#636366',
      ink3: '#8e8e93',
      activeBg: '#1c1c1e',
      activeInk: '#ffffff',
      glassRgb: '255, 255, 255',
    },
    dark: {
      bg: '#000000',
      surface1: '#161618',
      surface2: '#1f1f22',
      surface3: '#2c2c2e',
      ink1: '#f5f5f7',
      ink2: '#a1a1a6',
      ink3: '#6e6e73',
      activeBg: '#f5f5f7',
      activeInk: '#000000',
      glassRgb: '28, 28, 30',
    },
  },
  {
    id: 'warm-stone',
    label: 'ウォームストーン',
    light: {
      bg: '#f3f2ee',
      surface1: '#ffffff',
      surface2: '#f7f6f2',
      surface3: '#e8e6df',
      ink1: '#191815',
      ink2: '#5c5951',
      ink3: '#8f8b81',
      activeBg: '#191815',
      activeInk: '#ffffff',
      glassRgb: '255, 254, 251',
    },
    dark: {
      bg: '#121110',
      surface1: '#1b1a18',
      surface2: '#242320',
      surface3: '#302e2a',
      ink1: '#f4f2ec',
      ink2: '#a8a49a',
      ink3: '#736f67',
      activeBg: '#f4f2ec',
      activeInk: '#121110',
      glassRgb: '29, 28, 26',
    },
  },
  {
    id: 'otellia-slate',
    label: 'スレート微青（OTELLIA系）',
    light: {
      bg: '#e9eff6',
      surface1: '#ffffff',
      surface2: '#f2f6fb',
      surface3: '#dde6f1',
      ink1: '#0f172a',
      ink2: '#475569',
      ink3: '#7c8ba1',
      activeBg: '#0f172a',
      activeInk: '#ffffff',
      glassRgb: '250, 252, 255',
    },
    dark: {
      bg: '#0f131b',
      surface1: '#171d28',
      surface2: '#1f2736',
      surface3: '#2b3548',
      ink1: '#eef3f9',
      ink2: '#98a6bc',
      ink3: '#64748b',
      activeBg: '#eef3f9',
      activeInk: '#0f131b',
      glassRgb: '23, 29, 40',
    },
  },
  {
    id: 'graphite-ink',
    label: 'グラファイト高コントラスト',
    light: {
      bg: '#e6e8ec',
      surface1: '#fbfcfd',
      surface2: '#eff1f4',
      surface3: '#dcdfe6',
      ink1: '#0b0d11',
      ink2: '#49505d',
      ink3: '#7c8492',
      activeBg: '#0b0d11',
      activeInk: '#ffffff',
      glassRgb: '251, 252, 253',
    },
    dark: {
      bg: '#0a0b0e',
      surface1: '#14161b',
      surface2: '#1c1f26',
      surface3: '#262b34',
      ink1: '#f8fafc',
      ink2: '#a2aab8',
      ink3: '#697282',
      activeBg: '#ffffff',
      activeInk: '#0a0b0e',
      glassRgb: '20, 22, 27',
    },
  },
];

export function createDefaultOsConfig() {
  const baseGlass = GLASS_PRESETS[0];
  const basePalette = PALETTE_PRESETS[0];
  return {
    paletteId: basePalette.id,
    glassPresetId: baseGlass.id,
    iconStyle: 'line', // 'line' (仕様書27px stroke-width:2) | 'otellia' (既存白黒の大地SVG)
    radiusOuter: 24,
    radiusInner: 16,
    radiusCtrl: 12,
    glass: {
      blur: baseGlass.blur,
      lightAlpha: baseGlass.lightAlpha,
      darkAlpha: baseGlass.darkAlpha,
      saturate: baseGlass.saturate,
      specular: baseGlass.specular,
      shadowScale: baseGlass.shadowScale,
    },
    colors: {
      light: { ...basePalette.light },
      dark: { ...basePalette.dark },
    },
  };
}

export function normalizeOsConfig(raw) {
  const def = createDefaultOsConfig();
  if (!raw || typeof raw !== 'object') return def;
  return {
    paletteId: typeof raw.paletteId === 'string' ? raw.paletteId : def.paletteId,
    glassPresetId:
      typeof raw.glassPresetId === 'string' ? raw.glassPresetId : def.glassPresetId,
    iconStyle: raw.iconStyle === 'otellia' ? 'otellia' : 'line',
    radiusOuter: Number.isFinite(Number(raw.radiusOuter))
      ? Number(raw.radiusOuter)
      : def.radiusOuter,
    radiusInner: Number.isFinite(Number(raw.radiusInner))
      ? Number(raw.radiusInner)
      : def.radiusInner,
    radiusCtrl: Number.isFinite(Number(raw.radiusCtrl))
      ? Number(raw.radiusCtrl)
      : def.radiusCtrl,
    glass: {
      ...def.glass,
      ...(raw.glass && typeof raw.glass === 'object' ? raw.glass : {}),
    },
    colors: {
      light: {
        ...def.colors.light,
        ...(raw.colors?.light && typeof raw.colors.light === 'object'
          ? raw.colors.light
          : {}),
      },
      dark: {
        ...def.colors.dark,
        ...(raw.colors?.dark && typeof raw.colors.dark === 'object'
          ? raw.colors.dark
          : {}),
      },
    },
  };
}

export function osConfigToStyleVars(config, isDark) {
  const palette = isDark ? config.colors.dark : config.colors.light;
  const g = config.glass;
  const alpha = isDark ? g.darkAlpha : g.lightAlpha;
  const blur = `${g.blur}px`;
  const sat = `${g.saturate}%`;
  const spec = Math.max(0, Math.min(1, Number(g.specular ?? 0.94)));
  const sh = Math.max(0, Math.min(2, Number(g.shadowScale ?? 1)));

  const glassBg = `rgba(${palette.glassRgb || (isDark ? '23, 26, 33' : '255, 255, 255')}, ${Number(alpha).toFixed(2)})`;
  const glassBorder = isDark
    ? `rgba(255, 255, 255, ${(0.14 * spec).toFixed(3)})`
    : `rgba(255, 255, 255, ${Math.min(1, spec).toFixed(3)})`;
  const glassShadow = isDark
    ? `0 ${Math.round(14 * sh)}px ${Math.round(36 * sh)}px rgba(0, 0, 0, ${(0.46 * Math.min(1.3, sh)).toFixed(2)}), inset 0 1px 0 rgba(255, 255, 255, ${(0.15 * spec).toFixed(3)})`
    : `0 ${Math.round(10 * sh)}px ${Math.round(28 * sh)}px rgba(15, 23, 42, ${(0.09 * Math.min(1.5, sh)).toFixed(3)}), inset 0 1px 0 rgba(255, 255, 255, ${Math.min(1, spec).toFixed(2)})`;

  return {
    '--bg': palette.bg,
    '--surface-1': palette.surface1,
    '--surface-2': palette.surface2,
    '--surface-3': palette.surface3,
    '--border': isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    '--ink-1': palette.ink1,
    '--ink-2': palette.ink2,
    '--ink-3': palette.ink3,
    '--active-bg': palette.activeBg,
    '--active-ink': palette.activeInk,
    '--glass-blur': blur,
    '--glass-saturate': sat,
    '--glass-bg': glassBg,
    '--glass-border': glassBorder,
    '--glass-shadow': glassShadow,
    '--r-outer': `${config.radiusOuter}px`,
    '--r-inner': `${config.radiusInner}px`,
    '--r-ctrl': `${config.radiusCtrl}px`,
    '--r-pill': '9999px',
    '--logo-h': '27px',
    '--icon-size': '27px',
    '--hit-size': '48px',
    '--ease': 'cubic-bezier(0.22, 1, 0.36, 1)',
  };
}

const SERVER_OS_CONFIG = createDefaultOsConfig();
let clientOsConfigCache = null;
const osConfigListeners = new Set();

function readStoredOsConfig() {
  if (typeof window === 'undefined') return SERVER_OS_CONFIG;
  try {
    const raw = window.localStorage.getItem(OS_CONFIG_STORAGE_KEY);
    if (!raw) return createDefaultOsConfig();
    return normalizeOsConfig(JSON.parse(raw));
  } catch {
    return createDefaultOsConfig();
  }
}

export function getOsConfigSnapshot() {
  if (typeof window === 'undefined') return SERVER_OS_CONFIG;
  if (!clientOsConfigCache) clientOsConfigCache = readStoredOsConfig();
  return clientOsConfigCache;
}

export function getOsConfigServerSnapshot() {
  return SERVER_OS_CONFIG;
}

export function subscribeOsConfig(listener) {
  osConfigListeners.add(listener);
  const handleStorage = (e) => {
    if (e.key === OS_CONFIG_STORAGE_KEY) {
      clientOsConfigCache = readStoredOsConfig();
      osConfigListeners.forEach((fn) => fn());
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }
  return () => {
    osConfigListeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

export function updateOsConfig(updater) {
  const prev = getOsConfigSnapshot();
  const next = typeof updater === 'function' ? updater(prev) : updater;
  clientOsConfigCache = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(OS_CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
  osConfigListeners.forEach((fn) => fn());
}

export function generateOsCssSnippet(config) {
  const l = config.colors.light;
  const d = config.colors.dark;
  const g = config.glass;
  const spec = Math.max(0, Math.min(1, Number(g.specular ?? 0.94)));
  const sh = Math.max(0, Math.min(2, Number(g.shadowScale ?? 1)));

  return `:root {
  --bg: ${l.bg};
  --surface-1: ${l.surface1};
  --surface-2: ${l.surface2};
  --surface-3: ${l.surface3};
  --border: rgba(15, 23, 42, 0.08);
  --ink-1: ${l.ink1};
  --ink-2: ${l.ink2};
  --ink-3: ${l.ink3};

  --active-bg: ${l.activeBg};
  --active-ink: ${l.activeInk};

  --glass-blur: ${g.blur}px;
  --glass-saturate: ${g.saturate}%;
  --glass-bg: rgba(${l.glassRgb || '255, 255, 255'}, ${Number(g.lightAlpha).toFixed(2)});
  --glass-border: rgba(255, 255, 255, ${Math.min(1, spec).toFixed(2)});
  --glass-shadow: 0 ${Math.round(10 * sh)}px ${Math.round(28 * sh)}px rgba(15, 23, 42, ${(0.09 * Math.min(1.5, sh)).toFixed(3)}), inset 0 1px 0 rgba(255, 255, 255, ${Math.min(1, spec).toFixed(2)});

  --logo-h: 27px;
  --icon-size: 27px;
  --hit-size: 48px;

  --r-outer: ${config.radiusOuter}px;
  --r-inner: ${config.radiusInner}px;
  --r-ctrl: ${config.radiusCtrl}px;
  --r-pill: 9999px;

  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}

html[data-theme="dark"] {
  --bg: ${d.bg};
  --surface-1: ${d.surface1};
  --surface-2: ${d.surface2};
  --surface-3: ${d.surface3};
  --border: rgba(255, 255, 255, 0.08);
  --ink-1: ${d.ink1};
  --ink-2: ${d.ink2};
  --ink-3: ${d.ink3};
  --active-bg: ${d.activeBg};
  --active-ink: ${d.activeInk};
  --glass-bg: rgba(${d.glassRgb || '23, 26, 33'}, ${Number(g.darkAlpha).toFixed(2)});
  --glass-border: rgba(255, 255, 255, ${(0.14 * spec).toFixed(3)});
  --glass-shadow: 0 ${Math.round(14 * sh)}px ${Math.round(36 * sh)}px rgba(0, 0, 0, ${(0.46 * Math.min(1.3, sh)).toFixed(2)}), inset 0 1px 0 rgba(255, 255, 255, ${(0.15 * spec).toFixed(3)});
}
`;
}
