// Traino — Finance: shared mock data, fee config, status maps
// All money in BRL cents. Mock now, ready for backend.

// ─── Fee configuration (configurable, not hardcoded in components) ──
const FINANCE_FEES = {
  pix:           { trae: 0.022, label: 'Pix' },
  cartao_credito:{ trae: 0.052, label: 'Cartão crédito' },
  cartao_debito: { trae: 0.042, label: 'Cartão débito' },
  // Provider fees come from Stripe / gateway — simulated here.
  provider: {
    pix:            0.008,
    cartao_credito: 0.0399,
    cartao_debito:  0.0199,
  },
};

// Compute fee breakdown — same math the backend will run on webhook.
function calcBreakdown(gross, method) {
  const cents = Math.round(gross * 100);
  const traePct = FINANCE_FEES[method]?.trae || 0;
  const providerPct = FINANCE_FEES.provider[method] || 0;
  const traeFee = Math.round(cents * traePct);
  const providerFee = Math.round(cents * providerPct);
  const net = cents - traeFee - providerFee;
  return {
    gross: cents / 100,
    trae: traeFee / 100,
    provider: providerFee / 100,
    net: net / 100,
    traePct, providerPct,
  };
}

// ─── Status maps — single source of truth for badges / labels / colors
// Maps lowercase domain status -> { label, tone, dot }
const STATUS = {
  charge: {
    pending:  { label: 'A receber',  tone: 'warn',    dot: 'warn',    short: 'Pendente'  },
    paid:     { label: 'Recebido',   tone: 'success', dot: 'success', short: 'Pago'      },
    overdue:  { label: 'Atrasado',   tone: 'danger',  dot: 'danger',  short: 'Atrasado'  },
    failed:   { label: 'Recusado',   tone: 'danger',  dot: 'danger',  short: 'Falhou'    },
    canceled: { label: 'Cancelado',  tone: 'neutral', dot: 'neutral', short: 'Cancelado' },
  },
  transaction: {
    processing:{ label: 'Processando', tone: 'info',    dot: 'info'    },
    succeeded: { label: 'Concluída',   tone: 'success', dot: 'success' },
    failed:    { label: 'Falhou',      tone: 'danger',  dot: 'danger'  },
    refunded:  { label: 'Estornada',   tone: 'neutral', dot: 'neutral' },
  },
  payout: {
    pending:    { label: 'Programado',     tone: 'warn',    dot: 'warn'    },
    in_transit: { label: 'A caminho',      tone: 'info',    dot: 'info'    },
    paid:       { label: 'Pago',           tone: 'success', dot: 'success' },
    failed:     { label: 'Falhou',         tone: 'danger',  dot: 'danger'  },
  },
  account: {
    not_configured:       { label: 'Não configurada',   tone: 'neutral', dot: 'neutral' },
    pending_verification: { label: 'Em verificação',    tone: 'warn',    dot: 'warn'    },
    active:               { label: 'Ativa',             tone: 'success', dot: 'success' },
    restricted:           { label: 'Com restrições',    tone: 'warn',    dot: 'warn'    },
    error:                { label: 'Com erro',          tone: 'danger',  dot: 'danger'  },
  },
};

// ─── Brazilian currency formatter ──────────────────────────────────────
function brl(value) {
  if (value == null || isNaN(value)) return 'R$ —';
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
}
function brlCompact(value) {
  if (value == null || isNaN(value)) return 'R$ —';
  if (Math.abs(value) >= 1000) return 'R$ ' + (value / 1000).toFixed(1).replace('.', ',') + 'k';
  return brl(value);
}

