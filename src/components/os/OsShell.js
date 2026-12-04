'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import ThemeIcon from '@/components/ThemeIcon';
import LoginIcon from '@/components/LoginIcon';
import { SAMPLE_DECKS, calcDeckSummary, getSampleChar } from '@/data/sampleDecks';
import { assetPath, pieceImageUrl } from '@/lib/assetPath';
import { toPickerHex } from '@/lib/colorUtils';
import {
  getSystemDarkServerSnapshot,
  getSystemDarkSnapshot,
  getThemeModeServerSnapshot,
  getThemeModeSnapshot,
  setThemeModePreference,
  subscribeSystemDark,
  subscribeThemeMode,
} from '@/design-versions/labStore';
import {
  GLASS_PRESETS,
  PALETTE_PRESETS,
  createDefaultOsConfig,
  generateOsCssSnippet,
  getOsConfigServerSnapshot,
  getOsConfigSnapshot,
  osConfigToStyleVars,
  subscribeOsConfig,
  updateOsConfig,
} from './osTokens';
import {
  OsAboutIcon,
  OsAccountIcon,
  OsCheckIcon,
  OsCopyIcon,
  OsDeckIcon,
  OsExternalIcon,
  OsFontIcon,
  OsHomeIcon,
  OsMenuMorphIcon,
  OsMoonIcon,
  OsNewsIcon,
  OsResetIcon,
  OsResumeIcon,
  OsSlidersIcon,
  OsSunIcon,
  OsSwordsIcon,
} from './OsIcons';
import './OsShell.css';

/* 下詰め sidebar 用に上から ABOUT → ホーム の順（画面下端＝親指に一番近い位置が「ホーム」） */
const SIDEBAR_ITEMS = [
  { id: 'about', label: 'ABOUT', Icon: OsAboutIcon },
  { id: 'news', label: 'お知らせ', Icon: OsNewsIcon },
  { id: 'resume', label: '履歴書', Icon: OsResumeIcon },
  { id: 'font', label: '文字生成', Icon: OsFontIcon },
  { id: 'deck', label: 'デッキ倉庫', Icon: OsDeckIcon },
  { id: 'home', label: 'ホーム', Icon: OsHomeIcon },
];

const NEWS_ITEMS = [
  { id: 'n1', date: '12/04', tag: 'UI', title: 'Liquid Glass 操作層シェル検証版を公開' },
  { id: 'n2', date: '11/28', tag: '機能', title: 'カップ戦・白の塔の個別コストルールに対応' },
  { id: 'n3', date: '11/15', tag: '更新', title: 'デイコロ周期表の通知ターゲット表示を調整' },
  { id: 'n4', date: '11/02', tag: '更新', title: '履歴書フォーマットの4×4出力解像度を向上' },
];

const COLOSSEUM_SCHEDULE = [
  { day: '本日', id: 1018, name: 'ブリッツドラゴン', attr: '竜' },
  { day: '明日', id: 1021, name: 'ファウスト', attr: '魔' },
  { day: '12/06', id: 239, name: 'エイル', attr: '神' },
];

function hexToRgbString(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec((hex || '').trim());
  if (!m) return null;
  return `${parseInt(m[1], 16)}, ${parseInt(m[2], 16)}, ${parseInt(m[3], 16)}`;
}

