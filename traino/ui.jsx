// Traino — UI primitives library. Theme-aware via {theme} prop.

const { useState: _us, useRef: _ur, useEffect: _ue, useMemo: _um } = React;

// ─── Button ─────────────────────────────────────────────────────────────
function Button({
  children, variant = 'primary', size = 'md', icon, iconRight, theme,
  block, onClick, disabled, style = {}, loading,
}) {
  const t = theme;
  const sizes = {
    sm: { h: 32, px: 12, fs: 13, gap: 6, rad: t.r.md },
    md: { h: 40, px: 16, fs: 14, gap: 8, rad: t.r.lg },
    lg: { h: 48, px: 20, fs: 15, gap: 10, rad: t.r.xl },
    xl: { h: 56, px: 24, fs: 16, gap: 10, rad: t.r['2xl'] },
  }[size];
  const variants = {
    primary:   { bg: t.accent, fg: t.accentInk, bd: 'transparent' },
    secondary: { bg: t.chipBg, fg: t.chipInk, bd: 'transparent' },
    ghost:     { bg: 'transparent', fg: t.ink, bd: 'transparent' },
    outline:   { bg: 'transparent', fg: t.ink, bd: t.line2 },
    danger:    { bg: t.danger, fg: '#fff', bd: 'transparent' },
    success:   { bg: t.success, fg: '#fff', bd: 'transparent' },
  };
  const v = variants[variant] || variants.primary;
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: sizes.gap,
        height: sizes.h,
        padding: `0 ${sizes.px}px`,
        fontFamily: TOKENS.font.body,
        fontWeight: 600,
        fontSize: sizes.fs,
        letterSpacing: '-0.01em',
        background: v.bg,
        color: v.fg,
        border: `1px solid ${v.bd}`,
        borderRadius: sizes.rad,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        width: block ? '100%' : 'auto',
        transition: 'transform .08s, opacity .15s, background .15s',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {loading ? <Spinner size={sizes.fs} color={v.fg} /> : icon}
      {children}
      {iconRight}
    </button>
  );
}

function IconButton({ icon, size = 36, variant = 'ghost', theme, onClick, ring, style = {}, badge }) {
  const t = theme;
  const variants = {
    ghost:     { bg: 'transparent', fg: t.ink, bd: 'transparent' },
    surface:   { bg: t.surface, fg: t.ink, bd: t.line },
    outline:   { bg: 'transparent', fg: t.ink, bd: t.line2 },
    accent:    { bg: t.accent, fg: t.accentInk, bd: 'transparent' },
    solid:     { bg: t.chipBg, fg: t.chipInk, bd: 'transparent' },
  };
  const v = variants[variant];
  return (
    <button onClick={onClick} style={{
      width: size, height: size,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: v.bg, color: v.fg,
      border: `1px solid ${v.bd}`,
      borderRadius: t.r.full,
      cursor: 'pointer',
      position: 'relative',
      ...style,
    }}>
      {icon}
      {badge && <span style={{
        position: 'absolute', top: 6, right: 6,
        width: 8, height: 8, borderRadius: 99,
        background: t.accent, border: `2px solid ${v.bg}`,
      }}/>}
    </button>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────
function Card({ children, theme, style = {}, p = 20, hoverable, tone = 'surface', radius }) {
  const t = theme;
  const bgs = { surface: t.surface, surface2: t.surface2, surface3: t.surface3, ink: t.chipBg };
  const inkColors = { surface: t.ink, surface2: t.ink, surface3: t.ink, ink: t.chipInk };
  return (
    <div style={{
      background: bgs[tone],
      color: inkColors[tone],
      border: tone === 'ink' ? 'none' : `1px solid ${t.line}`,
      borderRadius: radius || t.r['2xl'],
      padding: p,
      ...style,
    }}>{children}</div>
  );
}

// ─── Badge / Chip / Tag ─────────────────────────────────────────────────
function Badge({ children, tone = 'neutral', theme, size = 'md', icon, style = {} }) {
  const t = theme;
  const tones = {
    neutral: { bg: t.surface2, fg: t.ink2, bd: t.line },
    accent:  { bg: t.accent + '1a', fg: t.accent, bd: 'transparent' },
    success: { bg: t.success + '1a', fg: t.success, bd: 'transparent' },
    warn:    { bg: t.warn + '1a', fg: t.warn, bd: 'transparent' },
    danger:  { bg: t.danger + '1a', fg: t.danger, bd: 'transparent' },
    info:    { bg: t.info + '1a', fg: t.info, bd: 'transparent' },
    solid:   { bg: t.chipBg, fg: t.chipInk, bd: 'transparent' },
    invert:  { bg: t.ink, fg: t.inkInv, bd: 'transparent' },
  };
  const v = tones[tone];
  const sizes = { sm: { fs: 11, h: 20, px: 8 }, md: { fs: 12, h: 24, px: 10 }, lg: { fs: 13, h: 28, px: 12 } }[size];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      height: sizes.h, padding: `0 ${sizes.px}px`,
      borderRadius: t.r.full,
      background: v.bg, color: v.fg, border: `1px solid ${v.bd}`,
      fontFamily: TOKENS.font.body, fontSize: sizes.fs, fontWeight: 600,
      letterSpacing: '-0.005em', whiteSpace: 'nowrap',
      ...style,
    }}>{icon}{children}</span>
  );
}

