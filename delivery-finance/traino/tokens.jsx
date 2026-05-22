// Traino — Design tokens + foundational primitives
// Round, friendly, editorial-sport. Anton display + Inter Tight body + JetBrains Mono caption.

const TOKENS = {
  // Spacing scale (px)
  s: { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 32, 8: 40, 9: 48, 10: 64, 11: 80, 12: 96 },
  // Radius — rounded everything
  r: { sm: 8, md: 12, lg: 16, xl: 20, '2xl': 28, '3xl': 36, full: 999 },
  // Type
  font: {
    display: '"Anton", "Bebas Neue", system-ui, sans-serif',
    body: '"Inter Tight", system-ui, -apple-system, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
};

// Theme palettes — Light is the user-warm bege; Dark is athletic black.
const palettes = {
  light: {
    bg:        '#f4f0e8',
    surface:   '#ffffff',
    surface2:  '#faf6ee',
    surface3:  '#ece6d7',
    line:      '#e0d9c8',
    line2:     '#cdc4ae',
    ink:       '#15140f',
    ink2:      '#3a3528',
    ink3:      '#7a715f',
    ink4:      '#a39880',
    inkInv:    '#fdfaf1',
    accent:    '#E11D48',
    accentInk: '#ffffff',
    success:   '#0E8A5A',
    warn:      '#D97706',
    danger:    '#B91C1C',
    info:      '#1E40AF',
    chipBg:    '#1a1812',
    chipInk:   '#fdfaf1',
  },
  dark: {
    bg:        '#0e0d0a',
    surface:   '#17150f',
    surface2:  '#1f1c14',
    surface3:  '#2a2619',
    line:      '#2f2b1f',
    line2:     '#403a29',
    ink:       '#fdfaf1',
    ink2:      '#dcd5c2',
    ink3:      '#a39880',
    ink4:      '#6f6750',
    inkInv:    '#15140f',
    accent:    '#E11D48',
    accentInk: '#ffffff',
    success:   '#3ECF8E',
    warn:      '#F59E0B',
    danger:    '#F87171',
    info:      '#60A5FA',
    chipBg:    '#f4f0e8',
    chipInk:   '#15140f',
  },
};

function useTheme(themeName = 'light', accent, radius) {
  const p = palettes[themeName] || palettes.light;
  return React.useMemo(() => ({
    ...p,
    accent: accent || p.accent,
    r: radius != null ? {
      sm: Math.max(4, Math.round(8 * radius)),
      md: Math.max(6, Math.round(12 * radius)),
      lg: Math.max(8, Math.round(16 * radius)),
      xl: Math.max(10, Math.round(20 * radius)),
      '2xl': Math.max(12, Math.round(28 * radius)),
      '3xl': Math.max(16, Math.round(36 * radius)),
      full: 999,
    } : TOKENS.r,
    font: TOKENS.font,
  }), [themeName, accent, radius, p]);
}

// ─── Logo ─────────────────────────────────────────────────────────────
function TrainoLogo({ size = 24, theme, color }) {
  const t = theme || palettes.light;
  const c = color || t.ink;
  const a = t.accent;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <svg width={size * 1.2} height={size * 1.2} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="19" fill={c} />
        <path d="M11 16 L20 16 L20 12 L28 20 L20 28 L20 24 L11 24 Z" fill={a} />
      </svg>
      <span style={{
        fontFamily: TOKENS.font.display,
        fontWeight: 400,
        letterSpacing: '-0.02em',
        fontSize: size,
        color: c,
        lineHeight: 1,
      }}>TRAINO</span>
    </span>
  );
}

// ─── Avatar with initials + deterministic color ─────────────────────────
const AVATAR_COLORS = [
  '#E11D48', '#F97316', '#0EA5E9', '#10B981', '#8B5CF6',
  '#EC4899', '#F59E0B', '#14B8A6', '#6366F1', '#84CC16',
];
function avatarColor(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}
function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function Avatar({ name = '?', size = 36, ring, theme, square = false }) {
  const t = theme || palettes.light;
  const bg = avatarColor(name);
  return (
    <span
      style={{
        width: size, height: size,
        borderRadius: square ? size * 0.28 : '50%',
        background: bg,
        color: '#fff',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: TOKENS.font.body,
        fontWeight: 700,
        fontSize: size * 0.36,
        letterSpacing: '-0.01em',
        flexShrink: 0,
        outline: ring ? `2px solid ${t.surface}` : 'none',
        outlineOffset: ring ? -2 : 0,
        boxShadow: ring ? `0 0 0 4px ${ring}` : 'none',
        userSelect: 'none',
      }}
    >{initials(name)}</span>
  );
}

// ─── Phone frame for mobile artboards ─────────────────────────────────
function Phone({ children, theme, label, statusInk }) {
  const t = theme || palettes.light;
  const ink = statusInk || t.ink;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg,
      borderRadius: t.r['3xl'],
      overflow: 'hidden',
      position: 'relative',
      display: 'flex', flexDirection: 'column',
      fontFamily: TOKENS.font.body,
      color: t.ink,
    }}>
      {/* Status bar */}
      <div style={{
        height: 44,
        flexShrink: 0,
        padding: '14px 28px 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        fontSize: 14,
        fontWeight: 600,
        color: ink,
      }}>
        <span>9:41</span>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center', fontSize: 11 }}>
          <svg width="18" height="11" viewBox="0 0 18 11" fill="none"><path d="M1 4.5C2 3.5 5 1.5 9 1.5s7 2 8 3" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/><path d="M4 7C5 6 7 5 9 5s4 1 5 2" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/><circle cx="9" cy="9.5" r="1" fill={ink}/></svg>
          <svg width="14" height="11" viewBox="0 0 14 11" fill="none"><path d="M1 1l12 9M1 10l12-9" stroke={ink} strokeWidth="1.2" strokeLinecap="round"/></svg>
          <span style={{
            width: 22, height: 11, border: `1.2px solid ${ink}`,
            borderRadius: 3, position: 'relative',
            display: 'inline-block',
          }}>
            <span style={{ position: 'absolute', inset: 1.5, width: '85%', background: ink, borderRadius: 1.5 }}/>
          </span>
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}

Object.assign(window, {
  TOKENS, palettes, useTheme, TrainoLogo, Avatar, avatarColor, initials, Phone,
});