// ─── FINANCE MOCK DATA ──────────────────────────────────────────────────
const FIN = {
  // The coach's account on the platform.
  account: {
    id: 'pa_coach_renata',
    coach_id: 'coach_renata',
    provider: 'stripe',
    provider_account_id: 'acct_1Phw9qBpa7Lqe2Xi',
    status: 'active',
    bank: { holder: 'Renata Lacerda', bank_name: 'Banco Inter', agency: '0001', last4: '7421', type: 'corrente' },
    document_status: 'verified',
    business_type: 'individual',
    payout_schedule: 'weekly',
    payout_day: 'monday',
    created_at: '2025-09-12T10:14:00Z',
    updated_at: '2026-05-14T17:02:00Z',
  },
  // Wallet snapshot — derived in real impl. Mocked here.
  wallet: {
    available: 12480.00,   // saldo disponível para sacar
    pending: 2840.50,      // ainda em compensação
    nextPayout: 14880.50,  // soma do que cai no próximo repasse
    nextPayoutDate: '27 mai 2026',
    last30: 18420.00,
  },
  // Headline KPIs for the dashboard
  kpis: {
    received:   { value: 14880.00, delta: '+12%',   sub: 'vs mês anterior' },
    pending:    { value: 2840.50,  delta: '5 cobr.', sub: 'a vencer' },
    overdue:    { value: 700.00,   delta: '1 cobr.', sub: 'há 5 dias' },
    nextPayout: { value: 14880.50, delta: '27 mai',  sub: 'em 6 dias' },
  },
  // Last 12 months gross revenue (for chart). cents -> reais.
  monthly: [12400, 13800, 11200, 16500, 17800, 17100, 18900, 15400, 18000, 17300, 20100, 18420],
  monthLabels: ['jul','ago','set','out','nov','dez','jan','fev','mar','abr','mai','jun'],

  // Charges (cobranças) — what the coach has billed.
  charges: [
    { id: 'ch_001', coach_id: 'coach_renata', student: 'Carla Mendes',     student_id: 'a1',  amount: 380.00,  description: 'Mensalidade · Maio',         due: '2026-05-10', paid_at: '2026-05-08', status: 'paid',    method: 'pix',            tx: 'tx_001', invoice: 'INV-2605-001' },
    { id: 'ch_002', coach_id: 'coach_renata', student: 'Diego Marçal',     student_id: 'a2',  amount: 980.00,  description: 'Trimestral · Mai-Jul',       due: '2026-05-05', paid_at: '2026-05-05', status: 'paid',    method: 'cartao_credito', tx: 'tx_002', invoice: 'INV-2605-002' },
    { id: 'ch_003', coach_id: 'coach_renata', student: 'Lucas Hadad',      student_id: 'a4',  amount: 3200.00, description: 'Anual · 2026',               due: '2026-05-01', paid_at: '2026-05-01', status: 'paid',    method: 'cartao_credito', tx: 'tx_003', invoice: 'INV-2605-003' },
    { id: 'ch_004', coach_id: 'coach_renata', student: 'Bruno Tavares',    student_id: 'a6',  amount: 540.00,  description: 'Mensalidade · Maio',         due: '2026-05-10', paid_at: '2026-05-10', status: 'paid',    method: 'pix',            tx: 'tx_004', invoice: 'INV-2605-004' },
    { id: 'ch_005', coach_id: 'coach_renata', student: 'Rafael Otero',     student_id: 'a8',  amount: 380.00,  description: 'Mensalidade · Maio',         due: '2026-05-10', paid_at: '2026-05-09', status: 'paid',    method: 'pix',            tx: 'tx_005', invoice: 'INV-2605-005' },
    { id: 'ch_006', coach_id: 'coach_renata', student: 'Camila Sodré',     student_id: 'a9',  amount: 380.00,  description: 'Mensalidade · Maio',         due: '2026-05-08', paid_at: '2026-05-07', status: 'paid',    method: 'pix',            tx: 'tx_006', invoice: 'INV-2605-006' },
    { id: 'ch_007', coach_id: 'coach_renata', student: 'Isadora Klein',    student_id: 'a11', amount: 3200.00, description: 'Anual · renovação',          due: '2026-05-12', paid_at: '2026-05-12', status: 'paid',    method: 'cartao_credito', tx: 'tx_007', invoice: 'INV-2605-007' },
    { id: 'ch_008', coach_id: 'coach_renata', student: 'Aline Bonfim',     student_id: 'a3',  amount: 540.00,  description: 'Mensalidade · Maio',         due: '2026-05-15', paid_at: null,         status: 'pending', method: null,             tx: null,     invoice: null },
    { id: 'ch_009', coach_id: 'coach_renata', student: 'Mariana Vasques',  student_id: 'a5',  amount: 380.00,  description: 'Mensalidade · Maio',         due: '2026-05-20', paid_at: null,         status: 'pending', method: null,             tx: null,     invoice: null },
    { id: 'ch_010', coach_id: 'coach_renata', student: 'João Pedro Ramos', student_id: 'a10', amount: 540.00,  description: 'Mensalidade · Maio',         due: '2026-05-12', paid_at: null,         status: 'overdue', method: null,             tx: null,     invoice: null },
    { id: 'ch_011', coach_id: 'coach_renata', student: 'Marcos Vinicius',  student_id: 'a12', amount: 380.00,  description: 'Mensalidade · Maio',         due: '2026-05-22', paid_at: null,         status: 'pending', method: null,             tx: null,     invoice: null },
    { id: 'ch_012', coach_id: 'coach_renata', student: 'Fernanda Lima',    student_id: 'a7',  amount: 980.00,  description: 'Trimestral · Mai-Jul',       due: '2026-05-01', paid_at: null,         status: 'canceled',method: null,             tx: null,     invoice: null },
    { id: 'ch_013', coach_id: 'coach_renata', student: 'Aline Bonfim',     student_id: 'a3',  amount: 540.00,  description: 'Mensalidade · Abril',        due: '2026-04-15', paid_at: '2026-04-22', status: 'paid',    method: 'pix',            tx: 'tx_013', invoice: 'INV-2604-008' },
    { id: 'ch_014', coach_id: 'coach_renata', student: 'João Pedro Ramos', student_id: 'a10', amount: 540.00,  description: 'Mensalidade · Abril',        due: '2026-04-12', paid_at: '2026-04-20', status: 'paid',    method: 'pix',            tx: 'tx_014', invoice: 'INV-2604-009' },
    { id: 'ch_015', coach_id: 'coach_renata', student: 'Carla Mendes',     student_id: 'a1',  amount: 380.00,  description: 'Mensalidade · Junho',        due: '2026-06-10', paid_at: null,         status: 'pending', method: null,             tx: null,     invoice: null },
  ],

  // Transactions — generated when a charge is paid.
  transactions: [
    { id: 'tx_001', charge_id: 'ch_001', student: 'Carla Mendes',     gross: 380.00,  method: 'pix',            paid_at: '2026-05-08T09:14:00Z', status: 'succeeded' },
    { id: 'tx_002', charge_id: 'ch_002', student: 'Diego Marçal',     gross: 980.00,  method: 'cartao_credito', paid_at: '2026-05-05T18:42:00Z', status: 'succeeded' },
    { id: 'tx_003', charge_id: 'ch_003', student: 'Lucas Hadad',      gross: 3200.00, method: 'cartao_credito', paid_at: '2026-05-01T11:08:00Z', status: 'succeeded' },
    { id: 'tx_004', charge_id: 'ch_004', student: 'Bruno Tavares',    gross: 540.00,  method: 'pix',            paid_at: '2026-05-10T07:21:00Z', status: 'succeeded' },
    { id: 'tx_005', charge_id: 'ch_005', student: 'Rafael Otero',     gross: 380.00,  method: 'pix',            paid_at: '2026-05-09T20:55:00Z', status: 'succeeded' },
    { id: 'tx_006', charge_id: 'ch_006', student: 'Camila Sodré',     gross: 380.00,  method: 'pix',            paid_at: '2026-05-07T14:30:00Z', status: 'succeeded' },
    { id: 'tx_007', charge_id: 'ch_007', student: 'Isadora Klein',    gross: 3200.00, method: 'cartao_credito', paid_at: '2026-05-12T16:02:00Z', status: 'succeeded' },
    { id: 'tx_failed', charge_id: 'ch_011_attempt', student: 'Marcos V.', gross: 380.00, method: 'cartao_credito', paid_at: '2026-05-18T10:11:00Z', status: 'failed' },
  ],

  // Payouts (repasses) — money the platform moves to the coach's bank.
  payouts: [
    { id: 'po_001', amount: 13420.50, status: 'paid',       est_arrival: '2026-05-20', paid_at: '2026-05-20', period: '5-12 mai', count: 8,  ref: 'STRIPE-PO-2605-A' },
    { id: 'po_002', amount: 4180.00,  status: 'in_transit', est_arrival: '2026-05-27', paid_at: null,         period: '13-19 mai',count: 5,  ref: 'STRIPE-PO-2605-B' },
    { id: 'po_003', amount: 10700.50, status: 'pending',    est_arrival: '2026-06-03', paid_at: null,         period: '20-26 mai',count: 7,  ref: 'STRIPE-PO-2605-C' },
    { id: 'po_004', amount: 12180.00, status: 'paid',       est_arrival: '2026-05-13', paid_at: '2026-05-13', period: '28 abr-4 mai', count: 9, ref: 'STRIPE-PO-2605-D' },
    { id: 'po_005', amount: 11200.00, status: 'paid',       est_arrival: '2026-05-06', paid_at: '2026-05-06', period: '21-27 abr', count: 7, ref: 'STRIPE-PO-2604-E' },
    { id: 'po_006', amount: 540.00,   status: 'failed',     est_arrival: '2026-04-29', paid_at: null,         period: 'falha · conta',count: 1, ref: 'STRIPE-PO-2604-F', error: 'Conta destino devolveu transferência.' },
  ],

  // Financial events — for the bell / activity feed
  events: [
    { id: 'ev_001', type: 'paid',     title: 'Carla Mendes pagou',         desc: 'R$ 380 via Pix',                  at: '2 min',   read: false },
    { id: 'ev_002', type: 'overdue',  title: 'João Pedro está atrasado',   desc: 'R$ 540 · 5 dias',                 at: 'há 2h',   read: false },
    { id: 'ev_003', type: 'payout',   title: 'Repasse a caminho',          desc: 'R$ 4.180 chega em 27 mai',        at: 'há 1d',   read: true },
    { id: 'ev_004', type: 'failed',   title: 'Cartão recusado',            desc: 'Marcos V. · *4242',               at: 'há 3d',   read: true },
    { id: 'ev_005', type: 'paid',     title: 'Renovação anual de Isadora', desc: 'R$ 3.200 via cartão',             at: 'há 6d',   read: true },
  ],

  // Student-side view (one student perspective: Carla Mendes)
  studentBilling: {
    student_id: 'a1',
    coach_name: 'Renata Lacerda',
    plan: 'Mensal · Online',
    current: { id: 'ch_015', amount: 380.00, due: '2026-06-10', status: 'pending', description: 'Mensalidade · Junho' },
    history: [
      { id: 'ch_001', amount: 380.00, due: '2026-05-10', paid_at: '2026-05-08', status: 'paid', method: 'pix', description: 'Maio' },
      { id: 'ch_apr', amount: 380.00, due: '2026-04-10', paid_at: '2026-04-09', status: 'paid', method: 'pix', description: 'Abril' },
      { id: 'ch_mar', amount: 380.00, due: '2026-03-10', paid_at: '2026-03-10', status: 'paid', method: 'cartao_credito', description: 'Março' },
      { id: 'ch_feb', amount: 380.00, due: '2026-02-10', paid_at: '2026-02-12', status: 'paid', method: 'pix', description: 'Fevereiro' },
      { id: 'ch_jan', amount: 380.00, due: '2026-01-10', paid_at: '2026-01-09', status: 'paid', method: 'pix', description: 'Janeiro' },
      { id: 'ch_dec', amount: 380.00, due: '2025-12-10', paid_at: '2025-12-15', status: 'paid', method: 'pix', description: 'Dezembro' },
    ],
  },
};

// Helper: find a student's defaulted (overdue) status from charges
function isStudentOverdue(studentId) {
  return FIN.charges.some(c => c.student_id === studentId && c.status === 'overdue');
}

window.FINANCE_FEES = FINANCE_FEES;
window.calcBreakdown = calcBreakdown;
window.STATUS = STATUS;
window.brl = brl;
window.brlCompact = brlCompact;
window.FIN = FIN;
window.isStudentOverdue = isStudentOverdue;
