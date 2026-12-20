function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const OMARCHY_THEMES = {
  starship: {
    label: 'Starship',
    bg: '#161618',
    surface: '#1c1c1e',
    surface2: '#2c2c2e',
    border: '#3a3a3c',
    text: '#f5f5f7',
    muted: '#8e8e93',
    accent: '#ff9f0a',
    green: '#ff9f0a',
    amber: '#ffc27a',
    purple: '#ff8fa3',
    danger: '#ff5f4a',
  },
  'tokyo-night': {
    label: 'Tokyo Night',
    bg: '#0e0e14',
    surface: '#1a1b26',
    surface2: '#24283b',
    border: '#292e42',
    text: '#c0caf5',
    muted: '#565f89',
    accent: '#7aa2f7',
    green: '#9ece6a',
    amber: '#e0af68',
    purple: '#bb9af7',
    danger: '#f7768e',
  },
  catppuccin: {
    label: 'Catppuccin',
    bg: '#101019',
    surface: '#1e1e2e',
    surface2: '#313244',
    border: '#45475a',
    text: '#cdd6f4',
    muted: '#6c7086',
    accent: '#89b4fa',
    green: '#a6e3a1',
    amber: '#f9e2af',
    purple: '#cba6f7',
    danger: '#f38ba8',
  },
  gruvbox: {
    label: 'Gruvbox',
    bg: '#161616',
    surface: '#282828',
    surface2: '#3c3836',
    border: '#504945',
    text: '#d4be98',
    muted: '#7c6f64',
    accent: '#7daea3',
    green: '#a9b665',
    amber: '#d8a657',
    purple: '#d3869b',
    danger: '#ea6962',
  },
  everforest: {
    label: 'Everforest',
    bg: '#181d20',
    surface: '#2d353b',
    surface2: '#343f44',
    border: '#475258',
    text: '#d3c6aa',
    muted: '#9da9a0',
    accent: '#7fbbb3',
    green: '#a7c080',
    amber: '#dbbc7f',
    purple: '#d699b6',
    danger: '#e67e80',
  },
  nord: {
    label: 'Nord',
    bg: '#191c23',
    surface: '#2e3440',
    surface2: '#3b4252',
    border: '#4c566a',
    text: '#d8dee9',
    muted: '#667080',
    accent: '#81a1c1',
    green: '#a3be8c',
    amber: '#ebcb8b',
    purple: '#b48ead',
    danger: '#bf616a',
  },
  kanagawa: {
    label: 'Kanagawa',
    bg: '#111116',
    surface: '#1f1f28',
    surface2: '#223249',
    border: '#363646',
    text: '#dcd7ba',
    muted: '#727169',
    accent: '#7e9cd8',
    green: '#98bb6c',
    amber: '#e6c384',
    purple: '#957fb8',
    danger: '#c34043',
  },
  hackerman: {
    label: 'Hackerman',
    bg: '#06060c',
    surface: '#0b0c16',
    surface2: '#151828',
    border: '#2d3450',
    text: '#ddf7ff',
    muted: '#6a6e95',
    accent: '#82fb9c',
    green: '#4fe88f',
    amber: '#50f7d4',
    purple: '#86a7df',
    danger: '#50f872',
  },
  'matte-black': {
    label: 'Matte Black',
    bg: '#090909',
    surface: '#121212',
    surface2: '#1e1e1e',
    border: '#333333',
    text: '#bebebe',
    muted: '#8a8a8d',
    accent: '#e68e0d',
    green: '#ffc107',
    amber: '#f59e0b',
    purple: '#d35f5f',
    danger: '#d35f5f',
  },
  aether: {
    label: 'Aether',
    bg: '#0f0f17',
    surface: '#1e1e2e',
    surface2: '#353543',
    border: '#45475a',
    text: '#cdd6f4',
    muted: '#9aa1b7',
    accent: '#89b4fa',
    green: '#a6e3a1',
    amber: '#f9e2af',
    purple: '#cba6f7',
    danger: '#f38ba8',
  },
  'rose-pine': {
    label: 'Rosé Pine (Light)',
    bg: '#e1dbd5',
    surface: '#faf4ed',
    surface2: '#f2e9e1',
    border: '#cecacd',
    text: '#575279',
    muted: '#9893a5',
    accent: '#56949f',
    green: '#286983',
    amber: '#ea9d34',
    purple: '#907aa9',
    danger: '#b4637a',
  },
  'catppuccin-latte': {
    label: 'Catppuccin Latte',
    bg: '#d7d8dc',
    surface: '#eff1f5',
    surface2: '#dce0e8',
    border: '#acb0be',
    text: '#4c4f69',
    muted: '#9ca0b0',
    accent: '#1e66f5',
    green: '#40a02b',
    amber: '#df8e1d',
    purple: '#8839ef',
    danger: '#d20f39',
  },
  'flexoki-light': {
    label: 'Flexoki Light',
    bg: '#e5e2d8',
    surface: '#fffcf0',
    surface2: '#e6e4d9',
    border: '#cecdc3',
    text: '#100f0f',
    muted: '#878580',
    accent: '#205ea6',
    green: '#879a39',
    amber: '#d0a215',
    purple: '#ce5d97',
    danger: '#d14d41',
  },
};

export function applyOmarchyTheme(themeKey) {
  const t = OMARCHY_THEMES[themeKey] || OMARCHY_THEMES['tokyo-night'];
  const root = document.documentElement.style;
  root.setProperty('--bg', t.bg);
  root.setProperty('--surface', t.surface);
  root.setProperty('--surface-2', t.surface2);
  root.setProperty('--border', t.border);
  root.setProperty('--border-focus', t.accent);
  root.setProperty('--text', t.text);
  root.setProperty('--muted', t.muted);
  root.setProperty('--accent', t.accent);
  root.setProperty('--accent-soft', hexToRgba(t.accent, 0.14));
  root.setProperty('--green', t.green);
  root.setProperty('--green-soft', hexToRgba(t.green, 0.14));
  root.setProperty('--amber', t.amber);
  root.setProperty('--amber-soft', hexToRgba(t.amber, 0.14));
  root.setProperty('--purple', t.purple);
  root.setProperty('--danger', t.danger);
}
