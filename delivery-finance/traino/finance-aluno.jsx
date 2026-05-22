// Traino — Student Finance · Mobile
// /student/billing + /student/checkout/:chargeId (5 states)

// ─── /student/billing ──────────────────────────────────────────────────
function StudentBilling({ theme, overdue = false, allPaid = false }) {
  const t = theme;
  const data = FIN.studentBilling;

  // State variants
  const current = overdue
    ? { ...data.current, status: 'overdue', due: '2026-05-15' }
    : allPaid
      ? { ...data.current, status: 'paid', paid_at: '2026-06-01', method: 'pix' }
      : data.current;

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }) : '—';
  const daysToDue = Math.ceil((new Date(current.due) - new Date('2026-05-21')) / 86400000);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <AlTopbar theme={t} title="Pagamentos" sub={data.plan + ' · com Renata'}
        right={<IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="surface" size={36}/>}/>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 100px' }}>
        {/* Overdue alert */}
        {overdue && (
          <div style={{
            padding: 16, background: t.danger + '14',
            border: `1px solid ${t.danger}40`,
            borderRadius: t.r.lg, marginBottom: 14,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <span style={{ width: 32, height: 32, borderRadius: 99, background: t.danger + '30', color: t.danger, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon.Alert size={16}/>
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>Pagamento atrasado</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>6 dias · evite a suspensão do acesso</div>
            </div>
          </div>
        )}

        {/* Current charge — the hero card */}
        <div style={{
          padding: 20,
          background: current.status === 'paid' ? t.success : current.status === 'overdue' ? t.danger : t.chipBg,
          color: '#fff',
          borderRadius: t.r['2xl'], marginBottom: 14,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, color: '#ffffff90', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {current.status === 'paid' ? 'Pago' : current.status === 'overdue' ? 'Atrasado' : 'Mensalidade atual'}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{current.description}</div>
            </div>
            <Badge theme={t} tone={current.status === 'paid' ? 'success' : 'invert'} size="sm" style={{ background: '#ffffff20', color: '#fff', border: 'none' }}>
              {current.status === 'paid' ? <><Icon.Check size={11}/> pago</> :
               current.status === 'overdue' ? <><Icon.Alert size={11}/> atrasado</> :
               <><Icon.Clock size={11}/> a pagar</>}
            </Badge>
          </div>

          <div style={{ fontFamily: TOKENS.font.display, fontSize: 64, lineHeight: 0.9, letterSpacing: '-0.025em', marginTop: 18 }}>
            {brl(current.amount)}
          </div>

          <div style={{ fontSize: 12, color: '#ffffff90', marginTop: 12 }}>
            {current.status === 'paid'
              ? `Pago em ${formatDate(current.paid_at)} via ${FINANCE_FEES[current.method]?.label}`
              : current.status === 'overdue'
                ? `Venceu em ${formatDate(current.due)} · ${Math.abs(daysToDue)} dias atrás`
                : `Vence em ${formatDate(current.due)}${daysToDue > 0 ? ` · em ${daysToDue} dias` : ''}`}
          </div>

          {current.status !== 'paid' && (
            <button style={{
              marginTop: 18, width: '100%', height: 52,
              background: '#fff', color: t.chipBg,
              border: 'none', borderRadius: t.r.lg,
              fontFamily: TOKENS.font.body, fontSize: 15, fontWeight: 700,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icon.Lightning size={16}/> Pagar agora
            </button>
          )}
          {current.status === 'paid' && (
            <button style={{
              marginTop: 18, width: '100%', height: 44,
              background: '#ffffff20', color: '#fff',
              border: '1px solid #ffffff40', borderRadius: t.r.lg,
              fontFamily: TOKENS.font.body, fontSize: 13, fontWeight: 700,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icon.Download size={14}/> Baixar recibo
            </button>
          )}
        </div>

        {/* Quick links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          <QuickLink theme={t} icon={<Icon.Money size={16}/>} label="Trocar forma de pagamento" sub="Pix · cartão"/>
          <QuickLink theme={t} icon={<Icon.Doc size={16}/>}   label="Recibos e notas fiscais"   sub={`${data.history.length} disponíveis`}/>
        </div>

        {/* History */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '8px 4px 8px' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: t.ink3 }}>HISTÓRICO</span>
          <span style={{ fontSize: 12, color: t.accent, fontWeight: 700 }}>{data.history.length} pagamentos</span>
        </div>
        <BillingHistory theme={t} rows={data.history} compact/>
      </div>

      <AlNav theme={t} active="perfil"/>
    </div>
  );
}

const QuickLink = ({ icon, label, sub, theme }) => {
  const t = theme;
  return (
    <button style={{
      padding: 14, background: t.surface, border: `1px solid ${t.line}`,
      borderRadius: t.r.lg, textAlign: 'left', cursor: 'pointer',
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <span style={{ width: 32, height: 32, borderRadius: t.r.md, background: t.accent + '14', color: t.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</span>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.ink, lineHeight: 1.3 }}>{label}</div>
        <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono, marginTop: 2 }}>{sub}</div>
      </div>
    </button>
  );
};

// ─── /student/checkout/:chargeId — 5 states ─────────────────────────────
function StudentCheckout({ theme, state = 'pix', method = 'pix' }) {
  const t = theme;
  const charge = { ...FIN.studentBilling.current, coach_name: FIN.studentBilling.coach_name };

  // States: pix (default form) | card | loading | approved | declined | pending
  const m = method;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: t.bg, color: t.ink }}>
      <AlTopbar theme={t} back title="Pagamento" sub={`Fatura ${charge.id}`}/>

      {/* Trust strip */}
      <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: t.ink3 }}>
        <Icon.Lock size={12}/>
        <span>Pagamento processado de forma segura pela Stripe</span>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px 24px' }}>

        {/* CheckoutSummary always on top */}
        <CheckoutSummary charge={charge} theme={t}/>

        {/* APPROVED state */}
        {state === 'approved' && (
          <div style={{ padding: 24, background: t.success + '14', border: `1px solid ${t.success}40`, borderRadius: t.r['2xl'], marginTop: 14, textAlign: 'center' }}>
            <span style={{ width: 64, height: 64, borderRadius: 99, background: t.success, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Icon.Check2 size={32}/>
            </span>
            <div style={{ fontFamily: TOKENS.font.display, fontSize: 32, color: t.ink, letterSpacing: '-0.02em' }}>Pagamento aprovado</div>
            <div style={{ fontSize: 13, color: t.ink2, marginTop: 6 }}>Sua mensalidade de junho está em dia.</div>
            <Button theme={t} variant="primary" size="lg" block style={{ marginTop: 18 }} icon={<Icon.Download size={14}/>}>Baixar recibo</Button>
            <Button theme={t} variant="ghost" size="md" block style={{ marginTop: 8 }}>Voltar para o treino</Button>
          </div>
        )}

        {/* DECLINED state */}
        {state === 'declined' && (
          <div style={{ padding: 24, background: t.danger + '14', border: `1px solid ${t.danger}40`, borderRadius: t.r['2xl'], marginTop: 14, textAlign: 'center' }}>
            <span style={{ width: 64, height: 64, borderRadius: 99, background: t.danger, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Icon.X size={32}/>
            </span>
            <div style={{ fontFamily: TOKENS.font.display, fontSize: 32, color: t.ink, letterSpacing: '-0.02em' }}>Pagamento recusado</div>
            <div style={{ fontSize: 13, color: t.ink2, marginTop: 6, lineHeight: 1.5 }}>
              Seu banco recusou a transação. Tente outro cartão ou pague via Pix — costuma resolver na hora.
            </div>
            <Button theme={t} variant="primary" size="lg" block style={{ marginTop: 18 }} icon={<Icon.Lightning size={14}/>}>Tentar com Pix</Button>
            <Button theme={t} variant="outline" size="md" block style={{ marginTop: 8 }}>Outro cartão</Button>
          </div>
        )}

        {/* PENDING state (Pix awaiting) */}
        {state === 'pending' && (
          <div style={{ padding: 24, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r['2xl'], marginTop: 14, textAlign: 'center' }}>
            <Badge theme={t} tone="warn" size="md" style={{ margin: '0 auto' }}>
              <Icon.Clock size={12}/> Aguardando pagamento
            </Badge>
            <div style={{ fontFamily: TOKENS.font.display, fontSize: 26, color: t.ink, letterSpacing: '-0.02em', marginTop: 14 }}>Pague usando este Pix</div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 6 }}>Confirmamos automaticamente em segundos</div>

            {/* Fake QR */}
            <div style={{
              width: 180, height: 180, margin: '18px auto',
              background: '#fff', border: `1px solid ${t.line}`,
              borderRadius: t.r.lg, padding: 12,
              backgroundImage: 'repeating-conic-gradient(#000 0% 25%, #fff 25% 50%)',
              backgroundSize: '14px 14px',
              backgroundPosition: '0 0',
            }}/>

            <div style={{
              padding: 10, background: t.surface2, borderRadius: t.r.md,
              fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink2,
              wordBreak: 'break-all', textAlign: 'left',
            }}>00020126360014BR.GOV.BCB.PIX0114+551199999999952040000530398654050380.005802BR5915TRAINO LTDA6009SAO PAULO62070503***6304ABCD</div>

            <Button theme={t} variant="primary" size="md" block style={{ marginTop: 12 }} icon={<Icon.Copy size={14}/>}>Copiar código Pix</Button>
          </div>
        )}

        {/* LOADING state */}
        {state === 'loading' && (
          <div style={{ padding: 40, textAlign: 'center', marginTop: 14 }}>
            <Spinner size={32} color={t.accent}/>
            <div style={{ fontSize: 14, color: t.ink2, marginTop: 14 }}>Processando seu pagamento…</div>
            <div style={{ fontSize: 11, color: t.ink3, marginTop: 4 }}>Não feche essa tela</div>
          </div>
        )}

        {/* PIX FORM state */}
        {state === 'pix' && (
          <>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.ink2, letterSpacing: '-0.005em', marginBottom: 10 }}>Como você quer pagar</div>
              <PaymentMethodSelector theme={t} value={m} onChange={() => {}} methods={['pix', 'cartao_credito']} compact/>
            </div>

            <div style={{ marginTop: 14, padding: 14, background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon.Lightning size={16} style={{color: t.accent}}/>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>Aprovação em segundos</div>
              </div>
              <div style={{ fontSize: 12, color: t.ink3, marginTop: 6, lineHeight: 1.5 }}>
                Você abre o QR code no seu app de banco. O treino é liberado assim que confirmar.
              </div>
            </div>

            <Button theme={t} variant="primary" size="lg" block style={{ marginTop: 14 }} icon={<Icon.Lightning size={16}/>}>
              Pagar {brl(charge.amount)} com Pix
            </Button>
            <div style={{ fontSize: 11, color: t.ink3, textAlign: 'center', marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Icon.Lock size={11}/> Seus dados ficam no Stripe, não na Traino
            </div>
          </>
        )}

        {/* CARD FORM state */}
        {state === 'card' && (
          <>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: t.ink2, marginBottom: 10 }}>Como você quer pagar</div>
              <PaymentMethodSelector theme={t} value="cartao_credito" onChange={() => {}} methods={['pix', 'cartao_credito']} compact/>
            </div>

            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Input theme={t} label="Número do cartão" value="4242 4242 4242 4242" icon={<Icon.Money size={14}/>}/>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <Input theme={t} label="Validade" value="12 / 28"/>
                <Input theme={t} label="CVV" value="•••"/>
              </div>
              <Input theme={t} label="Nome no cartão" value="CARLA M S MENDES"/>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 4px' }}>
                <span style={{ fontSize: 12, color: t.ink2 }}>Parcelas</span>
                <span style={{ fontSize: 12, color: t.ink, fontWeight: 700 }}>1× de {brl(charge.amount)}</span>
              </div>
            </div>

            <Button theme={t} variant="primary" size="lg" block style={{ marginTop: 8 }}>Pagar {brl(charge.amount)}</Button>
            <div style={{ fontSize: 11, color: t.ink3, textAlign: 'center', marginTop: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Icon.Lock size={11}/> Stripe Payment Element · seguro
            </div>
          </>
        )}
      </div>
    </div>
  );
}

Object.assign(window, {
  StudentBilling, StudentCheckout, QuickLink,
});
