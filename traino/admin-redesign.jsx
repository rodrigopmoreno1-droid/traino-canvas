// Traino — Admin Redesign · 11 telas financeiro + comunicação + sistema
// Rebuild completo conforme ADMIN_REDESIGN_PROMPT.md

// ─── Mock data rico ──────────────────────────────────────────────────────
const ADM = {
  mrr: 52840,       mrrDelta: '+24%',
  gmv: 184320,      gmvDelta: '+38%',
  netTrae: 9215,    netTraeDelta: '+18%',
  nextPayouts: 38400,
  churn: 3.1,
  overduePct: 4.8,
  webhookFails24h: 3,

  topCoaches: [
    { id:'c1', name:'Renata Lacerda',  plan:'PRO',   gmv:28420, students:23, status:'active'         },
    { id:'c2', name:'Lucas Hadad',     plan:'ELITE',  gmv:22180, students:41, status:'active'         },
    { id:'c3', name:'Diego Marçal',    plan:'PRO',   gmv:18960, students:19, status:'active'         },
    { id:'c4', name:'Aline Bonfim',    plan:'START', gmv:12400, students:12, status:'pending_review' },
    { id:'c5', name:'Carla Trindade',  plan:'PRO',   gmv:11860, students:17, status:'active'         },
    { id:'c6', name:'Mariana Vasques', plan:'START', gmv:9420,  students:9,  status:'restricted'     },
  ],

  bankReview: [
    {
      id:'br1', coach:'Pedro Aurélio Maia', cref:'CREF 098765-G/SP',
      age:'3h atrás', status:'pending_review',
      bank:{ name:'Banco do Brasil', agency:'4521', last4:'8190', type:'Conta corrente', holder:'Pedro Aurélio Maia CPF' },
      doc:{ cpf:'***.***.***-92', cnpj:'—', business:'Pessoa física' },
      docs:[
        { name:'CPF', status:'verified',  at:'20 mai' },
        { name:'Documento de identidade', status:'uploaded', at:'20 mai' },
        { name:'Comprovante de endereço', status:'uploaded', at:'20 mai' },
        { name:'Selfie de verificação',   status:'pending',  at:'—'      },
      ],
      timeline:[
        { at:'20 mai 16:42', who:'Pedro Aurélio', action:'enviou dados bancários',        kind:'info'    },
        { at:'20 mai 16:43', who:'Sistema',        action:'conta pendente revisão admin',  kind:'pending' },
      ],
      potential:{ gmv: 380*14, students:14 },
    },
    {
      id:'br2', coach:'Camila Sodré', cref:'CREF 045678-G/RJ',
      age:'10h atrás', status:'pending_review',
      bank:{ name:'Nubank', agency:'0001', last4:'4422', type:'Conta corrente', holder:'Camila Sodré Pereira' },
      doc:{ cpf:'***.***.***-15', cnpj:'—', business:'Pessoa física' },
      docs:[
        { name:'CPF',                    status:'verified', at:'20 mai' },
        { name:'Documento de identidade',status:'verified', at:'20 mai' },
        { name:'Comprovante de endereço',status:'verified', at:'20 mai' },
        { name:'Selfie de verificação',  status:'verified', at:'20 mai' },
      ],
      timeline:[
        { at:'19 mai 14:02', who:'Camila Sodré', action:'iniciou onboarding Stripe',         kind:'info'    },
        { at:'19 mai 15:18', who:'Camila Sodré', action:'enviou todos os documentos',         kind:'info'    },
        { at:'20 mai 09:12', who:'Stripe',        action:'documentos verificados com sucesso', kind:'success' },
        { at:'20 mai 09:13', who:'Sistema',        action:'pendente aprovação final admin',     kind:'pending' },
      ],
      potential:{ gmv: 380*8, students:8 },
    },
    {
      id:'br3', coach:'Roberto Lins', cref:'CREF 023491-G/SP',
      age:'1d atrás', status:'pending_review',
      bank:{ name:'Itaú', agency:'0312', last4:'9991', type:'Conta corrente', holder:'Roberto Lins Silva' },
      doc:{ cpf:'***.***.***-78', cnpj:'—', business:'Pessoa física' },
      docs:[
        { name:'CPF',                    status:'verified',  at:'19 mai' },
        { name:'Documento de identidade',status:'uploaded',  at:'19 mai' },
        { name:'Comprovante de endereço',status:'rejected',  at:'19 mai', reason:'Mais de 90 dias' },
        { name:'Selfie de verificação',  status:'verified',  at:'19 mai' },
      ],
      timeline:[
        { at:'19 mai 21:30', who:'Roberto Lins', action:'enviou documentos',                    kind:'info'    },
        { at:'19 mai 22:01', who:'Stripe',        action:'rejeitou comprovante (mais de 90d)',   kind:'warn'    },
        { at:'19 mai 22:02', who:'Sistema',        action:'pendente novo upload do coach',        kind:'pending' },
      ],
      potential:{ gmv: 540*6, students:6 },
    },
    {
      id:'br4', coach:'Júlia Wagner', cref:'CREF 087412-G/SP',
      age:'2d atrás', status:'restricted',
      bank:{ name:'Inter', agency:'0001', last4:'3344', type:'Conta corrente', holder:'Júlia Costa Wagner' },
      doc:{ cpf:'***.***.***-33', cnpj:'—', business:'Pessoa física' },
      docs:[
        { name:'CPF',                    status:'verified',  at:'18 mai' },
        { name:'Documento de identidade',status:'rejected',  at:'18 mai', reason:'Foto borrada' },
        { name:'Comprovante de endereço',status:'verified',  at:'18 mai' },
        { name:'Selfie de verificação',  status:'verified',  at:'18 mai' },
      ],
      timeline:[
        { at:'18 mai 09:10', who:'Júlia Wagner', action:'iniciou onboarding',                kind:'info'    },
        { at:'18 mai 11:30', who:'Júlia Wagner', action:'enviou documentos',                 kind:'info'    },
        { at:'18 mai 11:33', who:'Stripe',        action:'rejeitou RG — foto ilegível',      kind:'warn'    },
        { at:'18 mai 11:34', who:'Sistema',        action:'conta restrita, requer novo upload', kind:'pending' },
      ],
      potential:{ gmv: 380*5, students:5 },
    },
  ],

  webhooks:[
    { id:'evt_a1', type:'payment_intent.succeeded',      coach:'Renata Lacerda', received:'14:32:01', latency:'124ms',   status:'ok',     error:null },
    { id:'evt_a2', type:'payout.paid',                    coach:'Lucas Hadad',   received:'14:28:14', latency:'89ms',    status:'ok',     error:null },
    { id:'evt_a3', type:'account.updated',                coach:'Camila Sodré',  received:'14:21:09', latency:'203ms',   status:'ok',     error:null },
    { id:'evt_a4', type:'payment_intent.payment_failed',  coach:'Marcos V.',     received:'14:18:42', latency:'141ms',   status:'ok',     error:null },
    { id:'evt_b1', type:'payment_intent.succeeded',       coach:'Pedro Aurélio', received:'13:58:00', latency:'timeout', status:'failed', error:'Database timeout · retry in queue' },
    { id:'evt_b2', type:'payout.failed',                  coach:'Júlia Wagner',  received:'13:42:18', latency:'78ms',    status:'failed', error:'Coach account not found' },
    { id:'evt_a5', type:'charge.refunded',                coach:'Diego Marçal',  received:'13:18:08', latency:'156ms',   status:'ok',     error:null },
    { id:'evt_b3', type:'invoice.payment_succeeded',      coach:'Aline Bonfim',  received:'12:54:33', latency:'timeout', status:'failed', error:'Network timeout — no retry' },
    { id:'evt_a6', type:'payment_intent.processing',      coach:'Bruno Tavares', received:'12:40:12', latency:'92ms',    status:'ok',     error:null },
  ],

  notifLogs:[
    { id:'nl1',  at:'14:32', channel:'push',     to:'Renata Lacerda',      subject:'+ R$ 380 de Carla Mendes',         status:'delivered', platform:'iOS'     },
    { id:'nl2',  at:'14:32', channel:'email',    to:'carla@gmail.com',      subject:'Pagamento confirmado',              status:'delivered', platform:'Web'     },
    { id:'nl3',  at:'14:28', channel:'push',     to:'Lucas Hadad',          subject:'Repasse de R$ 14.880 caiu',         status:'delivered', platform:'Android' },
    { id:'nl4',  at:'14:18', channel:'push',     to:'Marcos Vinicius',      subject:'Pagamento recusado · tente Pix',   status:'delivered', platform:'iOS'     },
    { id:'nl5',  at:'14:01', channel:'whatsapp', to:'Aline Bonfim',          subject:'Cobrança em atraso · D+3',         status:'failed',    platform:'WA',  error:'Canal não conectado' },
    { id:'nl6',  at:'13:42', channel:'push',     to:'Júlia Wagner',          subject:'Repasse falhou',                   status:'opened',    platform:'iOS'     },
    { id:'nl7',  at:'13:18', channel:'email',    to:'diego.marcal@out.com',  subject:'Reembolso processado',             status:'delivered', platform:'Web'     },
    { id:'nl8',  at:'13:02', channel:'push',     to:'Bruno Tavares',         subject:'Treino de hoje pronto',             status:'bounced',   platform:'iOS', error:'Token inválido' },
    { id:'nl9',  at:'12:40', channel:'whatsapp', to:'João Pedro Ramos',      subject:'Cobrança vence amanhã',            status:'failed',    platform:'WA',  error:'Canal não conectado' },
    { id:'nl10', at:'12:30', channel:'email',    to:'isa.klein@me.com',      subject:'Mensalidade junho disponível',     status:'opened',    platform:'Web'     },
  ],

  features:[
    { id:'unlim_students',  label:'Alunos',                          start:'10',  pro:'60',  elite:'∞'   },
    { id:'workout',         label:'Criador de treinos',              start:'✓',   pro:'✓',   elite:'✓'   },
    { id:'chat',            label:'Chat com alunos',                  start:'✓',   pro:'✓',   elite:'✓'   },
    { id:'agenda',          label:'Agenda & sessões',                 start:'✓',   pro:'✓',   elite:'✓'   },
    { id:'finance_basic',   label:'Financeiro básico',               start:'✓',   pro:'✓',   elite:'✓'   },
    { id:'finance_pro',     label:'Financeiro avançado · projeções', start:'×',   pro:'✓',   elite:'✓'   },
    { id:'auto_billing',    label:'Cobrança automática',             start:'×',   pro:'✓',   elite:'✓'   },
    { id:'dunning',         label:'Régua de cobrança custom',        start:'×',   pro:'×',   elite:'✓'   },
    { id:'whatsapp',        label:'WhatsApp automático',             start:'×',   pro:'×',   elite:'✓'   },
    { id:'reports_adv',     label:'Relatórios avançados',            start:'×',   pro:'✓',   elite:'✓'   },
    { id:'multi_coach',     label:'Múltiplos professores',           start:'×',   pro:'×',   elite:'✓'   },
    { id:'api',             label:'API & webhooks',                   start:'×',   pro:'×',   elite:'✓'   },
    { id:'white_label',     label:'Marca própria',                   start:'×',   pro:'×',   elite:'✓'   },
  ],

  overdue:[
    { id:'o1',  student:'Carla Mendes',    coach:'Renata Lacerda', value:380,  days:15, stage:'D+15', last:'05 mai' },
    { id:'o2',  student:'Paulo Salave',    coach:'Lucas Hadad',    value:540,  days:14, stage:'D+15', last:'06 mai' },
    { id:'o3',  student:'Thais Borba',     coach:'Diego Marçal',   value:420,  days:12, stage:'D+15', last:'08 mai' },
    { id:'o4',  student:'Marcos Alves',    coach:'Renata Lacerda', value:380,  days:9,  stage:'D+7',  last:'11 mai' },
    { id:'o5',  student:'Luiza Ramos',     coach:'Carla Trindade', value:490,  days:8,  stage:'D+7',  last:'12 mai' },
    { id:'o6',  student:'Eduardo Nunes',   coach:'Lucas Hadad',    value:540,  days:7,  stage:'D+7',  last:'13 mai' },
    { id:'o7',  student:'Beatriz Costa',   coach:'Diego Marçal',   value:420,  days:5,  stage:'D+3',  last:'15 mai' },
    { id:'o8',  student:'Rodrigo Matos',   coach:'Renata Lacerda', value:380,  days:4,  stage:'D+3',  last:'16 mai' },
    { id:'o9',  student:'Fernanda Lima',   coach:'Aline Bonfim',   value:310,  days:2,  stage:'D+1',  last:'18 mai' },
    { id:'o10', student:'Rafael Souza',    coach:'Carla Trindade', value:490,  days:1,  stage:'D+1',  last:'19 mai' },
  ],

  payouts:[
    { id:'po1', coach:'Renata Lacerda',  bank:'BB 8190',   value:14880, status:'paid',       stripe_id:'po_1Ab3',  scheduled:'15 mai', failure:null },
    { id:'po2', coach:'Lucas Hadad',     bank:'Nubank 4422',value:22180, status:'paid',       stripe_id:'po_1Ab4',  scheduled:'15 mai', failure:null },
    { id:'po3', coach:'Diego Marçal',    bank:'Itaú 9991',  value:18960, status:'in_transit', stripe_id:'po_1Bc1',  scheduled:'22 mai', failure:null },
    { id:'po4', coach:'Carla Trindade',  bank:'Inter 3344', value:11860, status:'in_transit', stripe_id:'po_1Bc2',  scheduled:'22 mai', failure:null },
    { id:'po5', coach:'Júlia Wagner',    bank:'Inter 9900', value:3210,  status:'failed',     stripe_id:'po_1Cd1',  scheduled:'20 mai', failure:'Conta encerrada' },
    { id:'po6', coach:'Aline Bonfim',    bank:'BB 5511',    value:12400, status:'failed',     stripe_id:'po_1Cd2',  scheduled:'20 mai', failure:'Dados inválidos' },
  ],

  crons:[
    { name:'mark-overdue-charges',      freq:'Diário 03:00',    last:'hoje 03:01',  status:'ok'    },
    { name:'dunning',                   freq:'Diário 09:00',    last:'hoje 09:00',  status:'ok'    },
    { name:'refresh-stripe-balances',   freq:'A cada 4h',       last:'há 1h',       status:'ok'    },
    { name:'generate-recorreg-charges', freq:'Mensal · 1º dia', last:'01 mai',      status:'ok'    },
    { name:'stripe-account-status-sync',freq:'A cada 6h',       last:'há 2h',       status:'ok'    },
    { name:'webhook-retry',             freq:'A cada 15min',    last:'há 8min',     status:'ok'    },
    { name:'notification-rules',        freq:'A cada 30min',    last:'há 12min',    status:'error', error:'Timeout após 30s' },
  ],

  taxas:{
    pix:    { label:'Pix',              code:'pix',            trae:2.2, stripe:0.85, applied:38.50  },
    credit: { label:'Cartão de crédito',code:'cartao_credito', trae:5.2, stripe:1.99, applied:91.90  },
    debit:  { label:'Cartão de débito', code:'cartao_debito',  trae:4.2, stripe:1.99, applied:61.90  },
  },
};