function Chip({ children, active, theme, onClick, icon }) {
  const t = theme;
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      height: 32, padding: '0 12px',
      borderRadius: t.r.full,
      background: active ? t.chipBg : 'transparent',
      color: active ? t.chipInk : t.ink2,
      border: `1px solid ${active ? 'transparent' : t.line}`,
      fontFamily: TOKENS.font.body, fontSize: 13, fontWeight: 600,
      cursor: 'pointer', whiteSpace: 'nowrap',
    }}>{icon}{children}</button>
  );
}

// ─── Input ─────────────────────────────────────────────────────────────
function Input({ label, value, onChange, placeholder, type = 'text', icon, iconRight, theme, error, help, size = 'md', style = {} }) {
  const t = theme;
  const h = { sm: 36, md: 44, lg: 52 }[size];
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: TOKENS.font.body }}>
      {label && <span style={{ fontSize: 12, fontWeight: 600, color: t.ink2, letterSpacing: '-0.005em' }}>{label}</span>}
      <span style={{
        display: 'flex', alignItems: 'center',
        height: h, padding: `0 14px`, gap: 10,
        background: t.surface,
        border: `1px solid ${error ? t.danger : t.line}`,
        borderRadius: t.r.lg,
        color: t.ink,
        ...style,
      }}>
        {icon && <span style={{ color: t.ink3, display: 'inline-flex' }}>{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1, minWidth: 0,
            border: 'none', outline: 'none', background: 'transparent',
            fontFamily: TOKENS.font.body, fontSize: 14, color: t.ink,
            letterSpacing: '-0.01em',
          }}
        />
        {iconRight && <span style={{ color: t.ink3, display: 'inline-flex' }}>{iconRight}</span>}
      </span>
      {(help || error) && <span style={{ fontSize: 11, color: error ? t.danger : t.ink3 }}>{error || help}</span>}
    </label>
  );
}

function Textarea({ label, value, onChange, placeholder, theme, rows = 4 }) {
  const t = theme;
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontFamily: TOKENS.font.body }}>
      {label && <span style={{ fontSize: 12, fontWeight: 600, color: t.ink2 }}>{label}</span>}
      <textarea
        value={value} onChange={e => onChange && onChange(e.target.value)} placeholder={placeholder} rows={rows}
        style={{
          background: t.surface,
          border: `1px solid ${t.line}`,
          borderRadius: t.r.lg,
          padding: '12px 14px',
          fontFamily: TOKENS.font.body, fontSize: 14, color: t.ink,
          resize: 'vertical', outline: 'none',
        }}
      />
    </label>
  );
}

// ─── Switch / Checkbox / Radio ─────────────────────────────────────────
function Switch({ checked, onChange, theme }) {
  const t = theme;
  return (
    <button onClick={() => onChange && onChange(!checked)} style={{
      width: 44, height: 26, borderRadius: 99,
      background: checked ? t.accent : t.line2,
      border: 'none', cursor: 'pointer',
      position: 'relative', padding: 0, transition: 'background .15s',
    }}>
      <span style={{
        position: 'absolute', top: 3, left: checked ? 21 : 3,
        width: 20, height: 20, borderRadius: 99,
        background: '#fff',
        transition: 'left .15s',
      }}/>
    </button>
  );
}

