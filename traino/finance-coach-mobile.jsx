// Traino — Coach Finance · Mobile (iOS)
// 4 screens that mirror the desktop routes, designed for on-the-go use.

function MobFinSubnav({ active, theme }) {
  const t = theme;
  const items = [
    { id: 'dashboard', label: 'Painel' },
    { id: 'charges',   label: 'Cobranças' },
    { id: 'payouts',   label: 'Repasses' },
    { id: 'settings',  label: 'Conta' },
  ];
  return (
    <div style={{
      display: 'flex', gap: 4, padding: '0 16px 12px',
      overflowX: 'auto',
    }}>
      {items.map(it => (
        <button key={it.id} style={{
          padding: '8px 14px',
          border: `1px solid ${active === it.id ? 'transparent' : t.line}`,
          background: active === it.id ? t.chipBg : 'transparent',
          color: active === it.id ? t.chipInk : t.ink2,
          borderRadius: t.r.full,
          fontFamily: TOKENS.font.body, fontSize: 12, fontWeight: 600,
          flexShrink: 0,
        }}>{it.label}</button>
      ))}
    </div>
  );
}

// ─── 01 · Dashboard (mobile) ────────────────────────────────────────────
function CoachFinanceDashboardMobile({ theme }) {
  const t = theme;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <ProMobTopbar theme={t} title="Financeiro" sub="Maio · 2026"
        right={<IconButton theme={t} icon={<Icon.Plus size={16}/>} variant="accent" size={36}/>}/>

      <MobFinSubnav active="dashboard" theme={t}/>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 100px' }}>
        {/* Hero: this month received */}
        <div style={{
          padding: 20, background: t.chipBg, color: t.chipInk,
          borderRadius: t.r['2xl'], marginBottom: 12,
        }}>
          <div style={{ fontSize: 11, color: '#ffffff80', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Recebido em maio</div>
          <div style={{ fontFamily: TOKENS.font.display, fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.025em', marginTop: 10 }}>
            {brl(FIN.kpis.received.value)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 12 }}>
            <span style={{ color: '#ffffff90' }}>{FIN.kpis.received.delta} vs abril</span>
            <span style={{ color: t.accent, fontWeight: 700 }}>↗ ver evolução</span>
          </div>
        </div>

        {/* Grid 2x2 KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
          <MobKpi theme={t} label="A receber"  value={brlCompact(FIN.kpis.pending.value)}  sub="5 cobr." tone="warn"/>
          <MobKpi theme={t} label="Atrasado"   value={brlCompact(FIN.kpis.overdue.value)}  sub="1 cobr." tone="danger"/>
          <MobKpi theme={t} label="Próximo repasse" value={brlCompact(FIN.kpis.nextPayout.value)} sub={FIN.kpis.nextPayout.delta} tone="success"/>
          <MobKpi theme={t} label="No banco hoje" value={brlCompact(FIN.wallet.available)} sub="disponível" tone="neutral"/>
        </div>

        {/* Inadimplente */}
        {FIN.charges.filter(c => c.status === 'overdue').map(c => (
          <div key={c.id} style={{
            padding: 14, background: t.danger + '14',
            border: `1px solid ${t.danger + '40'}`,
            borderRadius: t.r.lg, marginBottom: 12,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <span style={{ width: 32, height: 32, borderRadius: 99, background: t.danger + '30', color: t.danger, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.Alert size={16}/>
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{c.student} está atrasado</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{brl(c.amount)} · 5 dias</div>
            </div>
            <Button theme={t} variant="danger" size="sm">Cobrar</Button>
          </div>
        ))}

        {/* Recent charges */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '8px 4px 8px' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>ÚLTIMAS COBRANÇAS</span>
          <span style={{ fontSize: 12, color: t.accent, fontWeight: 700 }}>Tudo →</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {FIN.charges.slice(0, 5).map(c => (
            <div key={c.id} style={{ padding: 12, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={c.student} size={32} theme={t}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: t.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.student}</div>
                <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{c.description}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, fontSize: 13, color: t.ink }}>{brl(c.amount)}</div>
                <PaymentStatusBadge status={c.status} theme={t} size="sm" style={{ marginTop: 2 }}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProMobNav theme={t} active="financeiro"/>
    </div>
  );
}

const MobKpi = ({ label, value, sub, tone = 'neutral', theme }) => {
  const t = theme;
  const colors = { neutral: t.ink, success: t.success, warn: t.warn, danger: t.danger };
  return (
    <div style={{ padding: 14, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>{label}</div>
      <div style={{ fontFamily: TOKENS.font.display, fontSize: 22, marginTop: 6, color: colors[tone], lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: 10, color: t.ink3, marginTop: 4, fontFamily: TOKENS.font.mono }}>{sub}</div>
    </div>
  );
};

// ─── 02 · Cobranças (mobile) ────────────────────────────────────────────
function CoachFinanceChargesMobile({ theme }) {
  const t = theme;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <ProMobTopbar theme={t} title="Cobranças" sub="Maio · 2026"
        right={<IconButton theme={t} icon={<Icon.Plus size={16}/>} variant="accent" size={36}/>}/>
      <MobFinSubnav active="charges" theme={t}/>

      <div style={{ padding: '0 16px 12px' }}>
        <Search theme={t} placeholder="Buscar aluno…" size="sm"/>
      </div>

      <div style={{ padding: '0 16px 12px', display: 'flex', gap: 6, overflowX: 'auto' }}>
        {['Todas · 15', 'Recebidas · 8', 'A receber · 5', 'Atrasadas · 1', 'Canceladas · 1'].map((f, i) => (
          <Chip theme={t} key={f} active={i === 0}>{f}</Chip>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 100px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {FIN.charges.map(c => (
            <div key={c.id} style={{ padding: 14, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={c.student} size={36} theme={t}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: t.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.student}</span>
                  <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, fontSize: 13, color: t.ink }}>{brl(c.amount)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>
                    {new Date(c.due).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                  </span>
                  <PaymentStatusBadge status={c.status} theme={t} size="sm"/>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProMobNav theme={t} active="financeiro"/>
    </div>
  );
}

// ─── 03 · Repasses (mobile) ─────────────────────────────────────────────
function CoachFinancePayoutsMobile({ theme }) {
  const t = theme;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <ProMobTopbar theme={t} title="Repasses" sub="Banco Inter · c/c **7421"/>
      <MobFinSubnav active="payouts" theme={t}/>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 100px' }}>
        {/* Wallet hero */}
        <div style={{ padding: 20, background: t.chipBg, color: t.chipInk, borderRadius: t.r['2xl'], marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: '#ffffff80', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Saldo disponível</div>
          <div style={{ fontFamily: TOKENS.font.display, fontSize: 48, lineHeight: 0.9, letterSpacing: '-0.025em', marginTop: 8 }}>{brl(FIN.wallet.available)}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12, color: '#ffffff90' }}>
            <span>+ {brl(FIN.wallet.pending)} em compensação</span>
          </div>
        </div>

        <div style={{ padding: 16, background: t.success + '14', border: `1px solid ${t.success}40`, borderRadius: t.r.lg, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <span style={{ width: 36, height: 36, borderRadius: 99, background: t.success + '30', color: t.success, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.Bolt size={18}/>
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>Próximo repasse · {brl(FIN.wallet.nextPayout)}</div>
            <div style={{ fontSize: 11, color: t.ink3 }}>Cai em {FIN.wallet.nextPayoutDate}</div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '8px 4px 8px' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>HISTÓRICO</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {FIN.payouts.map(p => {
            const date = new Date(p.est_arrival).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
            return (
              <div key={p.id} style={{ padding: 14, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 36, height: 36, borderRadius: t.r.md, background: t.surface2, color: t.ink3, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon.Bolt size={16}/>
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{date}</span>
                    <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, fontSize: 13, color: t.ink }}>{brl(p.amount * 0.94)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                    <span style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{p.count} cobranças · {p.period}</span>
                    <PayoutStatusBadge status={p.status} theme={t} size="sm"/>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProMobNav theme={t} active="financeiro"/>
    </div>
  );
}

// ─── 04 · Recebimentos / Settings (mobile) ──────────────────────────────
function CoachFinanceSettingsMobile({ theme, accountStatus = 'active' }) {
  const t = theme;
  const acc = FIN.account;
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <ProMobTopbar theme={t} title="Recebimentos"/>
      <MobFinSubnav active="settings" theme={t}/>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 100px' }}>
        {/* Status hero */}
        <div style={{
          padding: 20, background: t.surface, border: `1px solid ${t.line}`,
          borderRadius: t.r['2xl'], display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14,
        }}>
          <span style={{
            width: 52, height: 52, borderRadius: 99,
            background: accountStatus === 'active' ? t.success + '20' : t.warn + '20',
            color: accountStatus === 'active' ? t.success : t.warn,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>{accountStatus === 'active' ? <Icon.Check2 size={26}/> : <Icon.Alert size={26}/>}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>Status da conta</div>
            <div style={{ fontFamily: TOKENS.font.display, fontSize: 24, color: t.ink, letterSpacing: '-0.02em', marginTop: 2 }}>
              {STATUS.account[accountStatus].label}
            </div>
          </div>
        </div>

        {/* Bank */}
        <div style={{ padding: 16, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r['2xl'], marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <SectionTitle theme={t} style={{ marginBottom: 0 }}>DADOS BANCÁRIOS</SectionTitle>
            <IconButton theme={t} icon={<Icon.Edit size={14}/>} variant="ghost" size={28}/>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <KV theme={t} k="Banco"   v={acc.bank.bank_name} inline/>
            <KV theme={t} k="Agência" v={acc.bank.agency}    inline/>
            <KV theme={t} k="Conta"   v={`**${acc.bank.last4}`} inline mono/>
            <KV theme={t} k="Titular" v={acc.bank.holder}    inline/>
          </div>
        </div>

        {/* Stripe */}
        <div style={{ padding: 16, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r['2xl'], marginBottom: 14 }}>
          <SectionTitle theme={t}>INTEGRAÇÃO</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 40, height: 40, borderRadius: t.r.md, background: '#635BFF', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.Stripe size={20}/>
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>Stripe Connect</div>
              <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{acc.provider_account_id}</div>
            </div>
            <Badge theme={t} tone="success" size="sm">Ativo</Badge>
          </div>
        </div>

        {/* Schedule */}
        <div style={{ padding: 16, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r['2xl'], marginBottom: 14 }}>
          <SectionTitle theme={t}>CRONOGRAMA DE REPASSE</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['Semanal · toda segunda', true],
              ['Diário · dias úteis', false],
              ['Mensal · dia 5', false],
            ].map(([l, a], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: `1.5px solid ${a ? t.accent : t.line}`, background: a ? t.accent + '0a' : 'transparent', borderRadius: t.r.md }}>
                <span style={{ width: 18, height: 18, borderRadius: 99, border: `2px solid ${a ? t.accent : t.line2}`, background: a ? t.accent : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  {a && <Icon.Check size={10} strokeWidth={3} style={{color:'#fff'}}/>}
                </span>
                <span style={{ fontSize: 13, color: t.ink, fontWeight: 600 }}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        <Button theme={t} variant="outline" size="md" block iconRight={<Icon.ExternalLink size={14}/>}>Abrir Stripe Dashboard</Button>
      </div>

      <ProMobNav theme={t} active="financeiro"/>
    </div>
  );
}

Object.assign(window, {
  CoachFinanceDashboardMobile, CoachFinanceChargesMobile,
  CoachFinancePayoutsMobile, CoachFinanceSettingsMobile,
  MobFinSubnav, MobKpi,
});