// ─── Helpers ────────────────────────────────────────────────────────────────
function BankStatusBadge({ status, theme, size='sm' }) {
  const t = theme;
  const MAP = {
    pending_review:       { label:'Pendente revisão',      tone:'warn'    },
    pending_verification: { label:'Em verificação Stripe', tone:'info'    },
    approved:             { label:'Aprovada',              tone:'success' },
    rejected:             { label:'Reprovada',             tone:'danger'  },
    restricted:           { label:'Restrita',              tone:'warn'    },
    error:                { label:'Com erro',              tone:'danger'  },
  };
  const m = MAP[status] || MAP.pending_review;
  return (
    <Badge theme={t} tone={m.tone} size={size} style={{ display:'inline-flex', alignItems:'center', gap:4 }}>
      <span style={{ width:6, height:6, borderRadius:99, background:'currentColor', flexShrink:0 }}/>
      {m.label}
    </Badge>
  );
}

function AdmChip({ label, count, active, theme, onClick }) {
  const t = theme;
  return (
    <button onClick={onClick} style={{
      display:'inline-flex', alignItems:'center', gap:5,
      height:28, padding:'0 10px',
      background: active ? t.chipBg : 'transparent',
      color: active ? t.chipInk : t.ink3,
      border:`1px solid ${active ? 'transparent' : t.line}`,
      borderRadius: t.r.full,
      fontFamily: TOKENS.font.body, fontSize:12, fontWeight:600,
      cursor:'pointer', transition:'all .15s',
    }}>
      {label}
      {count != null && (
        <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, color: active ? t.accent : t.ink4 }}>{count}</span>
      )}
    </button>
  );
}

// ─── Sidebar nav ─────────────────────────────────────────────────────────────
const ADR_NAV = [
  {
    group:'FINANCEIRO',
    items:[
      { id:'fin-visao',   label:'Visão financeira',  icon:'Money'    },
      { id:'fin-cobr',    label:'Cobranças',          icon:'Chart'    },
      { id:'fin-tx',      label:'Transações',         icon:'Activity' },
      { id:'fin-repasse', label:'Repasses',            icon:'Trend'    },
      { id:'fin-inad',    label:'Inadimplentes',      icon:'Alert',   badge:68 },
      { id:'fin-bank',    label:'Contas bancárias',   icon:'Lock',    badge:4  },
      { id:'webhooks',    label:'Webhooks',            icon:'Bolt',    badge:3  },
      { id:'planos',      label:'Planos & Features',  icon:'Stripe'           },
    ],
  },
  {
    group:'COMUNICAÇÃO',
    items:[
      { id:'logs-envio', label:'Logs de envio',     icon:'Send' },
      { id:'canais',     label:'Canais & WhatsApp', icon:'Bell' },
    ],
  },
  {
    group:'SISTEMA',
    items:[
      { id:'configuracoes', label:'Configurações', icon:'Settings' },
    ],
  },
];

