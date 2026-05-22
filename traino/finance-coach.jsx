// Traino — Coach Finance · Desktop
// Replaces the old ProFinanceiro. 4 routes + variants.
// Architecture mirrors Stripe Connect: charges, transactions, payouts, accounts.

// ─── Local sub-nav for /coach/finance/* ────────────────────────────────
function FinanceSubnav({ active, theme, accountStatus = 'active' }) {
  const t = theme;
  const items = [
    { id: 'dashboard', label: 'Painel',           icon: <Icon.Home size={14}/> },
    { id: 'charges',   label: 'Cobranças',        icon: <Icon.Doc size={14}/> },
    { id: 'payouts',   label: 'Repasses',         icon: <Icon.Bolt size={14}/> },
    { id: 'settings',  label: 'Recebimentos',     icon: <Icon.Settings size={14}/> },
  ];
  return (
    <div style={{
      display: 'flex', gap: 6, padding: '0 0 16px',
      borderBottom: `1px solid ${t.line}`,
      marginBottom: 18, alignItems: 'center', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {items.map(it => (
          <button key={it.id} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            height: 36, padding: '0 14px',
            border: `1px solid ${active === it.id ? 'transparent' : t.line}`,
            background: active === it.id ? t.chipBg : 'transparent',
            color: active === it.id ? t.chipInk : t.ink2,
            borderRadius: t.r.full,
            fontFamily: TOKENS.font.body, fontSize: 13, fontWeight: 600,
            cursor: 'pointer',
          }}>{it.icon}{it.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: t.ink3 }}>
        <span>Conta:</span>
        <AccountStatusBadge status={accountStatus} theme={t} size="sm"/>
      </div>
    </div>
  );
}

// ─── 01 · DASHBOARD · /coach/finance ───────────────────────────────────
function CoachFinanceDashboard({ theme, accountStatus = 'active', showModal = false, empty = false }) {
  const t = theme;
  if (empty) return <CoachFinanceDashboardEmpty theme={t} accountStatus={accountStatus}/>;
  return (
    <ProShell theme={t} active="financeiro"
      sub="Receita · Maio · 2026"
      title="Financeiro"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Settings size={14}/>}>Configurar recebimentos</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Cobrar aluno</Button>
      </>}>
      <FinanceSubnav active="dashboard" theme={t} accountStatus={accountStatus}/>

      {accountStatus !== 'active' && (
        <FinancialAlert theme={t} tone={accountStatus === 'error' ? 'danger' : 'warn'}
          title={accountStatus === 'pending_verification' ? 'Estamos verificando seus dados' : 'Conta de recebimento pendente'}
          body="Enquanto isso, você pode criar cobranças mas o dinheiro só será liberado após verificação."
          action={<Button theme={t} variant="primary" size="sm">Concluir verificação</Button>}
        />
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginTop: accountStatus !== 'active' ? 14 : 0 }}>
        <FinancialKpiCard theme={t} label="Recebido · mai" value={brl(FIN.kpis.received.value)}
          delta={FIN.kpis.received.delta} sub={FIN.kpis.received.sub}
          tone="invert" icon={<Icon.Check2 size={16} style={{color:'#fff'}}/>}/>
        <FinancialKpiCard theme={t} label="A receber"      value={brl(FIN.kpis.pending.value)}
          delta={FIN.kpis.pending.delta} sub={FIN.kpis.pending.sub}
          tone="warn" icon={<Icon.Clock size={16}/>}/>
        <FinancialKpiCard theme={t} label="Atrasado"       value={brl(FIN.kpis.overdue.value)}
          delta={FIN.kpis.overdue.delta} sub={FIN.kpis.overdue.sub}
          tone="danger" icon={<Icon.Alert size={16}/>}/>
        <FinancialKpiCard theme={t} label="Próximo repasse" value={brl(FIN.kpis.nextPayout.value)}
          delta={FIN.kpis.nextPayout.delta} sub={FIN.kpis.nextPayout.sub}
          tone="success" icon={<Icon.Bolt size={16}/>}/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, marginTop: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          {/* Revenue chart */}
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>RECEITA · 12 MESES</SectionTitle>
              <Tabs theme={t} items={['3m','6m','12m','24m']} active="12m" size="sm"/>
            </div>
            <Bars theme={t} data={FIN.monthly.map(v => v/1000)} labels={FIN.monthLabels} height={120}/>
          </Card>

          {/* Recent transactions */}
          <Card theme={t} p={0} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, flex: 1 }}>
            <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${t.line}` }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>ÚLTIMAS COBRANÇAS</SectionTitle>
              <Button theme={t} variant="ghost" size="sm" iconRight={<Icon.ChevronRight size={14}/>}>Ver todas</Button>
            </div>
            <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
              <TransactionTable theme={t} rows={FIN.charges.slice(0, 7)} dense showInvoice={false}/>
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          {/* Inadimplentes */}
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>INADIMPLENTES</SectionTitle>
            {FIN.charges.filter(c => c.status === 'overdue').map(c => (
              <div key={c.id} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${t.line}` }}>
                <Avatar name={c.student} size={32} theme={t}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: t.ink }}>{c.student}</div>
                  <div style={{ fontSize: 11, color: t.danger, fontWeight: 600 }}>5 dias atrasado · {brl(c.amount)}</div>
                </div>
                <Button theme={t} variant="outline" size="sm">Cobrar</Button>
              </div>
            ))}
            <Button theme={t} variant="ghost" size="sm" block style={{ marginTop: 10 }}>Régua de cobrança</Button>
          </Card>

          {/* Alertas financeiros */}
          <Card theme={t} p={20} tone="surface2">
            <SectionTitle theme={t}>ATIVIDADE</SectionTitle>
            {FIN.events.slice(0, 4).map((e, i) => {
              const map = {
                paid:    { c: 'success', i: 'Check2' },
                overdue: { c: 'danger',  i: 'Alert' },
                payout:  { c: 'info',    i: 'Bolt' },
                failed:  { c: 'danger',  i: 'X' },
              }[e.type];
              return (
                <div key={e.id} style={{ display: 'flex', gap: 10, alignItems: 'start', padding: '10px 0', borderBottom: i < 3 ? `1px solid ${t.line}` : 'none' }}>
                  <span style={{ width: 26, height: 26, borderRadius: 99, background: t[map.c] + '20', color: t[map.c], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {React.createElement(Icon[map.i], { size: 12 })}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: t.ink }}>{e.title}</div>
                    <div style={{ fontSize: 11, color: t.ink3 }}>{e.desc}</div>
                  </div>
                  <span style={{ fontSize: 10, color: t.ink4 }}>{e.at}</span>
                </div>
              );
            })}
          </Card>

          {/* Next payout */}
          <Card theme={t} p={20} tone="surface">
            <SectionTitle theme={t}>PRÓXIMO REPASSE</SectionTitle>
            <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 0.9, letterSpacing: '-0.025em', color: t.ink }}>
              {brl(FIN.wallet.nextPayout)}
            </div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 6 }}>
              Cai em <strong style={{ color: t.ink }}>{FIN.wallet.nextPayoutDate}</strong> · Banco Inter · ag 0001 · c/c **7421
            </div>
            <Button theme={t} variant="outline" size="sm" block style={{ marginTop: 12 }} iconRight={<Icon.ChevronRight size={14}/>}>Ver repasses</Button>
          </Card>
        </div>
      </div>

      {showModal && <CreateChargeModal theme={t} accountActive={accountStatus === 'active'}/>}
    </ProShell>
  );
}

