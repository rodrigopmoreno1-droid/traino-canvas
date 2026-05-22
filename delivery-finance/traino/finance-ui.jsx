// Traino — Finance: reusable UI components
// FinancialKpiCard, TransactionTable, PaymentStatusBadge, PayoutStatusBadge,
// CreateChargeModal, PaymentMethodSelector, EmptyFinancialState,
// FinancialAlert, BillingHistory, CheckoutSummary, ReceiptCard, FeeBreakdown

// ─── PaymentStatusBadge / PayoutStatusBadge ────────────────────────────
function PaymentStatusBadge({ status, theme, kind = 'charge', size = 'md' }) {
  const meta = STATUS[kind] && STATUS[kind][status];
  if (!meta) return null;
  return (
    <Badge theme={theme} tone={meta.tone} size={size}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: 'currentColor', display: 'inline-block' }} />
      {meta.label}
    </Badge>
  );
}

function PayoutStatusBadge({ status, theme, size = 'md' }) {
  return <PaymentStatusBadge status={status} theme={theme} kind="payout" size={size} />;
}

function TxStatusBadge({ status, theme, size = 'md' }) {
  return <PaymentStatusBadge status={status} theme={theme} kind="transaction" size={size} />;
}

function AccountStatusBadge({ status, theme, size = 'md' }) {
  return <PaymentStatusBadge status={status} theme={theme} kind="account" size={size} />;
}

// ─── FinancialKpiCard ──────────────────────────────────────────────────
// Bigger than the generic Stat. Used at the top of finance dashboards.
function FinancialKpiCard({ label, value, delta, sub, tone = 'neutral', icon, theme, hint }) {
  const t = theme;
  const tones = {
    neutral: { fg: t.ink, bg: t.surface },
    invert:  { fg: t.chipInk, bg: t.chipBg },
    success: { fg: t.ink, bg: t.surface, accent: t.success },
    warn:    { fg: t.ink, bg: t.surface, accent: t.warn },
    danger:  { fg: t.ink, bg: t.surface, accent: t.danger },
  };
  const v = tones[tone];
  return (
    <div style={{
      padding: 20,
      background: v.bg,
      color: v.fg,
      border: tone === 'invert' ? 'none' : `1px solid ${t.line}`,
      borderRadius: t.r['2xl'],
      display: 'flex', flexDirection: 'column', gap: 12,
      fontFamily: TOKENS.font.body, minHeight: 120,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{
          fontSize: 11, color: tone === 'invert' ? '#ffffff99' : t.ink3,
          fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>{label}</span>
        {icon && <span style={{
          width: 30, height: 30, borderRadius: t.r.full,
          background: v.accent ? v.accent + '20' : (tone === 'invert' ? '#ffffff14' : t.surface2),
          color: v.accent || t.ink3,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>{icon}</span>}
      </div>
      <div style={{
        fontFamily: TOKENS.font.display,
        fontSize: 40, lineHeight: 0.9, letterSpacing: '-0.025em',
        color: v.accent || v.fg,
      }}>{value}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6 }}>
        {delta && <span style={{
          fontFamily: TOKENS.font.mono, fontSize: 11, fontWeight: 700,
          color: v.accent || t.success,
        }}>{delta}</span>}
        {sub && <span style={{ fontSize: 11, color: tone === 'invert' ? '#ffffff99' : t.ink3 }}>{sub}</span>}
      </div>
      {hint && <div style={{
        marginTop: 4, padding: '6px 10px', borderRadius: t.r.md,
        background: tone === 'invert' ? '#ffffff14' : t.surface2,
        fontSize: 11, color: tone === 'invert' ? '#ffffff99' : t.ink3,
        display: 'flex', alignItems: 'center', gap: 6,
      }}>{hint}</div>}
    </div>
  );
}

// ─── FeeBreakdown ──────────────────────────────────────────────────────
// Used in Create Charge modal + Charge detail to show coach how much they'll receive.
function FeeBreakdown({ amount, method, theme, compact }) {
  const t = theme;
  const b = calcBreakdown(amount || 0, method || 'pix');
  return (
    <div style={{
      padding: compact ? 12 : 16,
      background: t.surface2,
      borderRadius: t.r.lg,
      border: `1px dashed ${t.line2}`,
      display: 'flex', flexDirection: 'column', gap: 8,
      fontFamily: TOKENS.font.body, fontSize: 13,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: t.ink2 }}>
        <span>Valor cobrado</span>
        <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 600 }}>{brl(b.gross)}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: t.ink3, fontSize: 12 }}>
        <span>Taxa Traino · {(b.traePct * 100).toFixed(1).replace('.0','')}%</span>
        <span style={{ fontFamily: TOKENS.font.mono }}>- {brl(b.trae)}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: t.ink3, fontSize: 12 }}>
        <span>Taxa do pagamento · {(b.providerPct * 100).toFixed(2)}%</span>
        <span style={{ fontFamily: TOKENS.font.mono }}>- {brl(b.provider)}</span>
      </div>
      <div style={{ height: 1, background: t.line, margin: '4px 0' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', color: t.ink, fontWeight: 700 }}>
        <span>Você recebe</span>
        <span style={{ fontFamily: TOKENS.font.mono, color: t.success }}>{brl(b.net)}</span>
      </div>
    </div>
  );
}