function Checkbox({ checked, onChange, theme, label }) {
  const t = theme;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontFamily: TOKENS.font.body, fontSize: 13, color: t.ink }}>
      <span onClick={() => onChange && onChange(!checked)} style={{
        width: 20, height: 20, borderRadius: 6,
        border: `1.5px solid ${checked ? t.accent : t.line2}`,
        background: checked ? t.accent : 'transparent',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {checked && <Icon.Check size={14} strokeWidth={3} style={{ color: '#fff' }} />}
      </span>
      {label}
    </label>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────
function Tabs({ items, active, onChange, theme, variant = 'pill', size = 'md' }) {
  const t = theme;
  if (variant === 'underline') {
    return (
      <div style={{
        display: 'flex', gap: 24, borderBottom: `1px solid ${t.line}`,
        fontFamily: TOKENS.font.body,
      }}>
        {items.map(it => {
          const id = typeof it === 'string' ? it : it.id;
          const lbl = typeof it === 'string' ? it : it.label;
          const isActive = active === id;
          return (
            <button key={id} onClick={() => onChange && onChange(id)} style={{
              background: 'transparent', border: 'none',
              padding: '12px 0',
              color: isActive ? t.ink : t.ink3,
              fontSize: 14, fontWeight: 600, letterSpacing: '-0.005em',
              cursor: 'pointer', position: 'relative',
            }}>
              {lbl}
              {isActive && <span style={{
                position: 'absolute', bottom: -1, left: 0, right: 0,
                height: 2, background: t.accent, borderRadius: 2,
              }}/>}
            </button>
          );
        })}
      </div>
    );
  }
  // pill (segmented)
  const hH = size === 'sm' ? 32 : 40;
  return (
    <div style={{
      display: 'inline-flex', gap: 4,
      padding: 4, background: t.surface2,
      borderRadius: t.r.full,
      border: `1px solid ${t.line}`,
    }}>
      {items.map(it => {
        const id = typeof it === 'string' ? it : it.id;
        const lbl = typeof it === 'string' ? it : it.label;
        const isActive = active === id;
        return (
          <button key={id} onClick={() => onChange && onChange(id)} style={{
            height: hH, padding: '0 14px',
            border: 'none', borderRadius: t.r.full,
            background: isActive ? t.chipBg : 'transparent',
            color: isActive ? t.chipInk : t.ink2,
            fontFamily: TOKENS.font.body, fontSize: size === 'sm' ? 12 : 13, fontWeight: 600,
            cursor: 'pointer', letterSpacing: '-0.005em',
          }}>{lbl}</button>
        );
      })}
    </div>
  );
}

// ─── Progress / Spinner ─────────────────────────────────────────────────
function Progress({ value = 0, theme, height = 8, color, label }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontFamily: TOKENS.font.body }}>
      {label && <span style={{ fontSize: 11, color: t.ink3 }}>{label}</span>}
      <div style={{ height, background: t.surface3, borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${Math.min(100, value)}%`, background: color || t.accent, borderRadius: 99 }}/>
      </div>
    </div>
  );
}

function Ring({ value = 0, size = 72, stroke = 8, theme, color, children }) {
  const t = theme;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} stroke={t.surface3} strokeWidth={stroke} fill="none"/>
        <circle cx={size/2} cy={size/2} r={r} stroke={color || t.accent} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - value/100)} strokeLinecap="round"/>
      </svg>
      <div style={{ position: 'relative', textAlign: 'center', color: t.ink }}>{children}</div>
    </div>
  );
}

function Spinner({ size = 14, color = 'currentColor' }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      border: `2px solid ${color}40`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'tspin 1s linear infinite',
    }}>
      <style>{`@keyframes tspin { to { transform: rotate(360deg); } }`}</style>
    </span>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────
function Skeleton({ w = '100%', h = 16, r = 8, theme, style = {} }) {
  const t = theme;
  return (
    <span style={{
      display: 'inline-block', width: w, height: h, borderRadius: r,
      background: `linear-gradient(90deg, ${t.surface2}, ${t.surface3}, ${t.surface2})`,
      backgroundSize: '200% 100%',
      animation: 'tshim 1.5s ease-in-out infinite',
      ...style,
    }}>
      <style>{`@keyframes tshim { 0% { background-position: 200% 0 } 100% { background-position: -200% 0 } }`}</style>
    </span>
  );
}

// ─── Empty / Loading / Error states ─────────────────────────────────────
function EmptyState({ icon, title, body, action, theme, compact }) {
  const t = theme;
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: compact ? 8 : 14, padding: compact ? 24 : 40,
      textAlign: 'center', fontFamily: TOKENS.font.body,
    }}>
      {icon && <div style={{
        width: 56, height: 56, borderRadius: t.r['2xl'],
        background: t.surface2, color: t.ink3,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${t.line}`,
      }}>{icon}</div>}
      <div style={{ fontWeight: 700, fontSize: compact ? 14 : 18, color: t.ink, letterSpacing: '-0.01em' }}>{title}</div>
      {body && <div style={{ fontSize: 13, color: t.ink3, maxWidth: 320, lineHeight: 1.5 }}>{body}</div>}
      {action}
    </div>
  );
}