export default function OsShell() {
  const themeMode = useSyncExternalStore(
    subscribeThemeMode,
    getThemeModeSnapshot,
    getThemeModeServerSnapshot
  );
  const systemDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    getSystemDarkServerSnapshot
  );

  const effectiveDark =
    themeMode === 'dark' ? true : themeMode === 'light' ? false : systemDark;

  const config = useSyncExternalStore(
    subscribeOsConfig,
    getOsConfigSnapshot,
    getOsConfigServerSnapshot
  );
  const setConfig = updateOsConfig;
  const [activeRoute, setActiveRoute] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [phoneFrame, setPhoneFrame] = useState(false);
  const [editThemeSide, setEditThemeSide] = useState('light');
  const [copiedType, setCopiedType] = useState('');
  const [accountToast, setAccountToast] = useState(false);
  const [fontDemoText, setFontDemoText] = useState('otellia os glass');
  const [fontDemoSize, setFontDemoSize] = useState(32);

  const fabRef = useRef(null);
  const tunerRef = useRef(null);
  const scrollerRef = useRef(null);

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      const content =
        themeMode === 'light' || themeMode === 'dark' ? themeMode : 'light dark';
      meta.setAttribute('content', content);
    }
    document.documentElement.classList.toggle('dark-mode', effectiveDark);
    document.documentElement.setAttribute('data-theme', effectiveDark ? 'dark' : 'light');
  }, [themeMode, effectiveDark]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const styleVars = useMemo(
    () => osConfigToStyleVars(config, effectiveDark),
    [config, effectiveDark]
  );

  const handleToggleTheme = () => {
    const targetDark = !effectiveDark;
    if (targetDark === systemDark) {
      setThemeModePreference('system');
    } else {
      setThemeModePreference(targetDark ? 'dark' : 'light');
    }
  };

  const handleSelectRoute = (routeId) => {
    setActiveRoute(routeId);
    setMenuOpen(false);
    if (phoneFrame && scrollerRef.current) {
      scrollerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleJumpToTuner = () => {
    setActiveRoute('home');
    setMenuOpen(false);
    window.setTimeout(() => {
      tunerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const applyGlassPreset = (preset) => {
    setConfig((prev) => ({
      ...prev,
      glassPresetId: preset.id,
      glass: {
        blur: preset.blur,
        lightAlpha: preset.lightAlpha,
        darkAlpha: preset.darkAlpha,
        saturate: preset.saturate,
        specular: preset.specular,
        shadowScale: preset.shadowScale,
      },
    }));
  };

  const updateGlassField = (key, val) => {
    setConfig((prev) => ({
      ...prev,
      glassPresetId: 'custom',
      glass: {
        ...prev.glass,
        [key]: val,
      },
    }));
  };

  const applyPalettePreset = (preset) => {
    setConfig((prev) => ({
      ...prev,
      paletteId: preset.id,
      colors: {
        light: { ...preset.light },
        dark: { ...preset.dark },
      },
    }));
  };

  const updateColorField = (side, key, hex) => {
    setConfig((prev) => {
      const nextSide = { ...prev.colors[side], [key]: hex };
      if (key === 'surface1') {
        const rgb = hexToRgbString(hex);
        if (rgb) nextSide.glassRgb = rgb;
      }
      return {
        ...prev,
        paletteId: 'custom',
        colors: {
          ...prev.colors,
          [side]: nextSide,
        },
      };
    });
  };

  const handleCopySnippet = async (kind) => {
    const text =
      kind === 'css'
        ? generateOsCssSnippet(config)
        : JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(kind);
      window.setTimeout(() => setCopiedType(''), 1800);
    } catch {}
  };

  const handleResetAll = () => {
    setConfig(createDefaultOsConfig());
  };

  const pinnedDeck = SAMPLE_DECKS[1];
  const pinnedStats = calcDeckSummary(pinnedDeck);
  const pinnedLeader = getSampleChar(pinnedDeck.leaderId);
  const todayColosseum = COLOSSEUM_SCHEDULE[0];

  const renderTunerCard = () => (
    <section
      className="os-card os-tuner"
      id="glass-tuner"
      ref={tunerRef}
      aria-label="ガラス感・配色調整"
    >
      <div className="os-card-head">
        <div className="os-card-title-row">
          <OsSlidersIcon size={18} />
          <h2>ガラス強度・配色調整</h2>
        </div>
        <div className="os-head-tools">
          <div className="os-device-toggle" role="group" aria-label="表示幅切替">
            <button
              type="button"
              className={`os-chip ${!phoneFrame ? 'is-active' : ''}`}
              onClick={() => setPhoneFrame(false)}
            >
              通常
            </button>
            <button
              type="button"
              className={`os-chip ${phoneFrame ? 'is-active' : ''}`}
              onClick={() => setPhoneFrame(true)}
            >
              390px枠
            </button>
          </div>
          <button
            type="button"
            className="os-icon-mini-btn"
            onClick={handleResetAll}
            title="初期値に戻す"
            aria-label="初期値に戻す"
          >
            <OsResetIcon size={15} />
          </button>
        </div>
      </div>

      {/* ガラス質感プリセット */}
      <div className="os-tuner-block">
        <div className="os-tuner-row-head">
          <span>ガラス感プリセット</span>
          <span className="os-mono">{config.glass.blur}px</span>
        </div>
        <div className="os-chip-row">
          {GLASS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`os-chip ${config.glassPresetId === preset.id ? 'is-active' : ''}`}
              onClick={() => applyGlassPreset(preset)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* ガラススライダー群 */}
      <div className="os-sliders-grid">
        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>ぼかし (blur)</span>
            <output className="os-mono">{config.glass.blur}px</output>
          </div>
          <input
            type="range"
            min="4"
            max="36"
            step="1"
            value={config.glass.blur}
            onChange={(e) => updateGlassField('blur', Number(e.target.value))}
          />
        </label>

        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>Light 不透明度</span>
            <output className="os-mono">{Math.round(config.glass.lightAlpha * 100)}%</output>
          </div>
          <input
            type="range"
            min="0.45"
            max="0.96"
            step="0.02"
            value={config.glass.lightAlpha}
            onChange={(e) => updateGlassField('lightAlpha', Number(e.target.value))}
          />
        </label>

        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>Dark 不透明度</span>
            <output className="os-mono">{Math.round(config.glass.darkAlpha * 100)}%</output>
          </div>
          <input
            type="range"
            min="0.45"
            max="0.96"
            step="0.02"
            value={config.glass.darkAlpha}
            onChange={(e) => updateGlassField('darkAlpha', Number(e.target.value))}
          />
        </label>

        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>背景彩度</span>
            <output className="os-mono">{config.glass.saturate}%</output>
          </div>
          <input
            type="range"
            min="100"
            max="220"
            step="5"
            value={config.glass.saturate}
            onChange={(e) => updateGlassField('saturate', Number(e.target.value))}
          />
        </label>

        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>枠線光沢</span>
            <output className="os-mono">{Math.round(config.glass.specular * 100)}%</output>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={config.glass.specular}
            onChange={(e) => updateGlassField('specular', Number(e.target.value))}
          />
        </label>

        <label className="os-slider-item">
          <div className="os-slider-meta">
            <span>影の強さ</span>
            <output className="os-mono">×{Number(config.glass.shadowScale).toFixed(2)}</output>
          </div>
          <input
            type="range"
            min="0"
            max="1.6"
            step="0.05"
            value={config.glass.shadowScale}
            onChange={(e) => updateGlassField('shadowScale', Number(e.target.value))}
          />
        </label>
      </div>

      {/* ニュートラル配色プリセット */}
      <div className="os-tuner-block">
        <div className="os-tuner-row-head">
          <span>ニュートラル配色ベース</span>
          <div className="os-seg-mini">
            <button
              type="button"
              className={`os-chip is-sm ${editThemeSide === 'light' ? 'is-active' : ''}`}
              onClick={() => setEditThemeSide('light')}
            >
              Light
            </button>
            <button
              type="button"
              className={`os-chip is-sm ${editThemeSide === 'dark' ? 'is-active' : ''}`}
              onClick={() => setEditThemeSide('dark')}
            >
              Dark
            </button>
          </div>
        </div>

        <div className="os-chip-row">
          {PALETTE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className={`os-chip ${config.paletteId === preset.id ? 'is-active' : ''}`}
              onClick={() => applyPalettePreset(preset)}
            >
              <span
                className="os-palette-dot"
                style={{
                  background: editThemeSide === 'dark' ? preset.dark.bg : preset.light.bg,
                  borderColor: editThemeSide === 'dark' ? preset.dark.ink2 : preset.light.ink2,
                }}
              />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="os-colors-grid">
          {[
            { key: 'bg', label: '背景 bg' },
            { key: 'surface1', label: 'カード surface-1' },
            { key: 'surface2', label: '内側 surface-2' },
            { key: 'ink1', label: '文字 ink-1' },
            { key: 'activeBg', label: '選択ピル' },
            { key: 'activeInk', label: '選択文字' },
          ].map((item) => {
            const val = config.colors[editThemeSide][item.key];
            return (
              <label key={item.key} className="os-color-item">
                <span>{item.label}</span>
                <div className="os-color-inputs">
                  <input
                    type="color"
                    value={toPickerHex(val)}
                    onChange={(e) => updateColorField(editThemeSide, item.key, e.target.value)}
                    aria-label={`${editThemeSide} ${item.label}`}
                  />
                  <input
                    type="text"
                    className="os-mono"
                    value={val}
                    onChange={(e) => updateColorField(editThemeSide, item.key, e.target.value)}
                    spellCheck={false}
                  />
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 角丸 & ヘッダーアイコン */}
      <div className="os-tuner-block">
        <div className="os-tuner-row-head">
          <span>同心円角丸 / アイコン</span>
          <div className="os-seg-mini">
            <button
              type="button"
              className={`os-chip is-sm ${config.iconStyle === 'line' ? 'is-active' : ''}`}
              onClick={() => setConfig((p) => ({ ...p, iconStyle: 'line' }))}
            >
              ライン27px
            </button>
            <button
              type="button"
              className={`os-chip is-sm ${config.iconStyle === 'otellia' ? 'is-active' : ''}`}
              onClick={() => setConfig((p) => ({ ...p, iconStyle: 'otellia' }))}
            >
              既存SVG
            </button>
          </div>
        </div>

        <div className="os-sliders-grid is-three">
          <label className="os-slider-item">
            <div className="os-slider-meta">
              <span>外枠 r-outer</span>
              <output className="os-mono">{config.radiusOuter}px</output>
            </div>
            <input
              type="range"
              min="8"
              max="32"
              step="2"
              value={config.radiusOuter}
              onChange={(e) =>
                setConfig((p) => ({ ...p, radiusOuter: Number(e.target.value) }))
              }
            />
          </label>
          <label className="os-slider-item">
            <div className="os-slider-meta">
              <span>内側 r-inner</span>
              <output className="os-mono">{config.radiusInner}px</output>
            </div>
            <input
              type="range"
              min="4"
              max="24"
              step="2"
              value={config.radiusInner}
              onChange={(e) =>
                setConfig((p) => ({ ...p, radiusInner: Number(e.target.value) }))
              }
            />
          </label>
          <label className="os-slider-item">
            <div className="os-slider-meta">
              <span>操作 r-ctrl</span>
              <output className="os-mono">{config.radiusCtrl}px</output>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              step="2"
              value={config.radiusCtrl}
              onChange={(e) =>
                setConfig((p) => ({ ...p, radiusCtrl: Number(e.target.value) }))
              }
            />
          </label>
        </div>
      </div>

      {/* 書き出し */}
      <div className="os-tuner-actions">
        <button
          type="button"
          className="os-btn is-primary"
          onClick={() => handleCopySnippet('css')}
        >
          {copiedType === 'css' ? <OsCheckIcon size={15} /> : <OsCopyIcon size={15} />}
          <span>{copiedType === 'css' ? 'CSSコピー済み' : 'CSSトークンをコピー'}</span>
        </button>
        <button
          type="button"
          className="os-btn is-secondary"
          onClick={() => handleCopySnippet('json')}
        >
          {copiedType === 'json' ? <OsCheckIcon size={15} /> : <OsCopyIcon size={15} />}
          <span>{copiedType === 'json' ? 'JSONコピー済み' : 'JSON設定をコピー'}</span>
        </button>
        <Link href="/lab/" className="os-btn is-ghost">
          <span>旧デッキ検証ラボ</span>
          <OsExternalIcon size={15} />
        </Link>
      </div>
    </section>
  );

  const renderHomeContent = () => (
    <div className="os-page-stack">
      <div className="os-home-grid" aria-label="ホームウィジェット">
        {/* デイコロ (2x2) */}
        <button
          type="button"
          className="os-card os-widget is-2x2 is-interactive"
          onClick={() => handleSelectRoute('news')}
        >
          <div className="os-widget-top">
            <span className="os-widget-kicker">
              <OsSwordsIcon size={15} />
              <span>デイコロ</span>
            </span>
            <span className="os-pill-badge is-dark">{todayColosseum.day}</span>
          </div>
          <div className="os-colosseum-body">
            <img
              src={assetPath(`/images/colosseum/${todayColosseum.id}.png`)}
              alt={todayColosseum.name}
              className="os-colosseum-img"
            />
            <div className="os-colosseum-meta">
              <strong>{todayColosseum.name}</strong>
              <small>{todayColosseum.attr}属性イベント</small>
            </div>
          </div>
        </button>

        {/* お知らせ (2x2) */}
        <button
          type="button"
          className="os-card os-widget is-2x2 is-interactive"
          onClick={() => handleSelectRoute('news')}
        >
          <div className="os-widget-top">
            <span className="os-widget-kicker">
              <OsNewsIcon size={15} />
              <span>お知らせ</span>
            </span>
            <span className="os-pill-badge">{NEWS_ITEMS.length}</span>
          </div>
          <ul className="os-mini-news">
            {NEWS_ITEMS.slice(0, 3).map((item) => (
              <li key={item.id}>
                <span className="os-mono">{item.date}</span>
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        </button>

        {/* デッキ倉庫 (2x1) */}
        <button
          type="button"
          className="os-card os-widget is-2x1 is-interactive"
          onClick={() => handleSelectRoute('deck')}
        >
          <div className="os-app-tile is-wide">
            <img
              src={assetPath('/images/pwa/deck.svg')}
              alt=""
              className="os-app-svg"
              width={28}
              height={28}
            />
            <div className="os-app-meta">
              <strong>デッキ倉庫</strong>
              <small className="os-mono">{SAMPLE_DECKS.length} 件</small>
            </div>
          </div>
        </button>

        {/* 文字生成 (1x1) */}
        <button
          type="button"
          className="os-card os-widget is-1x1 is-interactive"
          onClick={() => handleSelectRoute('font')}
        >
          <div className="os-app-tile">
            <img
              src={assetPath('/images/pwa/font.svg')}
              alt=""
              className="os-app-svg"
              width={30}
              height={30}
            />
            <strong>文字生成</strong>
          </div>
        </button>

        {/* 履歴書 (1x1) */}
        <button
          type="button"
          className="os-card os-widget is-1x1 is-interactive"
          onClick={() => handleSelectRoute('resume')}
        >
          <div className="os-app-tile">
            <img
              src={assetPath('/images/pwa/resume.svg')}
              alt=""
              className="os-app-svg"
              width={30}
              height={30}
            />
            <strong>履歴書</strong>
          </div>
        </button>

        {/* ピン留めデッキ (4x2) */}
        <button
          type="button"
          className="os-card os-widget is-4x2 is-interactive"
          onClick={() => handleSelectRoute('deck')}
        >
          <div className="os-widget-top">
            <div className="os-pinned-title">
              <img
                src={assetPath(`/images/deck-types/${pinnedDeck.deckType}.png`)}
                alt=""
                width={20}
                height={20}
              />
              <strong>{pinnedDeck.name}</strong>
            </div>
            <span className="os-pill-badge">カップ戦</span>
          </div>
          <div className="os-pinned-body">
            <div className="os-leader-preview">
              {pinnedLeader && (
                <>
                  <img
                    src={assetPath(`/images/bases/${pinnedLeader.attr}.png`)}
                    alt=""
                    className="os-piece-base"
                  />
                  <img
                    src={pieceImageUrl(pinnedLeader.id)}
                    alt={pinnedLeader.name}
                    className="os-piece-char"
                  />
                </>
              )}
            </div>
            <div className="os-pinned-stats os-mono">
              <div>
                <small>COST</small>
                <strong>{pinnedStats.baseCost}</strong>
              </div>
              <div>
                <small>HP</small>
                <strong>{pinnedStats.totalHp}</strong>
              </div>
              <div>
                <small>ATK</small>
                <strong>{pinnedStats.totalAtk}</strong>
              </div>
            </div>
          </div>
          <p className="os-pinned-comment">{pinnedDeck.comment}</p>
        </button>
      </div>

      {/* ガラス透過確認 & 色調整チューナー */}
      {renderTunerCard()}
    </div>
  );

  const renderSubRouteContent = () => {
    if (activeRoute === 'deck') {
      return (
        <div className="os-page-stack">
          <div className="os-subpage-bar">
            <h1>デッキ倉庫</h1>
            <Link href="/lab/" className="os-btn is-primary">
              <span>カード検証ラボを開く</span>
              <OsExternalIcon size={15} />
            </Link>
          </div>
          <div className="os-deck-list">
            {SAMPLE_DECKS.map((deck) => {
              const s = calcDeckSummary(deck);
              const leader = getSampleChar(deck.leaderId);
              return (
                <article key={deck.id} className="os-card os-deck-row">
                  <div className="os-leader-preview">
                    {leader && (
                      <>
                        <img
                          src={assetPath(`/images/bases/${leader.attr}.png`)}
                          alt=""
                          className="os-piece-base"
                        />
                        <img
                          src={pieceImageUrl(leader.id)}
                          alt={leader.name}
                          className="os-piece-char"
                        />
                      </>
                    )}
                  </div>
                  <div className="os-deck-row-main">
                    <div className="os-deck-row-head">
                      <strong>{deck.name}</strong>
                      <span className="os-pill-badge os-mono">COST {s.baseCost}</span>
                    </div>
                    <div className="os-deck-row-nums os-mono">
                      <span>HP {s.totalHp}</span>
                      <span>ATK {s.totalAtk}</span>
                      <span>{deck.createdAt}</span>
                    </div>
                    <p className="os-deck-row-comment">{deck.comment}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      );
    }

    if (activeRoute === 'font') {
      return (
        <div className="os-page-stack">
          <div className="os-subpage-bar">
            <h1>文字生成</h1>
            <button
              type="button"
              className="os-btn is-secondary"
              onClick={() => handleSelectRoute('home')}
            >
              ホームへ
            </button>
          </div>
          <div className="os-card os-font-stage">
            <div
              className="os-font-preview-box"
              style={{ fontSize: `${fontDemoSize}px` }}
            >
              {fontDemoText || 'otellia'}
            </div>
            <div className="os-font-controls">
              <input
                type="text"
                className="os-input"
                value={fontDemoText}
                onChange={(e) => setFontDemoText(e.target.value)}
                aria-label="生成テキスト"
              />
              <label className="os-slider-item">
                <div className="os-slider-meta">
                  <span>サイズ</span>
                  <output className="os-mono">{fontDemoSize}px</output>
                </div>
                <input
                  type="range"
                  min="20"
                  max="56"
                  value={fontDemoSize}
                  onChange={(e) => setFontDemoSize(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
        </div>
      );
    }

    if (activeRoute === 'resume') {
      return (
        <div className="os-page-stack">
          <div className="os-subpage-bar">
            <h1>履歴書</h1>
          </div>
          <div className="os-card os-resume-card">
            <div className="os-resume-grid">
              <div className="os-resume-tile">
                <small>STATUS</small>
                <strong>ダイヤモンドマスター</strong>
              </div>
              <div className="os-resume-tile">
                <small>CUP BEST</small>
                <strong className="os-mono">142位</strong>
              </div>
              <div className="os-resume-tile">
                <small>FAVORITE</small>
                <strong>神単 / 混合マナ</strong>
              </div>
              <div className="os-resume-tile">
                <small>PLAY STYLE</small>
                <strong>耐久・盤面管理</strong>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeRoute === 'news') {
      return (
        <div className="os-page-stack">
          <div className="os-subpage-bar">
            <h1>お知らせ・デイコロ周期</h1>
          </div>
          <div className="os-card">
            <ul className="os-news-list">
              {NEWS_ITEMS.map((item) => (
                <li key={item.id}>
                  <span className="os-pill-badge os-mono">{item.date}</span>
                  <span className="os-pill-badge">{item.tag}</span>
                  <strong>{item.title}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="os-card">
            <h2 className="os-subcard-title">直近のデイコロ予定</h2>
            <div className="os-colosseum-list">
              {COLOSSEUM_SCHEDULE.map((row) => (
                <div key={row.id} className="os-colosseum-row">
                  <span className="os-pill-badge is-dark">{row.day}</span>
                  <img
                    src={assetPath(`/images/colosseum/${row.id}.png`)}
                    alt={row.name}
                    width={36}
                    height={36}
                  />
                  <strong>{row.name}</strong>
                  <small>{row.attr}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="os-page-stack">
        <div className="os-subpage-bar">
          <h1>ABOUT</h1>
          <Link href="/lab/" className="os-btn is-primary">
            <span>詳細ラボ (/lab/)</span>
            <OsExternalIcon size={15} />
          </Link>
        </div>
        <div className="os-card os-about-card">
          <dl className="os-token-dl">
            <div>
              <dt>UI方針</dt>
              <dd>Apple Liquid Glass (操作層) × M3E (骨格)</dd>
            </div>
            <div>
              <dt>ヘッダー</dt>
              <dd className="os-mono">1本浮遊ピル / ロゴ 27px / 当たり判定 48px</dd>
            </div>
            <div>
              <dt>メニュー動線</dt>
              <dd className="os-mono">右下 58px FAB (≡⇄✕) ＋ 下詰め単層サイドバー</dd>
            </div>
            <div>
              <dt>同心円角丸</dt>
              <dd className="os-mono">
                {config.radiusOuter}px / {config.radiusInner}px / {config.radiusCtrl}px / pill
              </dd>
            </div>
          </dl>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`os-root ${phoneFrame ? 'is-phone-frame-mode' : ''}`}
      style={styleVars}
      data-theme={effectiveDark ? 'dark' : 'light'}
    >
      <div className={phoneFrame ? 'os-device-frame' : 'os-viewport-shell'}>
        {/* 1. 上部1本浮遊ピル型フロストガラス・ヘッダー */}
        <header className="os-header-wrap">
          <div className="os-header os-glass">
            <button
              type="button"
              className="os-logo-btn"
              onClick={() => handleSelectRoute('home')}
              aria-label="OTELLIA ホーム"
            >
              <Logo />
            </button>

            <div className="os-header-actions">
              <button
                type="button"
                className="os-header-hit"
                onClick={handleToggleTheme}
                aria-label={effectiveDark ? 'ライトテーマに切り替え' : 'ダークテーマに切り替え'}
                title={effectiveDark ? 'ライトテーマに切り替え' : 'ダークテーマに切り替え'}
              >
                {config.iconStyle === 'otellia' ? (
                  <ThemeIcon isDark={effectiveDark} />
                ) : effectiveDark ? (
                  <OsMoonIcon size={27} />
                ) : (
                  <OsSunIcon size={27} />
                )}
              </button>

              <button
                type="button"
                className="os-header-hit"
                onClick={() => {
                  setAccountToast(true);
                  window.setTimeout(() => setAccountToast(false), 1800);
                }}
                aria-label="アカウント"
                title="アカウント"
              >
                {config.iconStyle === 'otellia' ? <LoginIcon /> : <OsAccountIcon size={27} />}
              </button>
            </div>
          </div>

          {accountToast && (
            <div className="os-toast os-glass" role="status">
              アカウント状態: ゲストプレビュー
            </div>
          )}
        </header>

        {/* メインコンテンツ層（ガラス不使用・ソリッド面） */}
        <main className="os-main" ref={scrollerRef}>
          {activeRoute === 'home' ? renderHomeContent() : renderSubRouteContent()}
        </main>

        {/* 背面スクリム（メニュー開時） */}
        {menuOpen && (
          <div
            className="os-scrim"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* 2. 下詰め単層フロストガラス・サイドバー（右下FABの真上に出現） */}
        <nav
          id="os-bottom-sidebar"
          className={`os-sidebar os-glass ${menuOpen ? 'is-open' : ''}`}
          aria-label="メインナビゲーション"
          aria-hidden={!menuOpen}
        >
          <div className="os-sidebar-aux">
            <button
              type="button"
              className="os-aux-item"
              onClick={handleJumpToTuner}
              tabIndex={menuOpen ? 0 : -1}
            >
              <OsSlidersIcon size={18} />
              <span>ガラス・色調整</span>
            </button>
            <Link
              href="/lab/"
              className="os-aux-item"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <OsExternalIcon size={18} />
              <span>旧ラボ (/lab)</span>
            </Link>
          </div>

          <div className="os-sidebar-divider" />

          <ul className="os-nav-list">
            {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeRoute === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`os-nav-pill ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectRoute(id)}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 右下フローティング・ハンバーガー FAB (58x58px、同位置2回タップ開閉) */}
        <button
          ref={fabRef}
          type="button"
          className={`os-fab os-glass ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={menuOpen}
          aria-controls="os-bottom-sidebar"
        >
          <OsMenuMorphIcon open={menuOpen} size={27} />
        </button>
      </div>
    </div>
  );
}