function AdRShell({ theme, active, title, sub, children, actions }) {
  const t = theme;
  return (
    <div style={{
      width:'100%', height:'100%',
      background:t.bg, color:t.ink, fontFamily:TOKENS.font.body,
      display:'grid', gridTemplateColumns:'220px 1fr',
    }}>
      {/* Sidebar */}
      <aside style={{
        background:t.surface, borderRight:`1px solid ${t.line}`,
        padding:'16px 10px', display:'flex', flexDirection:'column',
        overflow:'hidden',
      }}>
        {/* Logo */}
        <div style={{
          padding:'0 6px 12px', marginBottom:8,
          display:'flex', alignItems:'center', gap:6,
          borderBottom:`1px solid ${t.line}`,
        }}>
          <TrainoLogo theme={t} size={16}/>
          <Badge theme={t} tone="danger" size="sm">ADMIN</Badge>
        </div>

        {/* Groups */}
        <div style={{ flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:0 }}>
          {ADR_NAV.map(g => (
            <div key={g.group} style={{ marginBottom:10 }}>
              <div style={{
                padding:'4px 8px 3px',
                fontSize:9, fontWeight:800, letterSpacing:'0.14em',
                color:t.ink4, textTransform:'uppercase',
                fontFamily:TOKENS.font.mono,
              }}>{g.group}</div>
              {g.items.map(n => (
                <NavItem
                  key={n.id} theme={t} compact
                  icon={React.createElement(Icon[n.icon], { size:15 })}
                  label={n.label}
                  badge={n.badge}
                  active={n.id === active}
                />
              ))}
            </div>
          ))}
        </div>

        {/* User */}
        <div style={{
          padding:'10px 8px', marginTop:4,
          background:t.surface2, border:`1px solid ${t.line}`,
          borderRadius:t.r.lg, display:'flex', gap:8, alignItems:'center',
        }}>
          <Avatar name="Bruno Cubo" size={28}/>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:11, fontWeight:700, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>Bruno Cubo</div>
            <div style={{ fontSize:9, color:t.ink3, fontFamily:TOKENS.font.mono }}>Eng · Admin total</div>
          </div>
          <IconButton theme={t} icon={<Icon.Logout size={12}/>} size={24} variant="ghost"/>
        </div>
      </aside>

      {/* Main */}
      <div style={{ display:'flex', flexDirection:'column', minWidth:0, overflow:'hidden' }}>
        {/* Topbar */}
        <header style={{
          height:52, padding:'0 24px', flexShrink:0,
          display:'flex', alignItems:'center', justifyContent:'space-between',
          borderBottom:`1px solid ${t.line}`, background:t.surface,
        }}>
          <div>
            <div style={{ fontSize:9, fontWeight:700, color:t.ink4, letterSpacing:'0.1em', textTransform:'uppercase', fontFamily:TOKENS.font.mono }}>{sub}</div>
            <h1 style={{ margin:0, fontFamily:TOKENS.font.display, fontSize:20, lineHeight:1.1, letterSpacing:'-0.01em', color:t.ink }}>{title}</h1>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            {actions}
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="ghost" badge={ADM.webhookFails24h > 0}/>
            <Avatar name="Bruno Cubo" size={30}/>
          </div>
        </header>

        {/* Content */}
        <div style={{
          flex:1, minHeight:0, overflow:'hidden',
          padding:'16px 20px', display:'flex', flexDirection:'column', gap:12,
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── Célula de tabela padrão ─────────────────────────────────────────────────
function Th({ children, right, style: s }) {
  return (
    <th style={{
      textAlign: right ? 'right' : 'left',
      padding:'10px 14px',
      fontSize:10, fontWeight:700,
      textTransform:'uppercase', letterSpacing:'0.08em',
      color:'inherit', whiteSpace:'nowrap',
      borderBottom:'inherit',
      background:'inherit',
      ...s,
    }}>{children}</th>
  );
}
function Td({ children, right, mono, style: s }) {
  return (
    <td style={{
      padding:'11px 14px',
      textAlign: right ? 'right' : 'left',
      fontFamily: mono ? TOKENS.font.mono : TOKENS.font.body,
      fontSize: mono ? 11 : 13,
      verticalAlign:'middle',
      ...s,
    }}>{children}</td>
  );
}

// ─── 01 · Visão Financeira ───────────────────────────────────────────────────
function AdFinVisao({ theme }) {
  const t = theme;
  return (
    <AdRShell theme={t} active="fin-visao" sub="Financeiro · Maio 2026" title="Visão financeira"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Refresh size={14}/>}>Atualizar</Button>
      </>}>

      {/* KPIs */}
      <div style={{ display:'grid', gridTemplateColumns:'1.3fr 1.3fr 1fr 1fr', gap:10 }}>
        <FinancialKpiCard theme={t}
          label="MRR · Trae (assinatura)" value={brl(ADM.mrr)}
          delta={ADM.mrrDelta} sub="487 coaches ativos"
          tone="invert" icon={<Icon.Money size={16} style={{color:'#fff'}}/>}/>
        <FinancialKpiCard theme={t}
          label="GMV · Gateway (coach↔aluno)" value={brl(ADM.gmv)}
          delta={ADM.gmvDelta} sub="2.140 cobranças pagas"
          tone="invert" icon={<Icon.Bolt size={16} style={{color:'#fff'}}/>}/>
        <FinancialKpiCard theme={t}
          label="Receita líquida Trae" value={brl(ADM.netTrae)}
          delta={ADM.netTraeDelta} sub="MRR + 5% gateway"
          tone="success" icon={<Icon.Trend size={16}/>}/>
        <FinancialKpiCard theme={t}
          label="Inadimplência" value={`${ADM.overduePct}%`}
          delta="-0.6pt" sub="68 alunos em atraso"
          tone="warn" icon={<Icon.Alert size={16}/>}/>
      </div>

      {/* Alerta */}
      <FinancialAlert theme={t} tone="danger"
        title={`${ADM.webhookFails24h} webhooks com falha nas últimas 24h — backend retorna 200 em erro`}
        body="Stripe não faz retry automático. Reprocesse manualmente ou corrija o handler."
        action={<Button theme={t} variant="primary" size="sm">Abrir Webhooks</Button>}
      />

      {/* Chart + Top coaches */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:12, flex:1, minHeight:0 }}>
        <Card theme={t} p={20} style={{ display:'flex', flexDirection:'column', minHeight:0 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, letterSpacing:'0.1em', color:t.ink4, textTransform:'uppercase' }}>
              MRR · GMV · ÚLTIMOS 12 MESES
            </div>
            <div style={{ display:'flex', gap:6 }}>
              <Tabs theme={t} items={['MRR','GMV','Net']} active="GMV" size="sm"/>
              <Tabs theme={t} items={['6m','12m','24m']} active="12m" size="sm"/>
            </div>
          </div>
          <Bars theme={t}
            data={[42,48,51,58,66,71,78,84,89,98,142,184]}
            labels={DATA.monthLabels} height={140}/>
          <div style={{
            display:'flex', gap:20, marginTop:14, paddingTop:14,
            borderTop:`1px solid ${t.line}`,
          }}>
            {[
              { label:'Crescimento médio',  value:'+18,4%/mês',   accent:false },
              { label:'Take rate Trae',     value:'5,0%',          accent:false },
              { label:'ARR projetado',      value:'R$ 2,2M',       accent:true  },
              { label:'Próximos repasses',  value:brl(ADM.nextPayouts), accent:false },
            ].map(s => (
              <div key={s.label} style={{ fontSize:12 }}>
                <span style={{ color:t.ink3 }}>{s.label} </span>
                <strong style={{ color: s.accent ? t.accent : t.ink, fontFamily:TOKENS.font.mono }}>{s.value}</strong>
              </div>
            ))}
          </div>
        </Card>

        <Card theme={t} p={0} style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'14px 16px 12px', borderBottom:`1px solid ${t.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>TOP COACHES · GMV</span>
            <Badge theme={t} tone="neutral" size="sm">Mai 2026</Badge>
          </div>
          <div style={{ flex:1, overflow:'auto' }}>
            {ADM.topCoaches.map((c,i) => (
              <div key={c.id} style={{
                display:'flex', alignItems:'center', gap:10,
                padding:'11px 16px',
                borderBottom: i < ADM.topCoaches.length-1 ? `1px solid ${t.line}` : 'none',
              }}>
                <span style={{ fontFamily:TOKENS.font.mono, fontSize:11, color:t.ink4, width:16, textAlign:'center', fontWeight:700 }}>
                  {i+1}
                </span>
                <Avatar name={c.name} size={26} theme={t}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.name}</div>
                  <div style={{ display:'flex', gap:6, alignItems:'center', marginTop:2 }}>
                    <Badge theme={t} tone={c.plan==='ELITE'?'accent':c.plan==='PRO'?'info':'neutral'} size="sm">{c.plan}</Badge>
                    <span style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono }}>{c.students} alunos</span>
                  </div>
                </div>
                <div style={{ fontFamily:TOKENS.font.mono, fontSize:12, fontWeight:700, color:t.ink }}>{brlCompact(c.gmv)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdRShell>
  );
}

// ─── 02 · Cobranças ──────────────────────────────────────────────────────────
function AdFinCobrancas({ theme }) {
  const t = theme;
  return (
    <AdRShell theme={t} active="fin-cobr" sub="Financeiro · cobranças professor↔aluno" title="Cobranças"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Filter size={14}/>}>Filtros</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar CSV</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <MiniStat theme={t} label="Emitidas no mês" value="2.140"/>
        <MiniStat theme={t} label="Pagas" value="R$ 184,3k" tone="success"/>
        <MiniStat theme={t} label="A receber" value="R$ 38,4k" tone="warn"/>
        <MiniStat theme={t} label="Atrasadas" value="R$ 12,1k" tone="danger"/>
      </div>

      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <Search theme={t} placeholder="Buscar coach, aluno ou recibo…" style={{ flex:1, maxWidth:380 }} size="sm"/>
        <div style={{ display:'flex', gap:5 }}>
          {[['Todas',2140],['Pagas',1842],['A receber',208],['Atrasadas',68],['Canceladas',22]].map(([l,n],i) => (
            <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
          ))}
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Coach','Aluno','Valor','Vencimento','Método','Recibo','Status','Ações'].map(h => (
                  <Th key={h} right={h==='Valor'} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIN.charges.slice(0,11).map((c,i) => (
                <tr key={c.id} style={{ borderTop: i ? `1px solid ${t.line}` : 'none', background: c.status==='overdue' ? `${t.danger}08` : 'transparent' }}>
                  <Td><div style={{ display:'flex', alignItems:'center', gap:7 }}><Avatar name="Renata Lacerda" size={22} theme={t}/><span style={{ fontSize:12, color:t.ink, fontWeight:600 }}>Renata Lacerda</span></div></Td>
                  <Td><div style={{ display:'flex', alignItems:'center', gap:7 }}><Avatar name={c.student} size={20} theme={t}/><span style={{ fontSize:12, color:t.ink2 }}>{c.student}</span></div></Td>
                  <Td right mono style={{ fontWeight:700, color:t.ink }}>{brl(c.amount)}</Td>
                  <Td mono style={{ color:t.ink3 }}>{new Date(c.due).toLocaleDateString('pt-BR',{day:'2-digit',month:'short'})}</Td>
                  <Td style={{ color:t.ink3, fontSize:12 }}>{c.method ? (FINANCE_FEES[c.method]?.label||c.method) : '—'}</Td>
                  <Td mono style={{ color:t.ink4, fontSize:11 }}>{c.invoice||'—'}</Td>
                  <Td><PaymentStatusBadge status={c.status} theme={t} size="sm"/></Td>
                  <Td><IconButton theme={t} icon={<Icon.MoreV size={14}/>} variant="ghost" size={28}/></Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'10px 16px', borderTop:`1px solid ${t.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:12, color:t.ink3, fontFamily:TOKENS.font.mono }}>Mostrando 11 de 2.140 cobranças</span>
          <div style={{ display:'flex', gap:6 }}>
            <Button theme={t} variant="ghost" size="sm" icon={<Icon.ArrowLeft size={13}/>}>Anterior</Button>
            <Button theme={t} variant="ghost" size="sm">Próxima</Button>
          </div>
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 03 · Transações ─────────────────────────────────────────────────────────
function AdFinTransacoes({ theme }) {
  const t = theme;
  const METODO_COLOR = { pix:t.success, credit_card:t.info, debit_card:t.warn };
  return (
    <AdRShell theme={t} active="fin-tx" sub="Financeiro · breakdown contábil" title="Transações"
      actions={<Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar contábil</Button>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:10 }}>
        <MiniStat theme={t} label="Volume bruto" value="R$ 184,3k"/>
        <MiniStat theme={t} label="Taxa Trae (5%)" value="R$ 6.420" tone="success"/>
        <MiniStat theme={t} label="Taxa Stripe" value="R$ 4.215"/>
        <MiniStat theme={t} label="Repassado coaches" value="R$ 173,7k"/>
        <MiniStat theme={t} label="Reembolsado" value="R$ 1.840" tone="warn"/>
      </div>

      <div style={{ display:'flex', gap:8, alignItems:'center' }}>
        <Search theme={t} placeholder="Buscar transação, coach ou aluno…" style={{ flex:1, maxWidth:360 }} size="sm"/>
        <div style={{ display:'flex', gap:5 }}>
          {[['Todas',2140],['Pix',1421],['Cartão crédito',513],['Cartão débito',108],['Reembolsadas',12]].map(([l,n],i) => (
            <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
          ))}
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Data','Coach','Aluno','Bruto','Taxa Trae','Taxa Stripe','Líquido','Método','Ações'].map(h => (
                  <Th key={h} right={['Bruto','Taxa Trae','Taxa Stripe','Líquido'].includes(h)} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FIN.transactions.map((tx,i) => {
                const b = calcBreakdown(tx.gross, tx.method);
                const mc = METODO_COLOR[tx.method] || t.ink3;
                return (
                  <tr key={tx.id} style={{ borderTop: i ? `1px solid ${t.line}` : 'none' }}>
                    <Td mono style={{ color:t.ink3, fontSize:11 }}>
                      {new Date(tx.paid_at).toLocaleString('pt-BR',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}
                    </Td>
                    <Td style={{ color:t.ink, fontWeight:600, fontSize:12 }}>Renata Lacerda</Td>
                    <Td style={{ color:t.ink2, fontSize:12 }}>{tx.student||'—'}</Td>
                    <Td right mono style={{ fontWeight:700, color:t.ink }}>{brl(b.gross)}</Td>
                    <Td right mono style={{ color:t.success }}>{brl(b.trae)}</Td>
                    <Td right mono style={{ color:t.ink3 }}>{brl(b.provider)}</Td>
                    <Td right mono style={{ fontWeight:700, color:t.ink }}>{brl(b.net)}</Td>
                    <Td>
                      <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:mc, background:`${mc}18`, padding:'2px 7px', borderRadius:t.r.full }}>
                        {FINANCE_FEES[tx.method]?.label||tx.method||'—'}
                      </span>
                    </Td>
                    <Td>
                      <div style={{ display:'flex', gap:4 }}>
                        <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} variant="ghost" size={26} title="Ver no Stripe"/>
                        <IconButton theme={t} icon={<Icon.MoreV size={13}/>} variant="ghost" size={26}/>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 04 · Repasses ───────────────────────────────────────────────────────────
function AdFinRepasses({ theme }) {
  const t = theme;
  return (
    <AdRShell theme={t} active="fin-repasse" sub="Financeiro · payouts Stripe" title="Repasses"
      actions={<>
        <Button theme={t} variant="danger" size="sm" icon={<Icon.Alert size={14}/>}>Reprocessar falhas (2)</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
        <FinancialKpiCard theme={t} label="Total repassado" value="R$ 173,7k" delta="+31%" sub="pago aos coaches" tone="success" icon={<Icon.Trend size={16}/>}/>
        <FinancialKpiCard theme={t} label="Em trânsito" value="R$ 38,4k" sub="chega em 1–2 dias" tone="neutral" icon={<Icon.Activity size={16}/>}/>
        <FinancialKpiCard theme={t} label="Falhas" value="R$ 5.610" sub="2 repasses falharam" tone="danger" icon={<Icon.Alert size={16}/>}/>
      </div>

      <div style={{ display:'flex', gap:5 }}>
        {[['Todos',6],['Pagos',2],['Em trânsito',2],['Falhas',2]].map(([l,n],i) => (
          <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
        ))}
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Coach','Banco · Conta','Valor','Data prevista','Stripe ID','Status','Ações'].map(h => (
                  <Th key={h} right={h==='Valor'} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADM.payouts.map((p,i) => (
                <tr key={p.id} style={{
                  borderTop: i ? `1px solid ${t.line}` : 'none',
                  background: p.status==='failed' ? `${t.danger}08` : 'transparent',
                }}>
                  <Td><div style={{ display:'flex', alignItems:'center', gap:8 }}><Avatar name={p.coach} size={24} theme={t}/><span style={{ fontSize:12, fontWeight:600, color:t.ink }}>{p.coach}</span></div></Td>
                  <Td mono style={{ color:t.ink3, fontSize:11 }}>{p.bank}</Td>
                  <Td right mono style={{ fontWeight:700, color:t.ink }}>{brl(p.value)}</Td>
                  <Td mono style={{ color:t.ink3, fontSize:11 }}>{p.scheduled}</Td>
                  <Td mono style={{ color:t.ink4, fontSize:10 }}>{p.stripe_id}</Td>
                  <Td><PayoutStatusBadge status={p.status} theme={t} size="sm"/></Td>
                  <Td>
                    {p.status==='failed'
                      ? <div style={{ display:'flex', gap:4 }}>
                          <Button theme={t} variant="danger" size="xs">Reprocessar</Button>
                          <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} variant="ghost" size={26}/>
                        </div>
                      : <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} variant="ghost" size={26}/>
                    }
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {ADM.payouts.some(p=>p.status==='failed') && (
          <div style={{ padding:'10px 16px', borderTop:`1px solid ${t.line}`, background:`${t.danger}08` }}>
            <span style={{ fontSize:12, color:t.danger, fontWeight:600 }}>
              ⚠ 2 repasses falharam: {ADM.payouts.filter(p=>p.status==='failed').map(p=>`${p.coach} (${p.failure})`).join(' · ')}
            </span>
          </div>
        )}
      </Card>
    </AdRShell>
  );
}

// ─── 05 · Inadimplentes ──────────────────────────────────────────────────────
function AdFinInadimplentes({ theme }) {
  const t = theme;
  const stageColor = { 'D+1':t.warn, 'D+3':t.warn, 'D+7':t.danger, 'D+15':t.danger };
  return (
    <AdRShell theme={t} active="fin-inad" sub="Financeiro · régua de cobrança" title="Inadimplentes"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Send size={14}/>}>Enviar lembrete em lote</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <MiniStat theme={t} label="Total inadimplente" value="68 alunos" sub="R$ 26.520" tone="danger"/>
        <MiniStat theme={t} label="D+1 · lembrete" value="24" sub="aviso inicial" tone="warn"/>
        <MiniStat theme={t} label="D+7 · crítico" value="14" sub="último aviso" tone="danger"/>
        <MiniStat theme={t} label="D+15 · perdidos" value="12" sub="ação imediata" tone="danger"/>
      </div>

      <div style={{ display:'flex', gap:5 }}>
        {[['Todos',68],['D+1',24],['D+3',18],['D+7',14],['D+15',12]].map(([l,n],i) => (
          <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
        ))}
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Aluno','Coach','Valor em atraso','Dias','Régua','Última tentativa','Ações'].map(h => (
                  <Th key={h} right={h==='Valor em atraso'} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADM.overdue.map((o,i) => {
                const sc = stageColor[o.stage];
                return (
                  <tr key={o.id} style={{ borderTop: i ? `1px solid ${t.line}` : 'none', background: ['D+7','D+15'].includes(o.stage) ? `${t.danger}06` : 'transparent' }}>
                    <Td><div style={{ display:'flex', alignItems:'center', gap:8 }}><Avatar name={o.student} size={22} theme={t}/><span style={{ fontSize:12, fontWeight:600, color:t.ink }}>{o.student}</span></div></Td>
                    <Td style={{ color:t.ink2, fontSize:12 }}>{o.coach}</Td>
                    <Td right mono style={{ fontWeight:700, color:t.danger }}>{brl(o.value)}</Td>
                    <Td mono style={{ color:t.ink3, fontSize:11 }}>{o.days}d</Td>
                    <Td>
                      <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:800, color:sc, background:`${sc}18`, padding:'3px 8px', borderRadius:t.r.full, letterSpacing:'0.04em' }}>
                        {o.stage}
                      </span>
                    </Td>
                    <Td mono style={{ color:t.ink4, fontSize:11 }}>{o.last}</Td>
                    <Td>
                      <div style={{ display:'flex', gap:4 }}>
                        <Button theme={t} variant="outline" size="xs">Avançar régua</Button>
                        <IconButton theme={t} icon={<Icon.MoreV size={13}/>} variant="ghost" size={26}/>
                      </div>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 06 · Contas Bancárias ───────────────────────────────────────────────────
function AdContasBancarias({ theme, revealedData=false, selectedId=null }) {
  const t = theme;
  const selId = selectedId || ADM.bankReview.find(b=>b.status==='pending_review')?.id || ADM.bankReview[0].id;
  const sel = ADM.bankReview.find(b=>b.id===selId) || ADM.bankReview[0];
  const docIcon = { verified:'✓', uploaded:'↑', pending:'…', rejected:'✗' };
  const docColor = { verified:t.success, uploaded:t.info, pending:t.warn, rejected:t.danger };
  const timelineColor = { info:t.info, success:t.success, warn:t.warn, pending:t.warn };

  return (
    <AdRShell theme={t} active="fin-bank" sub="Financeiro · fila de revisão" title="Contas bancárias"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Refresh size={14}/>}>Sincronizar Stripe</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'272px 1fr', gap:12, flex:1, minHeight:0, overflow:'hidden' }}>

        {/* Lista esquerda */}
        <Card theme={t} p={0} style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'12px 14px 10px', borderBottom:`1px solid ${t.line}` }}>
            <div style={{ display:'flex', gap:4, flexWrap:'wrap' }}>
              {[['Pendente',3],['Verificação',1],['Aprovadas',0],['Reprovadas',0]].map(([l,n],i) => (
                <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
              ))}
            </div>
          </div>
          <div style={{ flex:1, overflow:'auto' }}>
            {ADM.bankReview.map(b => {
              const isSel = b.id === selId;
              return (
                <div key={b.id} style={{
                  padding:'13px 14px',
                  borderBottom:`1px solid ${t.line}`,
                  background: isSel ? t.surface2 : 'transparent',
                  borderLeft: isSel ? `2px solid ${t.accent}` : '2px solid transparent',
                  cursor:'pointer',
                }}>
                  <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                    <Avatar name={b.coach} size={32} theme={t}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:13, fontWeight:700, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.coach}</div>
                      <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:5 }}>{b.cref}</div>
                      <div style={{ display:'flex', gap:6, alignItems:'center' }}>
                        <BankStatusBadge status={b.status} theme={t}/>
                        <span style={{ fontSize:10, color:t.ink4 }}>{b.age}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop:8, padding:'6px 8px', background:t.surface3, borderRadius:t.r.md, display:'flex', justifyContent:'space-between' }}>
                    <span style={{ fontSize:10, color:t.ink3 }}>GMV potencial</span>
                    <span style={{ fontFamily:TOKENS.font.mono, fontSize:11, fontWeight:700, color:t.ink }}>{brl(b.potential.gmv)}/mês</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Detalhe direita */}
        <Card theme={t} p={0} style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          {/* Header */}
          <div style={{ padding:'16px 20px', borderBottom:`1px solid ${t.line}`, background:t.surface }}>
            <div style={{ display:'flex', gap:12, alignItems:'center' }}>
              <Avatar name={sel.coach} size={40} theme={t}/>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:3 }}>
                  <span style={{ fontSize:16, fontWeight:700, color:t.ink }}>{sel.coach}</span>
                  <BankStatusBadge status={sel.status} theme={t} size="md"/>
                </div>
                <div style={{ display:'flex', gap:10 }}>
                  <span style={{ fontSize:11, color:t.ink3, fontFamily:TOKENS.font.mono }}>{sel.cref}</span>
                  <span style={{ fontSize:11, color:t.ink4 }}>·</span>
                  <span style={{ fontSize:11, color:t.ink4 }}>Enviado {sel.age}</span>
                </div>
              </div>
              <div style={{ display:'flex', gap:6 }}>
                <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, color:t.ink4, background:t.surface3, padding:'3px 8px', borderRadius:t.r.sm }}>
                  acct_local_{sel.id}
                </span>
              </div>
            </div>
          </div>

          <div style={{ flex:1, overflow:'auto', padding:'0 20px 20px' }}>
            {/* Dados bancários */}
            <div style={{ marginTop:18 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Dados bancários</span>
                <Button theme={t} variant="outline" size="xs" icon={<Icon.Eye size={12}/>}>
                  {revealedData ? 'Ocultar dados' : 'Revelar dados'}
                </Button>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {[
                  ['Titular',     sel.bank.holder],
                  ['CPF / CNPJ',  revealedData ? sel.doc.cpf.replace(/\*/g,'•') : sel.doc.cpf],
                  ['Banco',       sel.bank.name],
                  ['Tipo',        sel.bank.type],
                  ['Agência',     sel.bank.agency],
                  ['Conta',       revealedData ? `${sel.bank.agency}-${sel.bank.last4}` : `****-${sel.bank.last4}`],
                ].map(([k,v]) => (
                  <div key={k} style={{ background:t.surface2, borderRadius:t.r.md, padding:'10px 12px' }}>
                    <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:2 }}>{k}</div>
                    <div style={{ fontSize:13, color:t.ink, fontWeight:600, fontFamily: k==='Conta'||k==='CPF / CNPJ' ? TOKENS.font.mono : TOKENS.font.body }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documentos */}
            <div style={{ marginTop:20 }}>
              <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Documentos Stripe</span>
              <div style={{ marginTop:8, display:'flex', flexDirection:'column', gap:6 }}>
                {sel.docs.map(d => (
                  <div key={d.name} style={{
                    display:'flex', alignItems:'center', gap:10,
                    padding:'9px 12px',
                    background:t.surface2, borderRadius:t.r.md,
                    border:`1px solid ${d.status==='rejected' ? `${t.danger}40` : t.line}`,
                  }}>
                    <span style={{ fontSize:14, color:docColor[d.status], fontWeight:700, width:18, textAlign:'center' }}>
                      {docIcon[d.status]}
                    </span>
                    <div style={{ flex:1 }}>
                      <span style={{ fontSize:12, fontWeight:600, color:t.ink }}>{d.name}</span>
                      {d.reason && <span style={{ fontSize:11, color:t.danger, marginLeft:8 }}>— {d.reason}</span>}
                    </div>
                    <span style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono }}>{d.at}</span>
                    <Badge theme={t} tone={d.status==='verified'?'success':d.status==='rejected'?'danger':d.status==='uploaded'?'info':'neutral'} size="sm">
                      {d.status==='verified'?'Verificado':d.status==='rejected'?'Rejeitado':d.status==='uploaded'?'Enviado':'Aguardando'}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div style={{ marginTop:20 }}>
              <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Histórico</span>
              <div style={{ marginTop:10, position:'relative', paddingLeft:20 }}>
                <div style={{ position:'absolute', left:7, top:8, bottom:8, width:2, background:t.line, borderRadius:2 }}/>
                {sel.timeline.map((ev,i) => (
                  <div key={i} style={{ display:'flex', gap:12, marginBottom:12, position:'relative' }}>
                    <div style={{
                      position:'absolute', left:-20, top:4,
                      width:10, height:10, borderRadius:99,
                      background: timelineColor[ev.kind] || t.ink3,
                      border:`2px solid ${t.surface}`,
                      zIndex:1,
                    }}/>
                    <div>
                      <div style={{ fontSize:12, color:t.ink, fontWeight:600 }}>{ev.action}</div>
                      <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginTop:2 }}>{ev.who} · {ev.at}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer ações */}
          <div style={{ padding:'14px 20px', borderTop:`1px solid ${t.line}`, display:'flex', gap:8, background:t.surface }}>
            <Button theme={t} variant="success" size="sm" icon={<Icon.Check size={14}/>}>Aprovar conta</Button>
            <Button theme={t} variant="danger"  size="sm" icon={<Icon.X size={14}/>}>Reprovar</Button>
            <Button theme={t} variant="outline" size="sm">Pedir documentos</Button>
            <div style={{ flex:1 }}/>
            <Button theme={t} variant="ghost" size="sm" icon={<Icon.ExternalLink size={13}/>}>Ver no Stripe</Button>
          </div>
        </Card>
      </div>
    </AdRShell>
  );
}

// ─── 07 · Webhooks & Gateway ─────────────────────────────────────────────────
function AdWebhooks({ theme }) {
  const t = theme;
  const failed = ADM.webhooks.filter(w=>w.status==='failed');
  return (
    <AdRShell theme={t} active="webhooks" sub="Financeiro · observabilidade gateway" title="Webhooks & Gateway"
      actions={<>
        <Button theme={t} variant="danger" size="sm" icon={<Icon.Refresh size={14}/>}>Reprocessar {failed.length} falhas</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Refresh size={14}/>}>Atualizar</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <MiniStat theme={t} label="Stripe" value="Conectado" tone="success" sub="webhook ativo"/>
        <MiniStat theme={t} label="Falhas 24h" value={String(ADM.webhookFails24h)} tone="danger" sub="requer atenção"/>
        <MiniStat theme={t} label="Taxa de sucesso" value="96,7%" tone="success" sub="dos webhooks"/>
        <MiniStat theme={t} label="Último evento" value="há 3min" sub="payment_intent"/>
      </div>

      <FinancialAlert theme={t} tone="warn"
        title="Backend retorna HTTP 200 em falhas internas — Stripe não faz retry automático"
        body="Corrija o handler para retornar 5xx em falha real. Até lá, reprocesse manualmente pela tabela abaixo."
        action={<Button theme={t} variant="outline" size="sm" icon={<Icon.ExternalLink size={13}/>}>Docs Stripe</Button>}
      />

      <div style={{ display:'flex', gap:5 }}>
        {[['Todos',ADM.webhooks.length],['Sucesso',ADM.webhooks.length-failed.length],['Falhas',failed.length]].map(([l,n],i) => (
          <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
        ))}
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Tipo de evento','Coach','Recebido','Latência','Status','Ações'].map(h => (
                  <Th key={h} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADM.webhooks.map((w,i) => (
                <tr key={w.id} style={{
                  borderTop: i ? `1px solid ${t.line}` : 'none',
                  background: w.status==='failed' ? `${t.danger}08` : 'transparent',
                }}>
                  <Td>
                    <div>
                      <span style={{ fontFamily:TOKENS.font.mono, fontSize:11, fontWeight:600, color: w.status==='failed' ? t.danger : t.ink }}>{w.type}</span>
                      {w.error && <div style={{ fontSize:10, color:t.danger, marginTop:2 }}>{w.error}</div>}
                    </div>
                  </Td>
                  <Td style={{ color:t.ink2, fontSize:12 }}>{w.coach}</Td>
                  <Td mono style={{ color:t.ink3, fontSize:11 }}>{w.received}</Td>
                  <Td mono style={{ color: w.latency==='timeout' ? t.danger : t.ink3, fontSize:11 }}>{w.latency}</Td>
                  <Td>
                    <Badge theme={t} tone={w.status==='ok'?'success':'danger'} size="sm">
                      {w.status==='ok'?'Sucesso':'Falha'}
                    </Badge>
                  </Td>
                  <Td>
                    <div style={{ display:'flex', gap:4 }}>
                      {w.status==='failed' && <Button theme={t} variant="danger" size="xs">Reprocessar</Button>}
                      <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} variant="ghost" size={26}/>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 08 · Planos & Features ───────────────────────────────────────────────────
function AdPlanos({ theme }) {
  const t = theme;
  const PLANS = [
    { id:'start', label:'START', price:'R$ 49,90', stripe:'price_1Ab1', trial:'14d', status:'active', maxStudents:'10', maxInvites:'3', storage:'5GB' },
    { id:'pro',   label:'PRO',   price:'R$ 99,90', stripe:'price_1Ab2', trial:'14d', status:'active', maxStudents:'60', maxInvites:'10', storage:'20GB' },
    { id:'elite', label:'ELITE', price:'R$199,90',  stripe:'price_1Ab3', trial:'7d',  status:'active', maxStudents:'∞',  maxInvites:'∞',  storage:'∞'   },
  ];
  const OVERRIDES = [
    { coach:'Renata Lacerda',  feature:'Financeiro avançado', until:'30 jun 2026', by:'Bruno Cubo' },
    { coach:'Lucas Hadad',     feature:'WhatsApp automático', until:'Permanente',  by:'Bruno Cubo' },
    { coach:'Aline Bonfim',    feature:'Múltiplos professores', until:'15 jun 2026', by:'Bruno Cubo' },
  ];
  const selPlan = PLANS[1]; // PRO selecionado por default

  const cellColor = (v) => v==='✓' ? t.success : v==='×' ? t.ink4 : t.info;
  const cellBg    = (v) => v==='✓' ? `${t.success}12` : v==='×' ? 'transparent' : `${t.info}12`;

  return (
    <AdRShell theme={t} active="planos" sub="Produto · planos e permissões" title="Planos & Features"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Plus size={14}/>}>Nova feature</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Check size={14}/>}>Salvar alterações</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 264px', gap:12, flex:1, minHeight:0, overflow:'hidden' }}>
        {/* Matriz */}
        <Card theme={t} p={0} style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ flex:1, overflow:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
              <thead>
                <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                  <Th style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2, width:'46%' }}>Feature</Th>
                  {PLANS.map(p => (
                    <th key={p.id} style={{
                      padding:'12px 14px', textAlign:'center',
                      fontSize:12, fontWeight:800,
                      borderBottom:`1px solid ${t.line}`,
                      background: p.id==='pro' ? `${t.accent}12` : t.surface2,
                      color: p.id==='pro' ? t.accent : t.ink3,
                      letterSpacing:'0.04em',
                    }}>
                      <div>{p.label}</div>
                      <div style={{ fontFamily:TOKENS.font.mono, fontSize:11, fontWeight:600, marginTop:2 }}>{p.price}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ADM.features.map((f,i) => (
                  <tr key={f.id} style={{ borderTop: i ? `1px solid ${t.line}` : 'none' }}>
                    <Td style={{ fontWeight:500, color:t.ink, fontSize:13 }}>{f.label}</Td>
                    {[f.start, f.pro, f.elite].map((v,ci) => (
                      <td key={ci} style={{
                        padding:'10px 14px', textAlign:'center',
                        background: PLANS[ci].id==='pro' ? `${t.accent}04` : 'transparent',
                      }}>
                        <span style={{
                          display:'inline-flex', alignItems:'center', justifyContent:'center',
                          fontFamily: (v==='✓'||v==='×') ? 'inherit' : TOKENS.font.mono,
                          fontWeight: v==='✓' ? 700 : v==='×' ? 400 : 700,
                          fontSize: v==='✓'||v==='×' ? 15 : 12,
                          color: cellColor(v),
                          background: cellBg(v),
                          borderRadius: (v==='✓'||v==='×') ? 99 : t.r.sm,
                          width: (v==='✓'||v==='×') ? 24 : 'auto',
                          height: (v==='✓'||v==='×') ? 24 : 'auto',
                          padding: (v==='✓'||v==='×') ? 0 : '2px 8px',
                        }}>{v}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Painel plano */}
        <Card theme={t} p={16} style={{ display:'flex', flexDirection:'column', gap:12, overflow:'auto' }}>
          <div>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:6 }}>Plano selecionado</div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:20, fontFamily:TOKENS.font.display, color:t.accent }}>{selPlan.label}</span>
              <Badge theme={t} tone="success" size="sm">Ativo</Badge>
            </div>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:18, fontWeight:700, color:t.ink, marginTop:2 }}>{selPlan.price}<span style={{ fontSize:11, fontWeight:400, color:t.ink3 }}>/mês</span></div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {[
              ['Stripe Price ID', selPlan.stripe],
              ['Trial',           selPlan.trial],
              ['Max alunos',      selPlan.maxStudents],
              ['Max convites',    selPlan.maxInvites],
              ['Storage',         selPlan.storage],
            ].map(([k,v]) => (
              <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'7px 0', borderBottom:`1px solid ${t.line}` }}>
                <span style={{ fontSize:12, color:t.ink3 }}>{k}</span>
                <span style={{ fontFamily:TOKENS.font.mono, fontSize:12, fontWeight:600, color:t.ink }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:8, paddingTop:4 }}>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Toggles</div>
            {[
              ['Cobrança automática', true ],
              ['WhatsApp automático', false],
              ['Financeiro avançado', true ],
              ['Múltiplos professores', false],
            ].map(([label, on]) => (
              <div key={label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontSize:12, color:t.ink }}>{label}</span>
                <div style={{
                  width:32, height:18, borderRadius:99,
                  background: on ? t.accent : t.line2,
                  position:'relative', transition:'background .2s',
                }}>
                  <div style={{
                    position:'absolute', top:3, left: on ? 15 : 3,
                    width:12, height:12, borderRadius:99,
                    background:'#fff', transition:'left .2s',
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Overrides */}
      <Card theme={t} p={0} style={{ flexShrink:0 }}>
        <div style={{ padding:'12px 16px', borderBottom:`1px solid ${t.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Overrides por professor</span>
          <Button theme={t} variant="outline" size="xs" icon={<Icon.Plus size={12}/>}>Adicionar override</Button>
        </div>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
          <thead>
            <tr style={{ background:t.surface2 }}>
              {['Professor','Feature liberada','Válido até','Adicionado por',''].map(h => (
                <Th key={h} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {OVERRIDES.map((o,i) => (
              <tr key={i} style={{ borderTop: i ? `1px solid ${t.line}` : 'none' }}>
                <Td><div style={{ display:'flex', alignItems:'center', gap:8 }}><Avatar name={o.coach} size={22} theme={t}/><span style={{ fontSize:12, fontWeight:600, color:t.ink }}>{o.coach}</span></div></Td>
                <Td><Badge theme={t} tone="accent" size="sm">{o.feature}</Badge></Td>
                <Td mono style={{ color:t.ink3, fontSize:11 }}>{o.until}</Td>
                <Td style={{ color:t.ink3, fontSize:12 }}>{o.by}</Td>
                <Td><IconButton theme={t} icon={<Icon.X size={13}/>} variant="ghost" size={26}/></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdRShell>
  );
}

// ─── 09 · Logs de Envio ──────────────────────────────────────────────────────
function AdLogsEnvio({ theme }) {
  const t = theme;
  const CHAN_ICON = { push:'🔔', email:'✉', whatsapp:'💬' };
  const STATUS_TONE = { delivered:'success', opened:'success', failed:'danger', bounced:'warn' };
  const STATUS_LABEL = { delivered:'Entregue', opened:'Aberto', failed:'Falhou', bounced:'Bounce' };
  const failed = ADM.notifLogs.filter(l=>l.status==='failed'||l.status==='bounced');
  return (
    <AdRShell theme={t} active="logs-envio" sub="Comunicação · logs de envio" title="Logs de envio"
      actions={<>
        <Button theme={t} variant="danger" size="sm" icon={<Icon.Refresh size={14}/>}>Reenviar lote ({failed.length} falhas)</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
      </>}>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10 }}>
        <MiniStat theme={t} label="Enviados hoje" value="284"/>
        <MiniStat theme={t} label="Entregues" value="261" tone="success"/>
        <MiniStat theme={t} label="Falhas" value={String(failed.length)} tone="danger"/>
        <MiniStat theme={t} label="Taxa entrega" value="91,9%" tone="success"/>
      </div>

      <div style={{ display:'flex', gap:5 }}>
        {[['Todos',10],['Push',5],['Email',3],['WhatsApp',2],['Falhos',failed.length]].map(([l,n],i) => (
          <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
        ))}
      </div>

      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ flex:1, overflow:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr style={{ background:t.surface2, position:'sticky', top:0, zIndex:1 }}>
                {['Horário','Canal','Destinatário','Assunto / Regra','Plataforma','Status','Ações'].map(h => (
                  <Th key={h} style={{ color:t.ink3, borderBottom:`1px solid ${t.line}`, background:t.surface2 }}>{h}</Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADM.notifLogs.map((l,i) => (
                <tr key={l.id} style={{
                  borderTop: i ? `1px solid ${t.line}` : 'none',
                  background: l.status==='failed'||l.status==='bounced' ? `${t.danger}07` : 'transparent',
                }}>
                  <Td mono style={{ color:t.ink3, fontSize:11 }}>{l.at}</Td>
                  <Td>
                    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <span style={{ fontSize:14 }}>{CHAN_ICON[l.channel]}</span>
                      <span style={{ fontSize:11, color:t.ink3, textTransform:'capitalize' }}>{l.channel}</span>
                    </div>
                  </Td>
                  <Td style={{ fontSize:12, color:t.ink, fontWeight:500 }}>{l.to}</Td>
                  <Td>
                    <div>
                      <div style={{ fontSize:12, color:t.ink }}>{l.subject}</div>
                      {l.error && <div style={{ fontSize:10, color:t.danger, marginTop:1 }}>{l.error}</div>}
                    </div>
                  </Td>
                  <Td><Badge theme={t} tone="neutral" size="sm">{l.platform}</Badge></Td>
                  <Td><Badge theme={t} tone={STATUS_TONE[l.status]||'neutral'} size="sm">{STATUS_LABEL[l.status]||l.status}</Badge></Td>
                  <Td>
                    <div style={{ display:'flex', gap:4 }}>
                      {(l.status==='failed'||l.status==='bounced') && <Button theme={t} variant="outline" size="xs">Reenviar</Button>}
                      <IconButton theme={t} icon={<Icon.MoreV size={13}/>} variant="ghost" size={26}/>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 10 · Canais & WhatsApp ───────────────────────────────────────────────────
function AdCanais({ theme }) {
  const t = theme;
  return (
    <AdRShell theme={t} active="canais" sub="Comunicação · canais de envio" title="Canais & WhatsApp"
      actions={<Button theme={t} variant="outline" size="sm" icon={<Icon.Refresh size={14}/>}>Verificar status</Button>}>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12 }}>

        {/* Push */}
        <Card theme={t} p={20} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:4 }}>Push (APNs/FCM)</div>
              <div style={{ fontSize:16, fontWeight:700, color:t.ink }}>Notificações Push</div>
            </div>
            <Badge theme={t} tone="success">Operacional</Badge>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {[['Sender score','98/100'],['DKIM + SPF','✓ Válido'],['Tokens iOS','4.1k'],['Tokens Android','14']].map(([k,v]) => (
              <div key={k} style={{ background:t.surface2, borderRadius:t.r.md, padding:'9px 10px' }}>
                <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:2 }}>{k}</div>
                <div style={{ fontSize:13, fontWeight:700, color:t.ink }}>{v}</div>
              </div>
            ))}
          </div>
          <Button theme={t} variant="outline" size="sm">Configurar domínio push</Button>
          <div style={{ borderTop:`1px solid ${t.line}`, paddingTop:12 }}>
            <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:8 }}>Últimas notificações</div>
            {ADM.notifLogs.filter(l=>l.channel==='push').slice(0,3).map(l => (
              <div key={l.id} style={{ display:'flex', gap:8, alignItems:'center', padding:'5px 0', borderBottom:`1px solid ${t.line}` }}>
                <span style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, width:36 }}>{l.at}</span>
                <span style={{ flex:1, fontSize:11, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{l.subject}</span>
                <Badge theme={t} tone={l.status==='delivered'||l.status==='opened'?'success':l.status==='failed'?'danger':'warn'} size="sm">
                  {l.status==='delivered'?'OK':l.status==='opened'?'Aberto':l.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Email */}
        <Card theme={t} p={20} style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:4 }}>Email (Resend)</div>
              <div style={{ fontSize:16, fontWeight:700, color:t.ink }}>Email transacional</div>
            </div>
            <Badge theme={t} tone="success">Operacional</Badge>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {[['Domínio','traino.com.br'],['DKIM','✓ Verificado'],['Bounces 24h','2'],['Abertos 24h','68%']].map(([k,v]) => (
              <div key={k} style={{ background:t.surface2, borderRadius:t.r.md, padding:'9px 10px' }}>
                <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:2 }}>{k}</div>
                <div style={{ fontSize:13, fontWeight:700, color:t.ink }}>{v}</div>
              </div>
            ))}
          </div>
          <Button theme={t} variant="outline" size="sm">Configurar SMTP</Button>
          <div style={{ borderTop:`1px solid ${t.line}`, paddingTop:12 }}>
            <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:8 }}>Últimos emails</div>
            {ADM.notifLogs.filter(l=>l.channel==='email').slice(0,3).map(l => (
              <div key={l.id} style={{ display:'flex', gap:8, alignItems:'center', padding:'5px 0', borderBottom:`1px solid ${t.line}` }}>
                <span style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, width:36 }}>{l.at}</span>
                <span style={{ flex:1, fontSize:11, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{l.subject}</span>
                <Badge theme={t} tone={l.status==='delivered'||l.status==='opened'?'success':'warn'} size="sm">
                  {l.status==='delivered'?'OK':l.status==='opened'?'Aberto':l.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* WhatsApp */}
        <Card theme={t} p={20} style={{
          display:'flex', flexDirection:'column', gap:14,
          border:`1.5px dashed ${t.danger}60`,
          background:`${t.danger}04`,
        }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
            <div>
              <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.danger, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:4 }}>WhatsApp Business</div>
              <div style={{ fontSize:16, fontWeight:700, color:t.ink }}>Mensagens WA</div>
            </div>
            <Badge theme={t} tone="danger">Desconectado</Badge>
          </div>

          <div style={{ background:`${t.danger}10`, border:`1px solid ${t.danger}30`, borderRadius:t.r.lg, padding:'12px 14px' }}>
            <div style={{ fontSize:13, fontWeight:700, color:t.danger, marginBottom:4 }}>Não conectado</div>
            <div style={{ fontSize:12, color:t.ink2, marginBottom:8 }}>Cobranças não estão sendo enviadas via WA</div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:8 }}>
              {[['Número','—'],['Provedor','Twilio / Z-API'],['Msgs falhadas 24h','42'],['Alunos afetados','9']].map(([k,v]) => (
                <div key={k}>
                  <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono }}>{k}</div>
                  <div style={{ fontSize:12, fontWeight:600, color: k==='Msgs falhadas 24h'||k==='Alunos afetados' ? t.danger : t.ink }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <FinancialAlert theme={t} tone="warn"
            title="Régua D+15 afetando 9 alunos sem WA"
            body="Último aviso da régua não está sendo entregue. Configure o canal para ativar."
          />

          <Button theme={t} variant="primary" size="md" block icon={<Icon.Whatsapp size={15}/>}>
            Conectar WhatsApp Business
          </Button>
        </Card>
      </div>

      {/* Log unificado */}
      <Card theme={t} p={0} style={{ flex:1, overflow:'hidden', display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'12px 16px', borderBottom:`1px solid ${t.line}`, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Últimas mensagens · todos os canais</span>
          <div style={{ display:'flex', gap:5 }}>
            {[['Todos',10],['Push',5],['Email',3],['WA',2]].map(([l,n],i) => (
              <AdmChip key={l} theme={t} label={l} count={n} active={i===0}/>
            ))}
          </div>
        </div>
        <div style={{ flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:0 }}>
          {ADM.notifLogs.slice(0,6).map((l,i) => (
            <div key={l.id} style={{
              display:'flex', gap:12, alignItems:'center',
              padding:'10px 16px',
              borderBottom: i<5 ? `1px solid ${t.line}` : 'none',
              background: l.status==='failed'||l.status==='bounced' ? `${t.danger}06` : 'transparent',
            }}>
              <span style={{ fontSize:16 }}>{ l.channel==='push'?'🔔':l.channel==='email'?'✉':'💬' }</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:12, fontWeight:600, color:t.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{l.subject}</div>
                <div style={{ fontSize:10, color:t.ink3 }}>Para: {l.to} · {l.platform}</div>
                {l.error && <div style={{ fontSize:10, color:t.danger }}>{l.error}</div>}
              </div>
              <span style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono }}>{l.at}</span>
              <Badge theme={t} tone={l.status==='delivered'||l.status==='opened'?'success':l.status==='failed'?'danger':'warn'} size="sm">
                {l.status==='delivered'?'OK':l.status==='opened'?'Aberto':l.status==='failed'?'Falhou':'Bounce'}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </AdRShell>
  );
}

// ─── 11 · Configurações ──────────────────────────────────────────────────────
function AdConfiguracoes({ theme }) {
  const t = theme;
  return (
    <AdRShell theme={t} active="configuracoes" sub="Sistema · configurações" title="Configurações"
      actions={<>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Check size={14}/>}>Salvar alterações</Button>
      </>}>

      <Tabs theme={t} items={['Geral','Taxas','Régua de cobrança']} active="Taxas"/>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, flex:1, minHeight:0, overflow:'hidden' }}>

        {/* Taxas */}
        <Card theme={t} p={20} style={{ display:'flex', flexDirection:'column', gap:16, overflow:'auto' }}>
          <div>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em', marginBottom:4 }}>Taxas por Método</div>
            <div style={{ fontSize:12, color:t.ink3 }}>Taxa retida pela Trae em cada pagamento processado</div>
          </div>

          {Object.values(ADM.taxas).map(tx => (
            <div key={tx.code} style={{ background:t.surface2, borderRadius:t.r.lg, padding:'14px 16px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, color:t.ink }}>{tx.label}</div>
                  <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, color:t.ink4 }}>{tx.code}</div>
                </div>
                <div style={{ fontFamily:TOKENS.font.mono, fontSize:18, fontWeight:700, color:t.accent }}>
                  {(tx.trae + tx.stripe).toFixed(2)}%
                  <span style={{ fontSize:11, fontWeight:400, color:t.ink3 }}> total</span>
                </div>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
                <div>
                  <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:4 }}>Taxa Trae (%)</div>
                  <div style={{ background:t.surface, border:`1px solid ${t.line}`, borderRadius:t.r.md, padding:'7px 10px', fontFamily:TOKENS.font.mono, fontSize:13, fontWeight:700, color:t.ink }}>
                    {tx.trae}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:4 }}>Taxa Stripe (%)</div>
                  <div style={{ background:t.surface3, border:`1px solid ${t.line}`, borderRadius:t.r.md, padding:'7px 10px', fontFamily:TOKENS.font.mono, fontSize:13, color:t.ink3 }}>
                    {tx.stripe} <span style={{ fontSize:10 }}>fixo</span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:t.ink4, fontFamily:TOKENS.font.mono, marginBottom:4 }}>Aplicada em (R$)</div>
                  <div style={{ background:t.surface, border:`1px solid ${t.line}`, borderRadius:t.r.md, padding:'7px 10px', fontFamily:TOKENS.font.mono, fontSize:13, fontWeight:700, color:t.success }}>
                    {brl(tx.applied)}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div style={{ background:t.surface2, borderRadius:t.r.lg, padding:'14px 16px' }}>
            <div style={{ fontSize:14, fontWeight:700, color:t.ink, marginBottom:8 }}>Taxa mínima por transação</div>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <div style={{ fontSize:12, color:t.ink3, flex:1 }}>Cobrança mínima por transação (R$)</div>
              <div style={{ background:t.surface, border:`1px solid ${t.line}`, borderRadius:t.r.md, padding:'7px 10px', fontFamily:TOKENS.font.mono, fontSize:13, fontWeight:700, color:t.ink, width:80, textAlign:'right' }}>
                1,00
              </div>
            </div>
          </div>
        </Card>

        {/* Crons */}
        <Card theme={t} p={0} style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'14px 16px', borderBottom:`1px solid ${t.line}` }}>
            <div style={{ fontFamily:TOKENS.font.mono, fontSize:10, fontWeight:700, color:t.ink4, textTransform:'uppercase', letterSpacing:'0.1em' }}>Cron Jobs</div>
          </div>
          <div style={{ flex:1, overflow:'auto', display:'flex', flexDirection:'column' }}>
            {ADM.crons.map((c,i) => (
              <div key={c.name} style={{
                display:'flex', gap:10, alignItems:'center',
                padding:'12px 16px',
                borderBottom: i < ADM.crons.length-1 ? `1px solid ${t.line}` : 'none',
                background: c.status==='error' ? `${t.danger}08` : 'transparent',
              }}>
                <span style={{
                  width:8, height:8, borderRadius:99, flexShrink:0,
                  background: c.status==='ok' ? t.success : t.danger,
                  boxShadow: c.status==='ok' ? `0 0 6px ${t.success}60` : `0 0 6px ${t.danger}60`,
                }}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:TOKENS.font.mono, fontSize:11, fontWeight:600, color: c.status==='error' ? t.danger : t.ink }}>{c.name}</div>
                  <div style={{ fontSize:10, color:t.ink3, marginTop:1 }}>{c.freq} · último: {c.last}</div>
                  {c.error && <div style={{ fontSize:10, color:t.danger, marginTop:2 }}>{c.error}</div>}
                </div>
                <IconButton theme={t} icon={<Icon.Play size={11}/>} variant="ghost" size={26}/>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AdRShell>
  );
}

// ─── Exports ─────────────────────────────────────────────────────────────────
Object.assign(window, {
  ADM, BankStatusBadge, AdmChip, ADR_NAV, AdRShell,
  AdFinVisao, AdFinCobrancas, AdFinTransacoes, AdFinRepasses, AdFinInadimplentes,
  AdContasBancarias, AdWebhooks, AdPlanos,
  AdLogsEnvio, AdCanais, AdConfiguracoes,
});