// ─── 01b · DASHBOARD vazio (sem cobranças ainda) ───────────────────────
function CoachFinanceDashboardEmpty({ theme, accountStatus = 'not_configured' }) {
  const t = theme;
  return (
    <ProShell theme={t} active="financeiro" sub="Receita · começando agora" title="Financeiro">
      <FinanceSubnav active="dashboard" theme={t} accountStatus={accountStatus}/>
      <FinancialAlert theme={t} tone="warn"
        title="Sua conta de recebimento ainda não está configurada"
        body="Para começar a receber pagamentos pela Traino, conecte sua conta bancária. Leva menos de 5 minutos."
        action={<Button theme={t} variant="primary" size="sm">Configurar agora</Button>}
      />
      <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
        <EmptyFinancialState theme={t}
          icon={<Icon.Money size={32}/>}
          title="Você ainda não emitiu cobranças"
          body="Crie sua primeira cobrança avulsa ou conecte um plano recorrente para começar a faturar pela Traino."
          action={<div style={{ display: 'flex', gap: 8 }}>
            <Button theme={t} variant="outline" size="md" icon={<Icon.Doc size={14}/>}>Como funciona</Button>
            <Button theme={t} variant="primary" size="md" icon={<Icon.Plus size={14}/>}>Criar primeira cobrança</Button>
          </div>}
        />
      </div>
    </ProShell>
  );
}