// ─── PaymentMethodSelector ─────────────────────────────────────────────
function PaymentMethodSelector({ value, onChange, theme, methods = ['pix', 'cartao_credito'], compact }) {
  const t = theme;
  const meta = {
    pix:            { label: 'Pix',            sub: 'Aprovação na hora · taxa menor', icon: <Icon.Lightning size={20}/> },
    cartao_credito: { label: 'Cartão crédito', sub: 'À vista ou em até 12x',          icon: <Icon.Money size={20}/> },
    cartao_debito:  { label: 'Cartão débito',  sub: 'Débito na conta',                 icon: <Icon.Money size={20}/> },
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : `repeat(${methods.length}, 1fr)`, gap: 8 }}>
      {methods.map(m => {
        const active = value === m;
        const data = meta[m];
        return (
          <button key={m} onClick={() => onChange && onChange(m)} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 16px', textAlign: 'left',
            background: active ? t.chipBg : t.surface,
            color: active ? t.chipInk : t.ink,
            border: `1.5px solid ${active ? t.chipBg : t.line}`,
            borderRadius: t.r.lg,
            cursor: 'pointer',
            fontFamily: TOKENS.font.body,
          }}>
            <span style={{
              width: 38, height: 38, borderRadius: t.r.md,
              background: active ? t.accent + '30' : t.surface2,
              color: active ? '#fff' : t.ink3,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>{data.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>{data.label}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{data.sub}</div>
            </div>
            <span style={{
              width: 18, height: 18, borderRadius: 99,
              border: `2px solid ${active ? t.accent : t.line2}`,
              background: active ? t.accent : 'transparent',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {active && <Icon.Check size={10} strokeWidth={3} style={{ color: '#fff' }} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── EmptyFinancialState ───────────────────────────────────────────────
function EmptyFinancialState({ icon, title, body, action, theme }) {
  const t = theme;
  return (
    <div style={{
      padding: 48, textAlign: 'center',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
      fontFamily: TOKENS.font.body,
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: t.r['2xl'],
        background: t.accent + '14', color: t.accent,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>{icon || <Icon.Money size={28}/>}</div>
      <div>
        <div style={{ fontSize: 19, fontWeight: 700, color: t.ink, letterSpacing: '-0.01em' }}>{title}</div>
        {body && <div style={{ fontSize: 13, color: t.ink3, marginTop: 6, maxWidth: 380, lineHeight: 1.5 }}>{body}</div>}
      </div>
      {action}
    </div>
  );
}

// ─── FinancialAlert ────────────────────────────────────────────────────
// Surfaces critical financial state at the top of pages.
function FinancialAlert({ tone = 'warn', title, body, action, icon, theme, dismissable }) {
  const t = theme;
  const tones = {
    warn:    { bg: t.warn + '14',    bd: t.warn + '40',    fg: t.warn,    icon: <Icon.Alert size={18}/> },
    danger:  { bg: t.danger + '14',  bd: t.danger + '40',  fg: t.danger,  icon: <Icon.Alert size={18}/> },
    info:    { bg: t.info + '14',    bd: t.info + '40',    fg: t.info,    icon: <Icon.Info size={18}/> },
    success: { bg: t.success + '14', bd: t.success + '40', fg: t.success, icon: <Icon.Check2 size={18}/> },
  };
  const v = tones[tone];
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 14,
      padding: '14px 18px',
      background: v.bg,
      border: `1px solid ${v.bd}`,
      borderRadius: t.r.lg,
      fontFamily: TOKENS.font.body,
    }}>
      <span style={{
        width: 32, height: 32, borderRadius: t.r.full,
        background: v.fg + '20', color: v.fg,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>{icon || v.icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: t.ink, letterSpacing: '-0.01em' }}>{title}</div>
        {body && <div style={{ fontSize: 12, color: t.ink2, marginTop: 4, lineHeight: 1.5 }}>{body}</div>}
      </div>
      {action && <div>{action}</div>}
      {dismissable && <IconButton icon={<Icon.X size={14}/>} theme={t} size={28}/>}
    </div>
  );
}

// ─── TransactionTable ──────────────────────────────────────────────────
// Used in dashboard + history. Single component, configurable columns.
function TransactionTable({ rows = [], theme, kind = 'charge', dense, showInvoice = true, onClickRow }) {
  const t = theme;
  if (!rows.length) return null;
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }) : '—';
  return (
    <div style={{
      background: t.surface,
      border: `1px solid ${t.line}`,
      borderRadius: t.r['2xl'],
      overflow: 'hidden',
      fontFamily: TOKENS.font.body,
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: t.surface2 }}>
            {['Aluno', 'Descrição', 'Valor', 'Vencimento', 'Método', 'Status', showInvoice && 'Recibo'].filter(Boolean).map((c, i, arr) => (
              <th key={c} style={{
                textAlign: c === 'Valor' ? 'right' : 'left',
                padding: dense ? '10px 14px' : '14px 18px',
                fontSize: 10, fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.08em',
                color: t.ink3,
                borderBottom: `1px solid ${t.line}`,
              }}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id} onClick={() => onClickRow && onClickRow(r)} style={{
              borderTop: i ? `1px solid ${t.line}` : 'none',
              cursor: onClickRow ? 'pointer' : 'default',
            }}>
              <td style={{ padding: dense ? '10px 14px' : '14px 18px', verticalAlign: 'middle' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={r.student} size={28} theme={t}/>
                  <span style={{ fontSize: 13, fontWeight: 600, color: t.ink }}>{r.student}</span>
                </div>
              </td>
              <td style={{ padding: dense ? '10px 14px' : '14px 18px', color: t.ink2 }}>{r.description}</td>
              <td style={{
                padding: dense ? '10px 14px' : '14px 18px',
                fontFamily: TOKENS.font.mono, fontWeight: 700, color: t.ink, textAlign: 'right',
              }}>{brl(r.amount)}</td>
              <td style={{ padding: dense ? '10px 14px' : '14px 18px', color: t.ink2, fontFamily: TOKENS.font.mono, fontSize: 12 }}>{formatDate(r.due)}</td>
              <td style={{ padding: dense ? '10px 14px' : '14px 18px', color: t.ink3, fontSize: 12 }}>
                {r.method ? (FINANCE_FEES[r.method]?.label || r.method) : '—'}
              </td>
              <td style={{ padding: dense ? '10px 14px' : '14px 18px' }}>
                <PaymentStatusBadge status={r.status} theme={t} kind={kind} size="sm"/>
              </td>
              {showInvoice && <td style={{ padding: dense ? '10px 14px' : '14px 18px' }}>
                {r.invoice ? (
                  <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{r.invoice}</span>
                ) : <span style={{ color: t.ink4 }}>—</span>}
              </td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── CreateChargeModal ─────────────────────────────────────────────────
function CreateChargeModal({ theme, onClose, accountActive = true }) {
  const t = theme;
  const [student, setStudent] = React.useState('Aline Bonfim');
  const [amount, setAmount] = React.useState(540);
  const [due, setDue] = React.useState('2026-05-30');
  const [method, setMethod] = React.useState('pix');
  const [desc, setDesc] = React.useState('Mensalidade · Junho');

  if (!accountActive) {
    return (
      <Modal theme={t} title="Configurar recebimentos" subtitle="É preciso ativar sua conta antes de criar cobranças" onClose={onClose} width={520}
        footer={<>
          <Button theme={t} variant="ghost" onClick={onClose}>Agora não</Button>
          <Button theme={t} variant="primary">Configurar recebimentos</Button>
        </>}>
        <FinancialAlert theme={t} tone="warn"
          title="Conta ainda não está ativa"
          body="Configure seus dados de recebimento (banco + verificação) para começar a cobrar seus alunos pela Traino."
        />
      </Modal>
    );
  }

  return (
    <Modal theme={t} title="Cobrar aluno" subtitle="Crie uma cobrança avulsa ou recorrente" onClose={onClose} width={560}
      footer={<>
        <Button theme={t} variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button theme={t} variant="primary" icon={<Icon.Send size={14}/>}>Enviar cobrança</Button>
      </>}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input theme={t} label="Aluno" value={student} onChange={setStudent} icon={<Icon.User size={16}/>}/>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Input theme={t} label="Valor (R$)" value={String(amount)} onChange={(v) => setAmount(Number(v) || 0)} icon={<Icon.Money size={16}/>}/>
          <Input theme={t} label="Vencimento" value={due} onChange={setDue} icon={<Icon.Calendar size={16}/>}/>
        </div>
        <Input theme={t} label="Descrição" value={desc} onChange={setDesc}/>
        <div>
          <span style={{ fontSize: 12, fontWeight: 600, color: t.ink2, letterSpacing: '-0.005em', marginBottom: 6, display: 'block' }}>Como o aluno pode pagar</span>
          <PaymentMethodSelector theme={t} value={method} onChange={setMethod}/>
        </div>
        <FeeBreakdown theme={t} amount={amount} method={method}/>
        <Checkbox theme={t} checked={true} label="Repetir todo mês até cancelar"/>
      </div>
    </Modal>
  );
}

// ─── BillingHistory (student) ──────────────────────────────────────────
function BillingHistory({ rows = [], theme, compact }) {
  const t = theme;
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }) : '—';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontFamily: TOKENS.font.body }}>
      {rows.map(r => (
        <div key={r.id} style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: compact ? '10px 14px' : '14px 16px',
          background: t.surface,
          border: `1px solid ${t.line}`,
          borderRadius: t.r.lg,
        }}>
          <span style={{
            width: 38, height: 38, borderRadius: t.r.md,
            background: r.status === 'paid' ? t.success + '20' : t.warn + '20',
            color: r.status === 'paid' ? t.success : t.warn,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            {r.status === 'paid' ? <Icon.Check2 size={18}/> : <Icon.Clock size={18}/>}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.ink }}>{r.description}</div>
            <div style={{ fontSize: 11, color: t.ink3, marginTop: 2 }}>
              {r.status === 'paid' ? `Pago em ${formatDate(r.paid_at)}` : `Vence ${formatDate(r.due)}`}
              {r.method && r.status === 'paid' && ` · via ${FINANCE_FEES[r.method]?.label || r.method}`}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, fontSize: 14, color: t.ink }}>{brl(r.amount)}</div>
            <PaymentStatusBadge status={r.status} theme={t} size="sm" style={{ marginTop: 2 }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── CheckoutSummary (student) ─────────────────────────────────────────
function CheckoutSummary({ charge, theme }) {
  const t = theme;
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
  return (
    <div style={{
      padding: 20, background: t.chipBg, color: t.chipInk,
      borderRadius: t.r['2xl'],
      fontFamily: TOKENS.font.body,
    }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#ffffff70' }}>Total a pagar</div>
      <div style={{
        fontFamily: TOKENS.font.display, fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.025em',
        marginTop: 10, marginBottom: 14,
      }}>{brl(charge.amount)}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
        <Row k="Descrição" v={charge.description} theme={t} dark/>
        <Row k="Professor"  v={charge.coach_name || 'Renata Lacerda'} theme={t} dark/>
        <Row k="Vencimento" v={formatDate(charge.due)} theme={t} dark/>
      </div>
    </div>
  );
}

const Row = ({ k, v, dark, theme }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
    <span style={{ color: dark ? '#ffffff90' : theme?.ink3 }}>{k}</span>
    <span style={{ color: dark ? '#fff' : theme?.ink, fontWeight: 600 }}>{v}</span>
  </div>
);

// ─── ReceiptCard ───────────────────────────────────────────────────────
function ReceiptCard({ charge, theme }) {
  const t = theme;
  const formatDate = (d) => d ? new Date(d).toLocaleString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
  return (
    <div style={{
      padding: 24,
      background: t.surface,
      border: `1px solid ${t.line}`,
      borderRadius: t.r['2xl'],
      fontFamily: TOKENS.font.body,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 11, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Recibo · {charge.invoice || charge.id}</div>
          <div style={{ fontFamily: TOKENS.font.display, fontSize: 36, marginTop: 8, lineHeight: 1, letterSpacing: '-0.025em' }}>{brl(charge.amount)}</div>
        </div>
        <Badge theme={t} tone="success" size="md">
          <Icon.Check2 size={12}/> Pago
        </Badge>
      </div>

      <div style={{ height: 1, background: t.line, margin: '20px 0' }}/>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
        <Row k="Aluno"       v={charge.student} theme={t}/>
        <Row k="Descrição"   v={charge.description} theme={t}/>
        <Row k="Método"      v={FINANCE_FEES[charge.method]?.label || charge.method} theme={t}/>
        <Row k="Pago em"     v={formatDate(charge.paid_at)} theme={t}/>
        <Row k="Transação"   v={charge.tx} theme={t}/>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Baixar PDF</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Send size={14}/>}>Reenviar e-mail</Button>
      </div>
    </div>
  );
}

Object.assign(window, {
  PaymentStatusBadge, PayoutStatusBadge, TxStatusBadge, AccountStatusBadge,
  FinancialKpiCard, FeeBreakdown, PaymentMethodSelector,
  EmptyFinancialState, FinancialAlert,
  TransactionTable, CreateChargeModal, BillingHistory,
  CheckoutSummary, ReceiptCard,
});