// ─── Modal ─────────────────────────────────────────────────────────────
function Modal({ children, theme, title, subtitle, onClose, width = 480, footer, style = {} }) {
  const t = theme;
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'rgba(8, 6, 0, 0.55)',
      backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24, zIndex: 10,
    }}>
      <div style={{
        width, maxWidth: '100%',
        background: t.surface,
        border: `1px solid ${t.line}`,
        borderRadius: t.r['2xl'],
        boxShadow: '0 30px 80px -20px rgba(0,0,0,.35)',
        fontFamily: TOKENS.font.body,
        ...style,
      }}>
        <div style={{
          padding: '20px 24px', display: 'flex', alignItems: 'start',
          justifyContent: 'space-between', gap: 16,
          borderBottom: title ? `1px solid ${t.line}` : 'none',
        }}>
          <div>
            {title && <div style={{ fontSize: 17, fontWeight: 700, color: t.ink, letterSpacing: '-0.01em' }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 13, color: t.ink3, marginTop: 2 }}>{subtitle}</div>}
          </div>
          {onClose && <IconButton icon={<Icon.X size={18} />} theme={t} onClick={onClose} variant="ghost" size={32} />}
        </div>
        <div style={{ padding: 24, color: t.ink2, fontSize: 14, lineHeight: 1.55 }}>{children}</div>
        {footer && <div style={{ padding: '16px 24px', borderTop: `1px solid ${t.line}`, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>{footer}</div>}
      </div>
    </div>
  );
}

