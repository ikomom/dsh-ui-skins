/**
 * dsh-ui-skins browser plugin — 8 DSH Web 皮肤，作为系统级主题注册。
 *
 * 机制：
 * - 每款皮肤通过 theme.register({ id, colorScheme, tokens }) 注册为系统主题，
 *   切换走 theme.setTheme(id)：colorScheme 翻转 body[data-ds-dark-theme]，
 *   代码块（shiki）、输入框按钮（design-platform）等只认方案层的组件随之正确换肤；
 *   tokens 作为内联 CSS 变量写在 body 上，全部 --dsw-alias-* 消费点即时变色。
 * - 每款皮肤附带专属样式表：选区颜色、滚动条、右侧 aionui 面板 --aion-* 令牌
 *   （深色皮肤用 body[data-ds-dark-theme] 选择器、浅色用 :root，与面板自身
 *   规则同优先级，靠后插入的样式表生效）。
 * - 设置 UI：在「设置 → 常规」里以 priority -1 注册 id 'appearance'，盖过
 *   系统原版外观行（同 id 同格，低优先级渲染；插件卸载后原行自动恢复），
 *   提供「系统 / 皮肤·深色 / 皮肤·浅色」分组下拉选择框。
 * - theme/change 事件回写高亮/选中态，与任何入口的偏好修改保持同步。
 *
 * 该文件即为源码（loader 兼容格式，无需构建）；修改后重启 dsh 进程生效。
 */
