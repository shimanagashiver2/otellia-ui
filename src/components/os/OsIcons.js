function IconBase({ size = 27, strokeWidth = 2, className = '', children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function OsSunIcon({ size = 27 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2" />
      <path d="M12 19.5v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2.5 12h2" />
      <path d="M19.5 12h2" />
      <path d="m4.93 19.07 1.41-1.41" />
      <path d="m17.66 6.34 1.41-1.41" />
    </IconBase>
  );
}

export function OsMoonIcon({ size = 27 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M20.2 14.4A8.2 8.2 0 0 1 9.6 3.8a8.5 8.5 0 1 0 10.6 10.6Z" />
    </IconBase>
  );
}

export function OsAccountIcon({ size = 27 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5.5 19.5a6.5 6.5 0 0 1 13 0" />
    </IconBase>
  );
}

/* ≡ ⇄ ✕ 同位置モーフィング・ハンバーガー (27px, stroke-width: 2) */
export function OsMenuMorphIcon({ open, size = 27 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={`os-morph-svg ${open ? 'is-open' : ''}`}
      aria-hidden="true"
    >
      <line className="morph-line line-top" x1="4" y1="7" x2="20" y2="7" />
      <line className="morph-line line-mid" x1="4" y1="12" x2="20" y2="12" />
      <line className="morph-line line-bot" x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

export function OsHomeIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M6 9.5v9.5a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9.5" />
    </IconBase>
  );
}

export function OsDeckIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </IconBase>
  );
}

export function OsFontIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M5 6V4h14v2" />
      <path d="M12 4v16" />
      <path d="M9 20h6" />
    </IconBase>
  );
}

export function OsResumeIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <circle cx="9.5" cy="9.5" r="2" />
      <path d="M14 9h3" />
      <path d="M7.5 15h9" />
      <path d="M7.5 17.5h6" />
    </IconBase>
  );
}

export function OsNewsIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M18 14V9.5a6 6 0 1 0-12 0V14l-2 2.5h16L18 14Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </IconBase>
  );
}

export function OsAboutIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5" />
      <circle cx="12" cy="8" r="0.6" fill="currentColor" stroke="none" />
    </IconBase>
  );
}

export function OsSlidersIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
      <circle cx="9" cy="7" r="2" fill="var(--surface-1, #fff)" />
      <circle cx="15" cy="12" r="2" fill="var(--surface-1, #fff)" />
      <circle cx="10" cy="17" r="2" fill="var(--surface-1, #fff)" />
    </IconBase>
  );
}

export function OsSwordsIcon({ size = 20 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" y1="19" x2="19" y2="13" />
      <line x1="16" y1="16" x2="20" y2="20" />
      <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5" />
      <line x1="5" y1="14" x2="9" y2="18" />
      <line x1="7" y1="17" x2="4" y2="20" />
    </IconBase>
  );
}

export function OsExternalIcon({ size = 18 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </IconBase>
  );
}

export function OsCopyIcon({ size = 16 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </IconBase>
  );
}

export function OsResetIcon({ size = 16 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </IconBase>
  );
}

export function OsCheckIcon({ size = 16 }) {
  return (
    <IconBase size={size} strokeWidth={2}>
      <path d="m5 12.5 4.2 4.2L19 7" />
    </IconBase>
  );
}