// ─── 02 · CHARGES · /coach/finance/charges ─────────────────────────────
function CoachFinanceCharges({ theme, showModal = false, accountStatus = 'active' }) {
  const t = theme;
  const filters = ['Todas', 'Recebido', 'A receber', 'Atrasado', 'Cancelado'];
  const counts = { Todas: FIN.charges.length, Recebido: FIN.charges.filter(c => c.status === 'paid').length, 'A receber': FIN.charges.filter(c => c.status === 'pending').length, Atrasado: FIN.charges.filter(c => c.status === 'overdue').length, Cancelado: FIN.charges.filter(c => c.status === 'canceled').length };
  return (
    <ProShell theme={t} active="financeiro" sub={`${FIN.charges.length} cobranças no mês`} title="Cobranças"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar CSV</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Nova cobrança</Button>
      </>}>
      <FinanceSubnav active="charges" theme={t} accountStatus={accountStatus}/>

      {/* Filter row */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
        <Search theme={t} placeholder="Buscar por aluno, descrição ou recibo" style={{ flex: 1, maxWidth: 420 }}/>
        <div style={{ display: 'flex', gap: 6 }}>
          {filters.map(f => (
            <Chip theme={t} key={f} active={f === 'Todas'}>{f} <span style={{
              fontFamily: TOKENS.font.mono, fontSize: 10, color: 'inherit', opacity: 0.5, marginLeft: 4,
            }}>{counts[f]}</span></Chip>
          ))}
        </div>
        <div style={{ flex: 1 }}/>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Filter size={14}/>}>Período: Maio</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Sort size={14}/>}>Vencimento</Button>
      </div>

      {/* Stat strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        <MiniStat theme={t} label="Total emitido" value="R$ 13.420,00"/>
        <MiniStat theme={t} label="Total recebido" value="R$ 9.080,00" tone="success"/>
        <MiniStat theme={t} label="Em aberto" value="R$ 3.640,00" tone="warn"/>
        <MiniStat theme={t} label="Atrasado" value="R$ 700,00" tone="danger"/>
      </div>

      <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
        <TransactionTable theme={t} rows={FIN.charges} onClickRow={() => {}}/>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 4px 0' }}>
        <span style={{ fontSize: 12, color: t.ink3 }}>Mostrando {FIN.charges.length} de {FIN.charges.length} cobranças</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <Button theme={t} variant="outline" size="sm" icon={<Icon.ChevronLeft size={14}/>}>Anterior</Button>
          <Button theme={t} variant="outline" size="sm" iconRight={<Icon.ChevronRight size={14}/>}>Próxima</Button>
        </div>
      </div>

      {showModal && <CreateChargeModal theme={t} accountActive={accountStatus === 'active'}/>}
    </ProShell>
  );
}

const MiniStat = ({ label, value, tone = 'neutral', theme }) => {
  const t = theme;
  const colors = { neutral: t.ink, success: t.success, warn: t.warn, danger: t.danger };
  return (
    <div style={{ padding: '12px 16px', background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>{label}</div>
      <div style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, fontSize: 18, color: colors[tone], marginTop: 4 }}>{value}</div>
    </div>
  );
};

// ─── 03 · PAYOUTS · /coach/finance/payouts ─────────────────────────────
function CoachFinancePayouts({ theme, accountStatus = 'active' }) {
  const t = theme;
  return (
    <ProShell theme={t} active="financeiro" sub="Repasses semanais · Banco Inter ag 0001 c/c **7421" title="Repasses"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Settings size={14}/>}>Mudar dados bancários</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar extrato</Button>
      </>}>
      <FinanceSubnav active="payouts" theme={t} accountStatus={accountStatus}/>

      {/* Wallet summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        <FinancialKpiCard theme={t} label="Saldo disponível" value={brl(FIN.wallet.available)}
          sub="Pode ir no próximo repasse" tone="invert"
          icon={<Icon.Money size={16} style={{color:'#fff'}}/>}
          hint={<><Icon.Info size={12}/> Cai automaticamente toda segunda</>}/>
        <FinancialKpiCard theme={t} label="Em compensação" value={brl(FIN.wallet.pending)}
          sub="Aguardando D+2 dos cartões" tone="warn"
          icon={<Icon.Clock size={16}/>}/>
        <FinancialKpiCard theme={t} label="Repasse de 27/mai" value={brl(FIN.wallet.nextPayout)}
          delta="em 6 dias" sub="Próximo · automático" tone="success"
          icon={<Icon.Bolt size={16}/>}/>
      </div>

      {/* Payout settings */}
      <Card theme={t} p={18} style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 40, height: 40, borderRadius: t.r.full, background: t.success + '20', color: t.success, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.Check2 size={20}/>
          </span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Repasses automáticos · semanais (toda segunda)</div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 2 }}>
              Banco Inter · ag 0001 · c/c **7421 · Renata Lacerda
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Switch theme={t} checked={true}/>
          <Button theme={t} variant="outline" size="sm">Mudar frequência</Button>
        </div>
      </Card>

      {/* Payouts table */}
      <Card theme={t} p={0} style={{ marginTop: 14, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${t.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <SectionTitle theme={t} style={{ marginBottom: 0 }}>HISTÓRICO DE REPASSES</SectionTitle>
          <Tabs theme={t} items={['Tudo', 'Pagos', 'A caminho', 'Falhas']} active="Tudo" size="sm"/>
        </div>
        <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, fontFamily: TOKENS.font.body }}>
            <thead>
              <tr style={{ background: t.surface2 }}>
                {['Data prevista', 'Período', 'Valor bruto', 'Taxas', 'Valor líquido', 'Status', 'Referência'].map(c => (
                  <th key={c} style={{
                    textAlign: c.includes('Valor') ? 'right' : 'left',
                    padding: '12px 18px', fontSize: 10, fontWeight: 700,
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    color: t.ink3, borderBottom: `1px solid ${t.line}`,
                  }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIN.payouts.map((p, i) => {
                const date = new Date(p.est_arrival).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: '2-digit' });
                const fees = Math.round(p.amount * 0.06 * 100) / 100;
                const net = p.amount - fees;
                return (
                  <tr key={p.id} style={{ borderTop: i ? `1px solid ${t.line}` : 'none' }}>
                    <td style={{ padding: '14px 18px', fontFamily: TOKENS.font.mono, color: t.ink, fontWeight: 600 }}>{date}</td>
                    <td style={{ padding: '14px 18px', color: t.ink2 }}>{p.period} · <span style={{ color: t.ink3 }}>{p.count} cobr.</span></td>
                    <td style={{ padding: '14px 18px', fontFamily: TOKENS.font.mono, textAlign: 'right', color: t.ink2 }}>{brl(p.amount)}</td>
                    <td style={{ padding: '14px 18px', fontFamily: TOKENS.font.mono, textAlign: 'right', color: t.ink3, fontSize: 12 }}>- {brl(fees)}</td>
                    <td style={{ padding: '14px 18px', fontFamily: TOKENS.font.mono, textAlign: 'right', color: t.ink, fontWeight: 700 }}>{brl(net)}</td>
                    <td style={{ padding: '14px 18px' }}><PayoutStatusBadge status={p.status} theme={t} size="sm"/></td>
                    <td style={{ padding: '14px 18px', fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{p.ref}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </ProShell>
  );
}

// ─── 04 · SETTINGS · /coach/finance/settings ───────────────────────────
function CoachFinanceSettings({ theme, accountStatus = 'active' }) {
  const t = theme;
  const status = accountStatus;
  const acc = FIN.account;

  return (
    <ProShell theme={t} active="financeiro" sub="Conta de recebimento + dados bancários" title="Recebimentos"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.ExternalLink size={14}/>}>Abrir Stripe Dashboard</Button>
      </>}>
      <FinanceSubnav active="settings" theme={t} accountStatus={status}/>

      {/* Account status hero */}
      <Card theme={t} p={24} style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 14 }}
        tone={status === 'active' ? 'surface' : 'surface2'}>
        <span style={{
          width: 56, height: 56, borderRadius: t.r.full,
          background: status === 'active' ? t.success + '20' : status === 'error' ? t.danger + '20' : t.warn + '20',
          color: status === 'active' ? t.success : status === 'error' ? t.danger : t.warn,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}>{status === 'active' ? <Icon.Check2 size={28}/> : <Icon.Alert size={28}/>}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>Status da conta</div>
          <div style={{ fontFamily: TOKENS.font.display, fontSize: 28, marginTop: 4, color: t.ink, letterSpacing: '-0.02em' }}>
            {STATUS.account[status].label}
          </div>
          <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>
            {status === 'active' && 'Tudo certo! Você pode receber pagamentos e ter repasses automáticos.'}
            {status === 'pending_verification' && 'Estamos analisando seus documentos. Costuma levar até 48h úteis.'}
            {status === 'restricted' && 'Conta com restrições — alguns documentos estão pendentes.'}
            {status === 'error' && 'A conta foi rejeitada pelo banco. Revise os dados informados.'}
            {status === 'not_configured' && 'Configure sua conta para começar a receber.'}
          </div>
        </div>
        {status !== 'active' && (
          <Button theme={t} variant="primary" size="md">
            {status === 'not_configured' ? 'Configurar agora' : 'Concluir verificação'}
          </Button>
        )}
      </Card>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Bank details */}
          <Card theme={t} p={22}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
              <div>
                <SectionTitle theme={t} style={{ marginBottom: 4 }}>DADOS BANCÁRIOS</SectionTitle>
                <div style={{ fontSize: 12, color: t.ink3 }}>Onde os repasses semanais cairão.</div>
              </div>
              <Button theme={t} variant="outline" size="sm" icon={<Icon.Edit size={14}/>}>Editar</Button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
              <KV theme={t} k="Titular"      v={acc.bank.holder}/>
              <KV theme={t} k="Banco"        v={acc.bank.bank_name}/>
              <KV theme={t} k="Agência"      v={acc.bank.agency}/>
              <KV theme={t} k="Conta"        v={`**${acc.bank.last4}`} mono/>
              <KV theme={t} k="Tipo"         v={acc.bank.type === 'corrente' ? 'Conta corrente' : 'Poupança'}/>
              <KV theme={t} k="CPF / CNPJ"   v="•••.•••.•••-42" mono/>
            </div>
          </Card>

          {/* Documents */}
          <Card theme={t} p={22}>
            <SectionTitle theme={t}>DOCUMENTAÇÃO</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { name: 'Documento de identidade (RG/CNH)', status: 'verified', date: '15 mai 2026' },
                { name: 'Comprovante de endereço',           status: 'verified', date: '15 mai 2026' },
                { name: 'CPF',                                status: 'verified', date: '15 mai 2026' },
                { name: 'Selfie de verificação',              status: 'verified', date: '15 mai 2026' },
              ].map((d, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', background: t.surface2, borderRadius: t.r.md }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Icon.Doc size={16} style={{color: t.ink3}}/>
                    <span style={{ fontSize: 13, fontWeight: 600, color: t.ink }}>{d.name}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{d.date}</span>
                    <Badge theme={t} tone="success" size="sm"><Icon.Check size={10}/> Verificado</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Tax */}
          <Card theme={t} p={22} tone="surface2">
            <SectionTitle theme={t}>NOTAS FISCAIS</SectionTitle>
            <div style={{ fontSize: 13, color: t.ink2, marginBottom: 12 }}>
              Emissão automática de NFS-e para seus alunos a cada pagamento confirmado.
            </div>
            <Switch theme={t} checked={false}/> <span style={{ fontSize: 13, color: t.ink3, marginLeft: 8 }}>Emitir NF automaticamente · em breve</span>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Stripe Connect status */}
          <Card theme={t} p={22}>
            <SectionTitle theme={t}>INTEGRAÇÃO</SectionTitle>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0' }}>
              <span style={{ width: 44, height: 44, borderRadius: t.r.md, background: '#635BFF', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon.Stripe size={22}/>
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Stripe Connect</div>
                <div style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{acc.provider_account_id}</div>
              </div>
              <Badge theme={t} tone="success" size="sm">Conectado</Badge>
            </div>
            <Divider theme={t} style={{ margin: '10px 0' }}/>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: t.ink3 }}>
              <KV theme={t} k="Conectado em" v="12 set 2025" inline/>
              <KV theme={t} k="Última atualização" v="14 mai 2026 17:02" inline/>
              <KV theme={t} k="Tipo de conta" v="Pessoa física" inline/>
              <KV theme={t} k="Recursos liberados" v="Pagamentos · Repasses · Pix" inline/>
            </div>
            <Button theme={t} variant="outline" size="sm" block style={{ marginTop: 14 }} iconRight={<Icon.ExternalLink size={12}/>}>Abrir no Stripe</Button>
          </Card>

          {/* Payout schedule */}
          <Card theme={t} p={22}>
            <SectionTitle theme={t}>CRONOGRAMA DE REPASSES</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Diário',   sub: 'A cada dia útil',          active: false },
                { label: 'Semanal',  sub: 'Toda segunda-feira',       active: true },
                { label: 'Mensal',   sub: 'Todo dia 5',               active: false },
                { label: 'Manual',   sub: 'Você solicita quando quiser', active: false },
              ].map((s, i) => (
                <div key={i} style={{
                  padding: '12px 14px',
                  border: `1.5px solid ${s.active ? t.accent : t.line}`,
                  background: s.active ? t.accent + '0a' : 'transparent',
                  borderRadius: t.r.md, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{ width: 18, height: 18, borderRadius: 99, border: `2px solid ${s.active ? t.accent : t.line2}`, background: s.active ? t.accent : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    {s.active && <Icon.Check size={10} strokeWidth={3} style={{color:'#fff'}}/>}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: t.ink }}>{s.label}</div>
                    <div style={{ fontSize: 11, color: t.ink3 }}>{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Fees */}
          <Card theme={t} p={22} tone="surface2">
            <SectionTitle theme={t}>TAXAS</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              {[
                ['Pix', '2,2%', 'taxa Traino'],
                ['Cartão de crédito', '5,2%', 'à vista'],
                ['Cartão de débito', '4,2%', ''],
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: t.ink, fontWeight: 600 }}>{r[0]}</div>
                    {r[2] && <div style={{ fontSize: 11, color: t.ink3 }}>{r[2]}</div>}
                  </div>
                  <div style={{ fontFamily: TOKENS.font.mono, fontWeight: 700, color: t.ink }}>{r[1]}</div>
                </div>
              ))}
              <div style={{ fontSize: 11, color: t.ink3, marginTop: 6 }}>
                Taxas do gateway (Stripe) somam ~0,8% Pix · 4% cartão.
              </div>
            </div>
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

const KV = ({ k, v, theme, mono, inline }) => {
  const t = theme;
  if (inline) return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: t.ink3 }}>{k}</span>
      <span style={{ color: t.ink, fontWeight: 600, fontFamily: mono ? TOKENS.font.mono : TOKENS.font.body }}>{v}</span>
    </div>
  );
  return (
    <div>
      <div style={{ fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{k}</div>
      <div style={{ fontSize: 14, color: t.ink, fontWeight: 600, marginTop: 4, fontFamily: mono ? TOKENS.font.mono : TOKENS.font.body }}>{v}</div>
    </div>
  );
};

// ─── 05 · CHARGE DETAIL ────────────────────────────────────────────────
function CoachFinanceChargeDetail({ theme, accountStatus = 'active' }) {
  const t = theme;
  const charge = FIN.charges[1]; // ch_002 = Diego, paid
  return (
    <ProShell theme={t} active="financeiro" sub={`Cobranças · ${charge.invoice || charge.id}`} title={charge.student}
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Send size={14}/>}>Reenviar</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Recibo</Button>
        <Button theme={t} variant="ghost" size="sm" icon={<Icon.MoreV size={14}/>}/>
      </>}>
      <FinanceSubnav active="charges" theme={t} accountStatus={accountStatus}/>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card theme={t} p={24}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 11, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Valor cobrado</div>
                <div style={{ fontFamily: TOKENS.font.display, fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.025em', color: t.ink, marginTop: 8 }}>{brl(charge.amount)}</div>
                <div style={{ fontSize: 13, color: t.ink2, marginTop: 8 }}>{charge.description}</div>
              </div>
              <PaymentStatusBadge status={charge.status} theme={t} size="lg"/>
            </div>

            <Divider theme={t} style={{ margin: '20px 0' }}/>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              <KV theme={t} k="Aluno" v={charge.student}/>
              <KV theme={t} k="Vencimento" v="05 mai 2026"/>
              <KV theme={t} k="Pago em" v="05 mai 2026 18:42" mono/>
              <KV theme={t} k="Método" v={FINANCE_FEES[charge.method]?.label}/>
              <KV theme={t} k="ID transação" v={charge.tx} mono/>
              <KV theme={t} k="Recibo" v={charge.invoice} mono/>
            </div>
          </Card>

          {/* Timeline */}
          <Card theme={t} p={22}>
            <SectionTitle theme={t}>LINHA DO TEMPO</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
              {[
                { i: 'Plus',    c: 'info',    t: 'Cobrança criada',    d: 'por Renata · 28 abr 09:14', done: true },
                { i: 'Send',    c: 'info',    t: 'E-mail enviado',     d: 'para diego.marcal@outlook.com', done: true },
                { i: 'Eye',     c: 'neutral', t: 'Aberta pelo aluno',  d: '03 mai 10:22',  done: true },
                { i: 'Check2',  c: 'success', t: 'Pagamento aprovado', d: '05 mai 18:42 · cartão *4242', done: true },
                { i: 'Bolt',    c: 'success', t: 'Repassada',          d: 'no payout STRIPE-PO-2605-A · 20 mai', done: true },
              ].map((e, i, arr) => (
                <div key={i} style={{ display: 'flex', gap: 14, padding: '10px 0' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ width: 28, height: 28, borderRadius: 99, background: t[e.c] + '20', color: t[e.c], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>
                      {React.createElement(Icon[e.i], { size: 14 })}
                    </span>
                    {i < arr.length - 1 && <span style={{ flex: 1, width: 2, background: t.line, minHeight: 18 }}/>}
                  </div>
                  <div style={{ flex: 1, paddingBottom: i < arr.length - 1 ? 10 : 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{e.t}</div>
                    <div style={{ fontSize: 11, color: t.ink3 }}>{e.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Fee breakdown */}
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>BREAKDOWN</SectionTitle>
            <FeeBreakdown theme={t} amount={charge.amount} method={charge.method}/>
          </Card>

          {/* Student */}
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>ALUNO</SectionTitle>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={charge.student} size={44} theme={t}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>{charge.student}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>Trimestral · desde jan/25</div>
              </div>
            </div>
            <Button theme={t} variant="outline" size="sm" block style={{ marginTop: 12 }} iconRight={<Icon.ChevronRight size={14}/>}>Ver perfil</Button>
          </Card>

          <Card theme={t} p={20} tone="surface2">
            <SectionTitle theme={t}>AÇÕES</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <Button theme={t} variant="ghost" size="sm" block icon={<Icon.Send size={14}/>} style={{ justifyContent: 'flex-start' }}>Reenviar recibo por e-mail</Button>
              <Button theme={t} variant="ghost" size="sm" block icon={<Icon.Copy size={14}/>} style={{ justifyContent: 'flex-start' }}>Copiar link de pagamento</Button>
              <Button theme={t} variant="ghost" size="sm" block icon={<Icon.Refresh size={14}/>} style={{ justifyContent: 'flex-start' }}>Reembolsar</Button>
            </div>
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

Object.assign(window, {
  CoachFinanceDashboard, CoachFinanceDashboardEmpty,
  CoachFinanceCharges, CoachFinancePayouts,
  CoachFinanceSettings, CoachFinanceChargeDetail,
  FinanceSubnav, MiniStat, KV,
});