// ─── Toast ─────────────────────────────────────────────────────────────
function Toast({ tone = 'success', title, body, theme, onClose }) {
  const t = theme;
  const tones = {
    success: { bg: t.success, icon: <Icon.Check2 size={20} /> },
    error:   { bg: t.danger, icon: <Icon.Alert size={20} /> },
    info:    { bg: t.info, icon: <Icon.Info size={20} /> },
    warn:    { bg: t.warn, icon: <Icon.Alert size={20} /> },
  };
  const v = tones[tone];
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 12,
      background: t.chipBg, color: t.chipInk,
      borderRadius: t.r['2xl'],
      padding: '14px 18px 14px 14px',
      boxShadow: '0 14px 40px -10px rgba(0,0,0,.4)',
      fontFamily: TOKENS.font.body,
      maxWidth: 380,
    }}>
      <span style={{
        width: 36, height: 36, borderRadius: 99,
        background: v.bg, color: '#fff',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{v.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{title}</div>
        {body && <div style={{ fontSize: 12, color: '#ffffff99', marginTop: 2 }}>{body}</div>}
      </div>
      {onClose && <IconButton icon={<Icon.X size={16}/>} theme={{...t, ink: t.chipInk}} onClick={onClose} size={28}/>}
    </div>
  );
}

// ─── Table ─────────────────────────────────────────────────────────────
function Table({ columns, rows, theme, rowAction, dense, style = {} }) {
  const t = theme;
  return (
    <div style={{
      background: t.surface,
      border: `1px solid ${t.line}`,
      borderRadius: t.r['2xl'],
      overflow: 'hidden',
      fontFamily: TOKENS.font.body,
      ...style,
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: t.surface2 }}>
            {columns.map(c => (
              <th key={c.key} style={{
                textAlign: c.align || 'left',
                padding: dense ? '10px 12px' : '14px 16px',
                fontSize: 11, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.06em',
                color: t.ink3,
                borderBottom: `1px solid ${t.line}`,
                width: c.width,
              }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} onClick={() => rowAction && rowAction(r)} style={{
              borderTop: i ? `1px solid ${t.line}` : 'none',
              cursor: rowAction ? 'pointer' : 'default',
            }}>
              {columns.map(c => (
                <td key={c.key} style={{
                  padding: dense ? '10px 12px' : '14px 16px',
                  textAlign: c.align || 'left',
                  color: t.ink2, fontWeight: 500, verticalAlign: 'middle',
                }}>{c.render ? c.render(r) : r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Stat ─────────────────────────────────────────────────────────────
function Stat({ label, value, delta, theme, icon, tone, style = {} }) {
  const t = theme;
  const isPos = delta && !String(delta).startsWith('-');
  return (
    <div style={{
      background: tone === 'invert' ? t.chipBg : t.surface,
      color: tone === 'invert' ? t.chipInk : t.ink,
      border: tone === 'invert' ? 'none' : `1px solid ${t.line}`,
      borderRadius: t.r['2xl'], padding: 18,
      display: 'flex', flexDirection: 'column', gap: 12,
      fontFamily: TOKENS.font.body, minHeight: 116,
      ...style,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 12, color: tone === 'invert' ? '#ffffff99' : t.ink3, fontWeight: 600, letterSpacing: '-0.005em' }}>{label}</span>
        {icon}
      </div>
      <div style={{
        fontFamily: TOKENS.font.display, fontSize: 36, letterSpacing: '-0.02em',
        lineHeight: 1, fontWeight: 400,
      }}>{value}</div>
      {delta && <div style={{
        fontSize: 12, fontWeight: 600,
        color: isPos ? t.success : t.danger,
        display: 'inline-flex', alignItems: 'center', gap: 4,
      }}>
        {isPos ? <Icon.ArrowUp size={12} strokeWidth={2.5}/> : <Icon.ArrowDown size={12} strokeWidth={2.5}/>}
        {delta}
      </div>}
    </div>
  );
}

// ─── Section / Divider / Container ─────────────────────────────────────
function Divider({ theme, style = {} }) {
  return <hr style={{ border: 'none', height: 1, background: theme.line, margin: 0, ...style }} />;
}

function SectionTitle({ children, theme, action, style = {} }) {
  const t = theme;
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: TOKENS.font.body, marginBottom: 12, ...style,
    }}>
      <h3 style={{
        margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: t.ink3,
      }}>{children}</h3>
      {action}
    </div>
  );
}

// ─── Spark / Mini chart ─────────────────────────────────────────────────
function Spark({ data = [], width = 200, height = 60, theme, color, fill }) {
  const t = theme;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return [x, y];
  });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const area = d + ` L${width} ${height} L0 ${height} Z`;
  const c = color || t.accent;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {fill !== false && <path d={area} fill={c} opacity={0.12}/>}
      <path d={d} fill="none" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ─── Bars chart ─────────────────────────────────────────────────────────
function Bars({ data = [], labels = [], height = 80, theme, color, gap = 6, max }) {
  const t = theme;
  const m = max || Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap, height, fontFamily: TOKENS.font.mono }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%' }}>
            <div style={{
              width: '100%', height: `${(v / m) * 100}%`,
              background: color || t.accent, borderRadius: t.r.sm,
              minHeight: 2,
            }}/>
          </div>
          {labels[i] && <span style={{ fontSize: 9, color: t.ink3 }}>{labels[i]}</span>}
        </div>
      ))}
    </div>
  );
}

// ─── Search input (compact) ────────────────────────────────────────────
function Search({ placeholder = 'Buscar', theme, value, onChange, size = 'md', style = {} }) {
  const t = theme;
  const h = { sm: 34, md: 40, lg: 48 }[size];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      height: h, padding: '0 14px',
      background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.full,
      color: t.ink3,
      ...style,
    }}>
      <Icon.Search size={16}/>
      <input value={value || ''} onChange={(e) => onChange && onChange(e.target.value)} placeholder={placeholder} style={{
        border: 'none', outline: 'none', background: 'transparent', flex: 1,
        fontFamily: TOKENS.font.body, fontSize: 13, color: t.ink, minWidth: 0,
      }}/>
      <span style={{
        fontFamily: TOKENS.font.mono, fontSize: 10,
        padding: '2px 6px', borderRadius: 4,
        background: t.surface2, border: `1px solid ${t.line}`,
        color: t.ink3,
      }}>⌘K</span>
    </span>
  );
}

// ─── Pill nav item (for sidebars) ──────────────────────────────────────
function NavItem({ icon, label, badge, active, theme, onClick, compact }) {
  const t = theme;
  return (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12, width: '100%',
      padding: compact ? '8px 12px' : '10px 14px',
      border: 'none',
      background: active ? t.chipBg : 'transparent',
      color: active ? t.chipInk : t.ink2,
      borderRadius: t.r.full,
      fontFamily: TOKENS.font.body, fontSize: 13.5, fontWeight: 600,
      cursor: 'pointer', textAlign: 'left',
      letterSpacing: '-0.005em',
    }}>
      <span style={{ display: 'inline-flex', color: active ? t.chipInk : t.ink3 }}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {badge != null && <span style={{
        fontSize: 11, fontWeight: 700,
        padding: '2px 7px', borderRadius: 99,
        background: active ? t.accent : t.line2,
        color: active ? t.accentInk : t.ink2,
      }}>{badge}</span>}
    </button>
  );
}

Object.assign(window, {
  Button, IconButton, Card, Badge, Chip, Input, Textarea,
  Switch, Checkbox, Tabs, Progress, Ring, Spinner, Skeleton,
  EmptyState, Modal, Toast, Table, Stat, Divider, SectionTitle,
  Spark, Bars, Search, NavItem,
});