window.__ModuleLoader__.load({ id: "@dsh-external/dsh-ui-skins", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = require("react");

const TOKEN_KEYS = [
  '--dsw-alias-bg-base',
  '--dsw-alias-bg-layer-1',
  '--dsw-alias-bg-layer-2',
  '--dsw-alias-bg-overlay',
  '--dsw-alias-border-l1',
  '--dsw-alias-border-l2',
  '--dsw-alias-brand-primary',
  '--dsw-alias-label-primary',
  '--dsw-alias-label-secondary',
  '--dsw-alias-state-error-primary',
  '--dsw-alias-state-success-primary',
  '--dsw-alias-state-warn-primary',
  '--dsw-specific-sidebar-fill',
];

function plainTokens(colors) {
  const t = {};
  for (let i = 0; i < TOKEN_KEYS.length; i++) {
    t[TOKEN_KEYS[i]] = colors[TOKEN_KEYS[i]];
  }
  return t;
}

const SKINS = [
  {
    id: 'cyber',
    name: '赛博霓虹',
    scheme: 'dark',
    accent: '#ff2ec4',
    colors: {
      '--dsw-alias-bg-base': '#0a0e1c',
      '--dsw-alias-bg-layer-1': '#111733',
      '--dsw-alias-bg-layer-2': '#1a2145',
      '--dsw-alias-bg-overlay': '#151d3f',
      '--dsw-alias-border-l1': '#212c55',
      '--dsw-alias-border-l2': '#35457f',
      '--dsw-alias-brand-primary': '#00e5ff',
      '--dsw-alias-label-primary': '#dceeff',
      '--dsw-alias-label-secondary': '#8296cd',
      '--dsw-alias-state-error-primary': '#ff3d71',
      '--dsw-alias-state-success-primary': '#00e5a0',
      '--dsw-alias-state-warn-primary': '#ffb020',
      '--dsw-specific-sidebar-fill': '#0c1126',
    },
    aion: {
      '--aion-bg-base': '#0a0e1c',
      '--aion-bg-1': '#10152b',
      '--aion-bg-2': '#161d3a',
      '--aion-bg-3': '#1f2950',
      '--aion-bg-4': '#2a3a6e',
      '--aion-bg-hover': '#141a34',
      '--aion-bg-active': '#1b2346',
      '--aion-text-primary': '#dceeff',
      '--aion-text-secondary': '#93a5d4',
      '--aion-text-tertiary': '#64769f',
      '--aion-text-disabled': '#46547c',
      '--aion-primary': '#00e5ff',
      '--aion-brand': '#5f74b8',
      '--aion-success': '#00e5a0',
      '--aion-warning': '#ffb020',
      '--aion-danger': '#ff3d71',
      '--aion-fill-2': 'rgba(0, 229, 255, 0.07)',
      '--aion-fill-3': 'rgba(0, 229, 255, 0.12)',
      '--aion-border-base': '#212c55',
      '--aion-overlay-shadow': '0 12px 32px rgba(0, 0, 0, 0.5)',
    },
  },
  {
    id: 'dusk',
    name: '暗黑柔和',
    scheme: 'dark',
    accent: '#e6b877',
    colors: {
      '--dsw-alias-bg-base': '#1f232b',
      '--dsw-alias-bg-layer-1': '#262b35',
      '--dsw-alias-bg-layer-2': '#2d3441',
      '--dsw-alias-bg-overlay': '#2a303d',
      '--dsw-alias-border-l1': '#383f4e',
      '--dsw-alias-border-l2': '#4a5366',
      '--dsw-alias-brand-primary': '#e6b877',
      '--dsw-alias-label-primary': '#d9d5cb',
      '--dsw-alias-label-secondary': '#96907f',
      '--dsw-alias-state-error-primary': '#e06c75',
      '--dsw-alias-state-success-primary': '#98c379',
      '--dsw-alias-state-warn-primary': '#e5c07b',
      '--dsw-specific-sidebar-fill': '#22262e',
    },
    aion: {
      '--aion-bg-base': '#1f232b',
      '--aion-bg-1': '#262b35',
      '--aion-bg-2': '#2d3441',
      '--aion-bg-3': '#3a4252',
      '--aion-bg-4': '#4a5466',
      '--aion-bg-hover': '#2a303c',
      '--aion-bg-active': '#313847',
      '--aion-text-primary': '#d9d5cb',
      '--aion-text-secondary': '#9a9486',
      '--aion-text-tertiary': '#6f6a5e',
      '--aion-text-disabled': '#54504a',
      '--aion-primary': '#e6b877',
      '--aion-brand': '#8d8572',
      '--aion-success': '#98c379',
      '--aion-warning': '#e5c07b',
      '--aion-danger': '#e06c75',
      '--aion-fill-2': 'rgba(230, 184, 119, 0.07)',
      '--aion-fill-3': 'rgba(230, 184, 119, 0.12)',
      '--aion-border-base': '#383f4e',
      '--aion-overlay-shadow': '0 12px 32px rgba(0, 0, 0, 0.45)',
    },
  },
  {
    id: 'fresh',
    name: '浅色清新',
    scheme: 'light',
    accent: '#38bdf8',
    colors: {
      '--dsw-alias-bg-base': '#f4f7fb',
      '--dsw-alias-bg-layer-1': '#ffffff',
      '--dsw-alias-bg-layer-2': '#e9eef6',
      '--dsw-alias-bg-overlay': '#ffffff',
      '--dsw-alias-border-l1': '#dfe6f0',
      '--dsw-alias-border-l2': '#c3cfdf',
      '--dsw-alias-brand-primary': '#2563eb',
      '--dsw-alias-label-primary': '#17202e',
      '--dsw-alias-label-secondary': '#5b6a7f',
      '--dsw-alias-state-error-primary': '#dc2626',
      '--dsw-alias-state-success-primary': '#16a34a',
      '--dsw-alias-state-warn-primary': '#d97706',
      '--dsw-specific-sidebar-fill': '#eaf0f8',
    },
    aion: {
      '--aion-bg-base': '#ffffff',
      '--aion-bg-1': '#f4f7fb',
      '--aion-bg-2': '#e9eef6',
      '--aion-bg-3': '#dbe3ee',
      '--aion-bg-4': '#c3cfdf',
      '--aion-bg-hover': '#eef2f8',
      '--aion-bg-active': '#e2e9f3',
      '--aion-text-primary': '#17202e',
      '--aion-text-secondary': '#5b6a7f',
      '--aion-text-tertiary': '#8a97ab',
      '--aion-text-disabled': '#c9cdd4',
      '--aion-primary': '#2563eb',
      '--aion-brand': '#7583b2',
      '--aion-success': '#16a34a',
      '--aion-warning': '#d97706',
      '--aion-danger': '#dc2626',
      '--aion-fill-2': 'rgba(37, 99, 235, 0.06)',
      '--aion-fill-3': 'rgba(37, 99, 235, 0.10)',
      '--aion-border-base': '#dfe6f0',
      '--aion-overlay-shadow': '0 8px 24px rgba(15, 23, 42, 0.12)',
    },
  },
  {
    id: 'paper',
    name: '复古纸感',
    scheme: 'light',
    accent: '#8c5a2e',
    colors: {
      '--dsw-alias-bg-base': '#f3ecdb',
      '--dsw-alias-bg-layer-1': '#faf4e6',
      '--dsw-alias-bg-layer-2': '#ecdfc2',
      '--dsw-alias-bg-overlay': '#fdf8ec',
      '--dsw-alias-border-l1': '#dccfae',
      '--dsw-alias-border-l2': '#c6b48c',
      '--dsw-alias-brand-primary': '#a3542a',
      '--dsw-alias-label-primary': '#3d3226',
      '--dsw-alias-label-secondary': '#79684f',
      '--dsw-alias-state-error-primary': '#b3312c',
      '--dsw-alias-state-success-primary': '#5b7f3d',
      '--dsw-alias-state-warn-primary': '#b8860b',
      '--dsw-specific-sidebar-fill': '#eae1c9',
    },
    aion: {
      '--aion-bg-base': '#faf4e6',
      '--aion-bg-1': '#f3ecdb',
      '--aion-bg-2': '#ecdfc2',
      '--aion-bg-3': '#e0d0ac',
      '--aion-bg-4': '#c6b48c',
      '--aion-bg-hover': '#efe7d2',
      '--aion-bg-active': '#e8dbc0',
      '--aion-text-primary': '#3d3226',
      '--aion-text-secondary': '#79684f',
      '--aion-text-tertiary': '#9c8a6d',
      '--aion-text-disabled': '#cbbfa3',
      '--aion-primary': '#a3542a',
      '--aion-brand': '#8c7a5c',
      '--aion-success': '#5b7f3d',
      '--aion-warning': '#b8860b',
      '--aion-danger': '#b3312c',
      '--aion-fill-2': 'rgba(163, 84, 42, 0.07)',
      '--aion-fill-3': 'rgba(163, 84, 42, 0.12)',
      '--aion-border-base': '#dccfae',
      '--aion-overlay-shadow': '0 8px 24px rgba(76, 60, 32, 0.18)',
    },
  },
  {
    id: 'midnight',
    name: '午夜蓝',
    scheme: 'dark',
    accent: '#7aa2ff',
    colors: {
      '--dsw-alias-bg-base': '#0d1526',
      '--dsw-alias-bg-layer-1': '#131e33',
      '--dsw-alias-bg-layer-2': '#1a2842',
      '--dsw-alias-bg-overlay': '#16233b',
      '--dsw-alias-border-l1': '#233351',
      '--dsw-alias-border-l2': '#31466f',
      '--dsw-alias-brand-primary': '#6ea8fe',
      '--dsw-alias-label-primary': '#dbe4f5',
      '--dsw-alias-label-secondary': '#8fa0c2',
      '--dsw-alias-state-error-primary': '#f0707c',
      '--dsw-alias-state-success-primary': '#62c98a',
      '--dsw-alias-state-warn-primary': '#f0b45e',
      '--dsw-specific-sidebar-fill': '#101a30',
    },
    aion: {
      '--aion-bg-base': '#0d1526',
      '--aion-bg-1': '#131e33',
      '--aion-bg-2': '#1a2842',
      '--aion-bg-3': '#233351',
      '--aion-bg-4': '#31466f',
      '--aion-bg-hover': '#172238',
      '--aion-bg-active': '#1e2c49',
      '--aion-text-primary': '#dbe4f5',
      '--aion-text-secondary': '#94a5c6',
      '--aion-text-tertiary': '#64789c',
      '--aion-text-disabled': '#3d4c6e',
      '--aion-primary': '#6ea8fe',
      '--aion-brand': '#5c7ab0',
      '--aion-success': '#62c98a',
      '--aion-warning': '#f0b45e',
      '--aion-danger': '#f0707c',
      '--aion-fill-2': 'rgba(110, 168, 254, 0.07)',
      '--aion-fill-3': 'rgba(110, 168, 254, 0.12)',
      '--aion-border-base': '#233351',
      '--aion-overlay-shadow': '0 12px 32px rgba(0, 0, 0, 0.5)',
    },
  },
  {
    id: 'forest',
    name: '森林绿',
    scheme: 'dark',
    accent: '#86efac',
    colors: {
      '--dsw-alias-bg-base': '#0d140f',
      '--dsw-alias-bg-layer-1': '#131c15',
      '--dsw-alias-bg-layer-2': '#1a261d',
      '--dsw-alias-bg-overlay': '#16201a',
      '--dsw-alias-border-l1': '#243224',
      '--dsw-alias-border-l2': '#354b39',
      '--dsw-alias-brand-primary': '#4ade80',
      '--dsw-alias-label-primary': '#dbeadc',
      '--dsw-alias-label-secondary': '#8fae93',
      '--dsw-alias-state-error-primary': '#f85149',
      '--dsw-alias-state-success-primary': '#3fb950',
      '--dsw-alias-state-warn-primary': '#d29922',
      '--dsw-specific-sidebar-fill': '#111a13',
    },
    aion: {
      '--aion-bg-base': '#0d140f',
      '--aion-bg-1': '#131c15',
      '--aion-bg-2': '#1a261d',
      '--aion-bg-3': '#243224',
      '--aion-bg-4': '#354b39',
      '--aion-bg-hover': '#172218',
      '--aion-bg-active': '#1e2b21',
      '--aion-text-primary': '#dbeadc',
      '--aion-text-secondary': '#94b498',
      '--aion-text-tertiary': '#6b8a6f',
      '--aion-text-disabled': '#40574a',
      '--aion-primary': '#4ade80',
      '--aion-brand': '#5c8f68',
      '--aion-success': '#3fb950',
      '--aion-warning': '#d29922',
      '--aion-danger': '#f85149',
      '--aion-fill-2': 'rgba(74, 222, 128, 0.07)',
      '--aion-fill-3': 'rgba(74, 222, 128, 0.12)',
      '--aion-border-base': '#243224',
      '--aion-overlay-shadow': '0 12px 32px rgba(0, 0, 0, 0.5)',
    },
  },
  {
    id: 'sakura',
    name: '樱花粉',
    scheme: 'light',
    accent: '#ff8fab',
    colors: {
      '--dsw-alias-bg-base': '#fff5f7',
      '--dsw-alias-bg-layer-1': '#ffffff',
      '--dsw-alias-bg-layer-2': '#ffe9ef',
      '--dsw-alias-bg-overlay': '#ffffff',
      '--dsw-alias-border-l1': '#f9dbe3',
      '--dsw-alias-border-l2': '#f0bccb',
      '--dsw-alias-brand-primary': '#d6457f',
      '--dsw-alias-label-primary': '#3a2430',
      '--dsw-alias-label-secondary': '#8a6675',
      '--dsw-alias-state-error-primary': '#d93b52',
      '--dsw-alias-state-success-primary': '#2f9e6e',
      '--dsw-alias-state-warn-primary': '#c98a2b',
      '--dsw-specific-sidebar-fill': '#ffeef3',
    },
    aion: {
      '--aion-bg-base': '#fff5f7',
      '--aion-bg-1': '#fff9fb',
      '--aion-bg-2': '#ffe9ef',
      '--aion-bg-3': '#f9d6e0',
      '--aion-bg-4': '#f0bccb',
      '--aion-bg-hover': '#fff0f4',
      '--aion-bg-active': '#fbe1e9',
      '--aion-text-primary': '#3a2430',
      '--aion-text-secondary': '#8a6675',
      '--aion-text-tertiary': '#ab8b98',
      '--aion-text-disabled': '#d9c2ca',
      '--aion-primary': '#d6457f',
      '--aion-brand': '#b08398',
      '--aion-success': '#2f9e6e',
      '--aion-warning': '#c98a2b',
      '--aion-danger': '#d93b52',
      '--aion-fill-2': 'rgba(214, 69, 127, 0.07)',
      '--aion-fill-3': 'rgba(214, 69, 127, 0.12)',
      '--aion-border-base': '#f9dbe3',
      '--aion-overlay-shadow': '0 8px 24px rgba(90, 40, 60, 0.12)',
    },
  },
  {
    id: 'mint',
    name: '薄荷绿',
    scheme: 'light',
    accent: '#34d399',
    colors: {
      '--dsw-alias-bg-base': '#f2fbf7',
      '--dsw-alias-bg-layer-1': '#ffffff',
      '--dsw-alias-bg-layer-2': '#e3f6ee',
      '--dsw-alias-bg-overlay': '#ffffff',
      '--dsw-alias-border-l1': '#d5eee4',
      '--dsw-alias-border-l2': '#b4ddcd',
      '--dsw-alias-brand-primary': '#0ea47a',
      '--dsw-alias-label-primary': '#123029',
      '--dsw-alias-label-secondary': '#55756a',
      '--dsw-alias-state-error-primary': '#dc2626',
      '--dsw-alias-state-success-primary': '#16a34a',
      '--dsw-alias-state-warn-primary': '#d97706',
      '--dsw-specific-sidebar-fill': '#e9f7f1',
    },
    aion: {
      '--aion-bg-base': '#f2fbf7',
      '--aion-bg-1': '#fafefc',
      '--aion-bg-2': '#e3f6ee',
      '--aion-bg-3': '#d2ece1',
      '--aion-bg-4': '#b4ddcd',
      '--aion-bg-hover': '#ecf9f3',
      '--aion-bg-active': '#ddf2e8',
      '--aion-text-primary': '#123029',
      '--aion-text-secondary': '#55756a',
      '--aion-text-tertiary': '#7e9a90',
      '--aion-text-disabled': '#bcd3c9',
      '--aion-primary': '#0ea47a',
      '--aion-brand': '#6f9c8d',
      '--aion-success': '#16a34a',
      '--aion-warning': '#d97706',
      '--aion-danger': '#dc2626',
      '--aion-fill-2': 'rgba(14, 164, 122, 0.07)',
      '--aion-fill-3': 'rgba(14, 164, 122, 0.12)',
      '--aion-border-base': '#d5eee4',
      '--aion-overlay-shadow': '0 8px 24px rgba(15, 23, 42, 0.10)',
    },
  },
];

function buildAionCss(skin) {
  const selector = skin.scheme === 'dark' ? 'body[data-ds-dark-theme]' : ':root';
  const parts = [];
  const keys = Object.keys(skin.aion);
  for (let i = 0; i < keys.length; i++) {
    parts.push(keys[i] + ': ' + skin.aion[keys[i]] + ';');
  }
  return selector + ' { ' + parts.join(' ') + ' }';
}

function skinCss(skin) {
  const brand = skin.colors['--dsw-alias-brand-primary'];
  const border2 = skin.colors['--dsw-alias-border-l2'];
  const base = skin.colors['--dsw-alias-bg-base'];
  return [
    ':root { --dshskin-accent: ' + skin.accent + '; }',
    '::selection { background: ' + brand + '; color: ' + base + '; }',
    '*::-webkit-scrollbar { width: 10px; height: 10px; }',
    '*::-webkit-scrollbar-track { background: transparent; }',
    '*::-webkit-scrollbar-thumb { background: ' + border2 + '; border-radius: 8px; }',
    '*::-webkit-scrollbar-thumb:hover { background: ' + brand + '; }',
    buildAionCss(skin),
  ].join('\n');
}

function insertCss(css) {
  const style = document.createElement('style');
  style.dataset.plugin = '@dsh-external/dsh-ui-skins';
  style.textContent = css;
  document.head.appendChild(style);
  return () => style.remove();
}

let cssDisposer = null;

let store = { selection: 'cyber' };
const storeListeners = new Set();

function updateStore(patch) {
  store = Object.assign({}, store, patch);
  storeListeners.forEach((l) => l());
}

function useSkinStore() {
  const [, force] = react_1.useState(0);
  react_1.useEffect(() => {
    const l = () => force((n) => n + 1);
    storeListeners.add(l);
    return () => {
      storeListeners.delete(l);
    };
  }, []);
  return store;
}

function skinById(id) {
  for (let i = 0; i < SKINS.length; i++) {
    if (SKINS[i].id === id) return SKINS[i];
  }
  return null;
}

const BASE_CSS = `
.dshskin-prefrow {
  display: flex; align-items: center; justify-content: space-between;
  gap: 12px; width: 100%; box-sizing: border-box;
  padding: 4px 0;
}
.dshskin-label {
  font-size: 13px; color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}
.dshskin-selectwrap { position: relative; display: inline-flex; }
.dshskin-select {
  appearance: none;
  -webkit-appearance: none;
  box-sizing: border-box;
  min-width: 180px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  padding: 5px 30px 5px 10px;
  cursor: pointer;
}
.dshskin-select:hover { border-color: var(--dsw-alias-brand-primary); }
.dshskin-select:focus-visible {
  outline: none;
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 1px var(--dsw-alias-brand-primary);
}
.dshskin-chevron {
  position: absolute; right: 12px; top: 50%;
  width: 7px; height: 7px;
  border-right: 1.5px solid var(--dsw-alias-label-secondary);
  border-bottom: 1.5px solid var(--dsw-alias-label-secondary);
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}
`;

exports.inject = ['slots', 'theme'];

function apply(ctx) {
  const theme = ctx.theme;
  const slots = ctx.slots;

  const disposers = [];
  const existing = theme.getTheme().themes.map((t) => t.id);
  for (let i = 0; i < SKINS.length; i++) {
    const s = SKINS[i];
    if (existing.indexOf(s.id) !== -1) continue;
    try {
      disposers.push(
        theme.register({
          id: s.id,
          colorScheme: s.scheme,
          tokens: plainTokens(s.colors),
        }),
      );
    } catch (err) {
      console.error('dsh-ui-skins: register theme failed: ' + s.id, err);
    }
  }

  function choose(sel) {
    const skin = skinById(sel);
    if (skin === null) {
      try {
        theme.setTheme(sel);
      } catch (err) {
        console.error('dsh-ui-skins: setTheme failed: ' + sel, err);
        return;
      }
      if (cssDisposer !== null) {
        cssDisposer();
        cssDisposer = null;
      }
      updateStore({ selection: sel });
      return;
    }
    try {
      theme.setTheme(sel);
    } catch (err) {
      console.error('dsh-ui-skins: setTheme failed: ' + sel, err);
      return;
    }
    if (cssDisposer !== null) cssDisposer();
    cssDisposer = insertCss(skinCss(skin));
    updateStore({ selection: sel });
  }

  ctx.on('theme/change', (snap) => {
    const sel = snap.preference === 'system' ? 'system' : snap.active.id;
    if (store.selection !== sel) updateStore({ selection: sel });
  });

  function AppearanceRow() {
    const st = useSkinStore();
    const darkSkins = SKINS.filter((s) => s.scheme === 'dark');
    const lightSkins = SKINS.filter((s) => s.scheme === 'light');
    const groupOptions = (label, skins) =>
      react_1.createElement(
        'optgroup',
        { label: label },
        skins.map((s) => react_1.createElement('option', { key: s.id, value: s.id }, s.name)),
      );
    return react_1.createElement(
      'div',
      { className: 'dshskin-prefrow' },
      react_1.createElement('span', { className: 'dshskin-label' }, '外观'),
      react_1.createElement(
        'div',
        { className: 'dshskin-selectwrap' },
        react_1.createElement(
          'select',
          {
            className: 'dshskin-select',
            value: st.selection,
            onChange: (e) => choose(e.target.value),
          },
          react_1.createElement(
            'optgroup',
            { label: '系统' },
            react_1.createElement('option', { value: 'light' }, '浅色'),
            react_1.createElement('option', { value: 'dark' }, '深色'),
            react_1.createElement('option', { value: 'system' }, '跟随系统'),
          ),
          groupOptions('皮肤 · 深色', darkSkins),
          groupOptions('皮肤 · 浅色', lightSkins),
        ),
        react_1.createElement('span', { className: 'dshskin-chevron' }),
      ),
    );
  }

  choose(store.selection);

  slots.inject('settings.general.item', () =>
    slots.register(
      // priority -1：盖过系统原版外观行（同 id 同格，低优先级渲染）；
      // 插件卸载后原行自动恢复。
      { name: 'settings.general.item', id: 'appearance', order: 10, priority: -1, label: '外观' },
      () => react_1.createElement(AppearanceRow),
    ),
  );

  ctx.effect(() => () => {
    if (cssDisposer !== null) cssDisposer();
    for (let i = 0; i < disposers.length; i++) disposers[i]();
  }, 'dsh-ui-skins: theme registry and styles');

  ctx.effect(() => insertCss(BASE_CSS), 'dsh-ui-skins: base styles');
}

exports.apply = apply;
return module.exports;
}});
