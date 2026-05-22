// Traino — Painel Admin · Desktop (1440x900)
// Negócio, operação, suporte, QA. Dark padrão (admin sério).

// Shell with sidebar
function AdShell({ theme, active, title, sub, children, actions }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink, fontFamily: TOKENS.font.body,
      display: 'grid', gridTemplateColumns: '224px 1fr',
    }}>
      <aside style={{
        background: t.surface, borderRight: `1px solid ${t.line}`,
        padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div style={{ padding: '0 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrainoLogo theme={t} size={18}/>
          <Badge theme={t} tone="danger" size="sm">ADMIN</Badge>
        </div>
        <Search theme={t} placeholder="Buscar…" size="sm"/>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}>
          {ADMIN_NAV.map(n => (
            <NavItem key={n.id} theme={t} compact icon={React.createElement(Icon[n.icon], { size: 16 })} label={n.label} badge={n.badge} active={n.id === active}/>
          ))}
        </div>
        <div style={{ marginTop: 'auto', padding: '12px', background: t.surface2, border: `1px solid ${t.line}`, borderRadius: t.r.lg, display: 'flex', gap: 10, alignItems: 'center' }}>
          <Avatar name="Bruno Cubo" size={32}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Bruno Cubo</div>
            <div style={{ fontSize: 10, color: t.ink3 }}>Eng · Admin total</div>
          </div>
          <IconButton theme={t} icon={<Icon.Logout size={14}/>} size={28} variant="ghost"/>
        </div>
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{
          height: 56, padding: '0 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: `1px solid ${t.line}`,
        }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>
            <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 22, lineHeight: 1, letterSpacing: '-0.01em' }}>{title}</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {actions}
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="ghost" badge/>
            <IconButton theme={t} icon={<Icon.Settings size={16}/>} variant="ghost"/>
          </div>
        </header>
        <div style={{ flex: 1, overflow: 'hidden', padding: 20, display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>{children}</div>
      </div>
    </div>
  );
}

// ─── 01 · Dashboard ──────────────────────────────────────────────────────
function AdDash({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="dash" sub="Maio 2026 · ao vivo" title="Dashboard">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
        {[
          { l: 'Professores', v: '487', d: '+12 mês' },
          { l: 'Alunos', v: '11.240', d: '+842 mês' },
          { l: 'Leads', v: '328', d: '+18%' },
          { l: 'Sessões ativas', v: '187', d: 'agora' },
          { l: 'Receita (MRR)', v: 'R$ 52.840', d: '+24% mês' },
          { l: 'Churn', v: '3,1%', d: '-0,4%' },
        ].map(s => (
          <Stat key={s.l} theme={t} label={s.l} value={s.v} delta={s.d}/>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>RECEITA MRR · 12 MESES</SectionTitle>
              <Tabs theme={t} items={['6m','12m','24m','TUDO']} active="12m" size="sm"/>
            </div>
            <Bars theme={t} data={[28,32,36,38,40,42,44,46,48,50,52,53]} labels={DATA.monthLabels} height={140}/>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>FUNIL · ÚLT. 30 DIAS</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { l: 'Visitantes únicos', v: 12480, p: 100, c: t.info },
                { l: 'Cadastros (lead)', v: 892, p: 71, c: t.accent },
                { l: 'Iniciou trial', v: 328, p: 26, c: t.warn },
                { l: 'Converteu em PRO', v: 142, p: 11, c: t.success },
              ].map(f => (
                <div key={f.l}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 12 }}>
                    <span style={{ color: t.ink2 }}>{f.l}</span>
                    <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 600 }}>{f.v.toLocaleString('pt-BR')} <span style={{ color: t.ink3 }}>· {f.p}%</span></span>
                  </div>
                  <div style={{ height: 10, background: t.surface3, borderRadius: 99, overflow: 'hidden' }}>
                    <div style={{ width: f.p + '%', height: '100%', background: f.c, borderRadius: 99 }}/>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>STATUS PROFESSORES</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { l: 'Ativos pagantes', v: '412', c: 'success' },
                { l: 'Em trial', v: '48', c: 'info' },
                { l: 'Tolerância', v: '14', c: 'warn' },
                { l: 'Falha pagamento', v: '8', c: 'danger' },
                { l: 'Cancelados (30d)', v: '5', c: 'neutral' },
              ].map(s => (
                <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: `1px solid ${t.line}` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 99, background: t[s.c === 'neutral' ? 'ink3' : s.c] }}/>
                    <span style={{ fontSize: 12, color: t.ink2 }}>{s.l}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--display)', fontSize: 22, color: t.ink, letterSpacing: '-0.01em' }}>{s.v}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>ALERTAS OPERACIONAIS</SectionTitle>
            {[
              { i: 'Alert',  c: 'danger', t: '8 cobranças falharam', d: 'Stripe · últimas 24h' },
              { i: 'Clock',  c: 'warn',   t: '14 trials expirando', d: 'próximas 48h' },
              { i: 'Stripe', c: 'info',   t: '12 webhooks falhos',  d: 'invoice.paid · ontem' },
              { i: 'Doc',    c: 'info',   t: '23 leads sem contato',  d: '>72h sem resposta' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'start', padding: '10px 0', borderBottom: i < 3 ? `1px solid ${t.line}` : 'none' }}>
                <span style={{ width: 28, height: 28, borderRadius: 99, background: t[a.c] + '20', color: t[a.c], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{React.createElement(Icon[a.i], { size: 14 })}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{a.t}</div>
                  <div style={{ fontSize: 11, color: t.ink3 }}>{a.d}</div>
                </div>
                <Icon.ChevronRight size={14} style={{ color: t.ink3 }}/>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </AdShell>
  );
}

// ─── 02 · Professores ────────────────────────────────────────────────────
function AdProfessores({ theme }) {
  const t = theme;
  const profs = [
    { n: 'Renata Lacerda',    e: 'renata@traino.com',     p: 'PRO',   tr: '—',  d: '—',  to: '—',  s: 'ativo',    ult: '10/mai · Stripe', id: 'cf_8K1L', uid: 'auth_a7d2' },
    { n: 'Diogo Marçal',      e: 'diogo@m4peformance.com',p: 'ELITE', tr: '—',  d: '—',  to: '—',  s: 'ativo',    ult: '05/mai · Stripe', id: 'cf_2P9F', uid: 'auth_b9e3' },
    { n: 'Tatiana Ribeiro',   e: 'tati.r@gmail.com',      p: 'PRO',   tr: 'trial', d: '4', to: '—',  s: 'trial',   ult: '—',                id: 'cf_4G8H', uid: 'auth_c2f4' },
    { n: 'Marcos Aurélio',    e: 'mauréliopt@me.com',     p: 'START', tr: '—',  d: '—',  to: '5',  s: 'tolerância', ult: '12/abr · Pix',   id: 'cf_9Q1R', uid: 'auth_d4a5' },
    { n: 'Camila Borges',     e: 'camilab@coach.com.br',  p: 'PRO',   tr: '—',  d: '—',  to: '—',  s: 'falha',   ult: '03/mai · falhou',   id: 'cf_5T6Y', uid: 'auth_e7b6' },
    { n: 'Pedro Henrique',    e: 'ph.coach@gmail.com',    p: 'START', tr: '—',  d: '—',  to: '—',  s: 'cancelado', ult: '01/abr · Stripe', id: 'cf_3W2X', uid: 'auth_f1c7' },
    { n: 'Bruna Falcão',      e: 'bruna.falcao@me.com',   p: 'PRO',   tr: '—',  d: '—',  to: '—',  s: 'ativo',    ult: '08/mai · Stripe', id: 'cf_7E8R', uid: 'auth_g3d8' },
    { n: 'Rodrigo Setubal',   e: 'rodrigo@stcoach.com',   p: 'ELITE', tr: '—',  d: '—',  to: '—',  s: 'ativo',    ult: '01/mai · Stripe', id: 'cf_1U4I', uid: 'auth_h5e9' },
    { n: 'Sandra Mello',      e: 'sandra.m@gmail.com',    p: 'PRO',   tr: 'trial', d: '12','to': '—', s: 'trial',  ult: '—',                id: 'cf_6O7P', uid: 'auth_i2f1' },
    { n: 'Felipe Cardoso',    e: 'felipe@cardosocoach.com',p: 'START',tr: '—',  d: '—',  to: '—',  s: 'ativo',    ult: '10/mai · Pix',     id: 'cf_8L9K', uid: 'auth_j4a2' },
  ];
  return (
    <AdShell theme={t} active="prof" sub="487 contas" title="Professores"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Export CSV</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Criar conta</Button>
      </>}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <Chip theme={t} active>Todos · 487</Chip>
          <Chip theme={t}>Ativos · 412</Chip>
          <Chip theme={t}>Trial · 48</Chip>
          <Chip theme={t}>Tolerância · 14</Chip>
          <Chip theme={t}>Falha · 8</Chip>
          <Chip theme={t}>Cancelados · 5</Chip>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Search theme={t} placeholder="Nome, e-mail ou ID…" size="sm" style={{ width: 280 }}/>
          <IconButton theme={t} icon={<Icon.Filter size={14}/>} variant="outline" size={32}/>
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Table theme={t} dense columns={[
          { key: 'prof', label: 'Professor', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={r.n} size={28}/>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: t.ink }}>{r.n}</div>
                <div style={{ fontSize: 10, color: t.ink3 }}>{r.e}</div>
              </div>
            </div>
          )},
          { key: 'pl', label: 'Plano', render: r => <Badge theme={t} tone={r.p === 'ELITE' ? 'accent' : 'neutral'} size="sm">{r.p}</Badge> },
          { key: 'tr', label: 'Trial', render: r => r.tr === '—' ? <span style={{ color: t.ink4 }}>—</span> : <Badge theme={t} tone="info" size="sm">{r.tr}</Badge> },
          { key: 'd', label: 'Dias rest.', render: r => <span style={{ fontFamily: TOKENS.font.mono }}>{r.d}</span> },
          { key: 'to', label: 'Tolerância', render: r => r.to === '—' ? <span style={{ color: t.ink4 }}>—</span> : <Badge theme={t} tone="warn" size="sm">{r.to}d</Badge> },
          { key: 's', label: 'Status', render: r => {
            const m = { ativo: 'success', trial: 'info', 'tolerância': 'warn', falha: 'danger', cancelado: 'neutral' };
            return <Badge theme={t} tone={m[r.s]} size="sm">{r.s}</Badge>;
          }},
          { key: 'ult', label: 'Últ. pagamento', render: r => <span style={{ fontSize: 11, color: t.ink2 }}>{r.ult}</span> },
          { key: 'id', label: 'ID', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>{r.id}</span> },
          { key: 'uid', label: 'User ID', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>{r.uid}</span> },
          { key: 'a', label: '', align: 'right', render: () => (
            <span style={{ display: 'inline-flex', gap: 4 }}>
              <IconButton theme={t} icon={<Icon.Copy size={12}/>} size={24} variant="ghost"/>
              <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} size={24} variant="ghost"/>
              <IconButton theme={t} icon={<Icon.MoreV size={12}/>} size={24} variant="ghost"/>
            </span>
          )},
        ]} rows={profs}/>
      </Card>
    </AdShell>
  );
}

// ─── 03 · Detalhe + ações ────────────────────────────────────────────────
function AdProfDetalhe({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="prof" sub="cf_8K1L · auth_a7d2" title="Renata Lacerda">
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <Avatar name="Renata Lacerda" size={72}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 32, lineHeight: 1, letterSpacing: '-0.02em' }}>RENATA LACERDA</div>
                <div style={{ fontSize: 13, color: t.ink3, marginTop: 4 }}>renata@traino.com · CREF 012345-G/SP</div>
                <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                  <Badge theme={t} tone="accent">PRO</Badge>
                  <Badge theme={t} tone="success">Ativo</Badge>
                  <Badge theme={t} tone="neutral">23 alunos</Badge>
                </div>
              </div>
            </div>
            <Divider theme={t} style={{ margin: '16px 0' }}/>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {[
                ['Plano',        'PRO mensal'],
                ['MRR',          'R$ 99,90'],
                ['LTV',          'R$ 2.218'],
                ['Cliente desde','jan/24'],
                ['Status pgto',  'Adimplente'],
                ['Forma pgto',   'Stripe · *4242'],
                ['Próx. cobrança','05/jun'],
                ['Última atualiz.','2 dias'],
              ].map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 10, color: t.ink3, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card theme={t} p={20}>
            <SectionTitle theme={t}>HISTÓRICO DE EVENTOS</SectionTitle>
            <div style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                ['10/mai 09:14', 'invoice.paid',    'Stripe inv_8K1L · R$ 99,90', 'success'],
                ['09/mai 09:13', 'invoice.created', 'Stripe inv_8K1L', 'info'],
                ['08/mai 14:22', 'student.created', 'Carla Mendes (a1) · vinculada', 'neutral'],
                ['05/mai 10:01', 'workout.sent',    'Carla Mendes · Bloco A S3', 'neutral'],
                ['02/mai 16:48', 'plan.upgraded',   'START → PRO', 'warn'],
                ['25/abr 22:15', 'login',           'IP 187.41.x.x · São Paulo', 'neutral'],
                ['12/abr 11:30', 'session.created', 'Mariana Vasques (a5) · convite enviado', 'info'],
              ].map(([d, e, det, c], i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '110px 140px 1fr', gap: 12, padding: '6px 0', borderBottom: `1px solid ${t.line}` }}>
                  <span>{d}</span>
                  <span style={{ color: t[c === 'neutral' ? 'ink2' : c] }}>{e}</span>
                  <span style={{ color: t.ink2 }}>{det}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', gap: 12, overflow: 'auto' }}>
          <SectionTitle theme={t}>AÇÕES RÁPIDAS</SectionTitle>
          {[
            { sec: 'ACESSO', items: [
              { l: 'Ativar conta', i: 'Check2', tone: 'success' },
              { l: 'Desativar conta', i: 'X', tone: 'danger' },
              { l: 'Resetar senha', i: 'Lock' },
              { l: 'Abrir como (impersonar)', i: 'User' },
            ]},
            { sec: 'ASSINATURA', items: [
              { l: 'Ativar por 30 dias', i: 'Calendar', tone: 'success' },
              { l: 'Colocar em tolerância', i: 'Clock', tone: 'warn' },
              { l: 'Remover tolerância', i: 'X' },
              { l: 'Desativar assinatura', i: 'X', tone: 'danger' },
            ]},
            { sec: 'TRIAL', items: [
              { l: 'Resetar trial', i: 'Refresh' },
              { l: 'Estender +14 dias', i: 'Plus' },
              { l: 'Liberar trial agora', i: 'Bolt' },
              { l: 'Gerenciar trial', i: 'Tool' },
            ]},
            { sec: 'UTILITÁRIOS', items: [
              { l: 'Copiar e-mail', i: 'Copy' },
              { l: 'Copiar ID interno', i: 'Copy' },
              { l: 'Copiar User ID', i: 'Copy' },
              { l: 'Reset billing QA', i: 'Tool', tone: 'warn' },
              { l: 'Abrir central', i: 'ExternalLink' },
            ]},
          ].map(g => (
            <div key={g.sec}>
              <div style={{ fontSize: 10, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{g.sec}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {g.items.map(it => (
                  <button key={it.l} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    background: t.surface2, border: `1px solid ${t.line}`,
                    borderRadius: t.r.md, padding: '8px 12px',
                    cursor: 'pointer', textAlign: 'left',
                    color: it.tone === 'danger' ? t.danger : it.tone === 'warn' ? t.warn : it.tone === 'success' ? t.success : t.ink,
                    fontSize: 12, fontWeight: 600,
                  }}>
                    <span>{React.createElement(Icon[it.i], { size: 14 })}</span>
                    {it.l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </AdShell>
  );
}

// ─── 04 · Alunos ─────────────────────────────────────────────────────────
function AdAlunos({ theme }) {
  const t = theme;
  const rows = [
    { n: 'Carla Mendes',     e: 'carla.mendes@gmail.com',    xp: 1240, p: 'Renata Lacerda',  cp: 'RLAC-01', uid: 'au_8C9A', id: 'st_4F8', s: 'ativo' },
    { n: 'Diego Marçal',     e: 'diego.marcal@outlook.com',  xp: 2480, p: 'Renata Lacerda',  cp: 'RLAC-01', uid: 'au_2J4K', id: 'st_5K2', s: 'ativo' },
    { n: 'Lucas Hadad',      e: 'lucas.hadad@me.com',        xp: 3120, p: 'Renata Lacerda',  cp: 'RLAC-01', uid: 'au_1F3G', id: 'st_2A8', s: 'ativo' },
    { n: 'Andre Carvalho',   e: 'andre.c@gmail.com',         xp: 740,  p: 'Diogo Marçal',    cp: 'DMAR-01', uid: 'au_7H4N', id: 'st_8C3', s: 'risco' },
    { n: 'Patricia Lima',    e: 'patty.lima@gmail.com',      xp: 1820, p: 'Diogo Marçal',    cp: 'DMAR-01', uid: 'au_3R5T', id: 'st_9E1', s: 'ativo' },
    { n: 'Marcio Esteves',   e: 'm.esteves@gmail.com',       xp: 60,   p: 'Tatiana Ribeiro', cp: 'TRIB-01', uid: 'au_4U6L', id: 'st_3G7', s: 'novo' },
    { n: 'Yasmin Rocha',     e: 'yas.rocha@me.com',          xp: 2940, p: 'Rodrigo Setubal', cp: 'RSET-01', uid: 'au_9P1Q', id: 'st_6B4', s: 'ativo' },
    { n: 'Henrique Falcão',  e: 'hen.falcao@gmail.com',      xp: 0,    p: '—',               cp: '—',       uid: 'au_5T7Y', id: 'st_7H2', s: 'sem prof' },
  ];
  return (
    <AdShell theme={t} active="alunos" sub="11.240 cadastrados" title="Alunos"
      actions={<Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Export CSV</Button>}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <Chip theme={t} active>Todos</Chip>
          <Chip theme={t}>Com professor</Chip>
          <Chip theme={t}>Sem professor</Chip>
          <Chip theme={t}>Risco · 412</Chip>
        </div>
        <Search theme={t} placeholder="Nome, e-mail, prof. ou ID…" size="sm" style={{ width: 320 }}/>
      </div>
      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden' }}>
        <Table theme={t} dense columns={[
          { key: 'n', label: 'Aluno', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={r.n} size={28}/>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{r.n}</div>
                <div style={{ fontSize: 10, color: t.ink3 }}>{r.e}</div>
              </div>
            </div>
          )},
          { key: 'xp', label: 'XP', render: r => <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: TOKENS.font.mono, fontWeight: 600 }}><Icon.Bolt size={12} style={{ color: t.accent }}/> {r.xp.toLocaleString('pt-BR')}</span> },
          { key: 'prof',  label: 'Professor', render: r => r.p === '—' ? <span style={{ color: t.ink4 }}>sem vínculo</span> : <span style={{ fontSize: 12 }}>{r.p}</span> },
          { key: 'cp', label: 'Cod prof.', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11 }}>{r.cp}</span> },
          { key: 'uid',label: 'User ID',   render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>{r.uid}</span> },
          { key: 'id', label: 'ID interno',render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>{r.id}</span> },
          { key: 's',  label: 'Status', render: r => {
            const m = { ativo: 'success', risco: 'danger', novo: 'info', 'sem prof': 'warn' };
            return <Badge theme={t} tone={m[r.s]} size="sm">{r.s}</Badge>;
          }},
          { key: 'a', label: '', align: 'right', render: () => (
            <span style={{ display: 'inline-flex', gap: 4 }}>
              <IconButton theme={t} icon={<Icon.Refresh size={12}/>} size={24} variant="ghost"/>
              <IconButton theme={t} icon={<Icon.MoreV size={12}/>} size={24} variant="ghost"/>
            </span>
          )},
        ]} rows={rows}/>
      </Card>
    </AdShell>
  );
}

// ─── 05 · Exercícios ─────────────────────────────────────────────────────
function AdExercicios({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="exerc" sub="850 exercícios na biblioteca" title="Exercícios"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Novo exercício</Button>}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['Todos · 850','Peito · 64','Perna · 132','Costas · 88','Ombro · 56','Bíceps · 42','Tríceps · 48','Abdômen · 74','Cardio · 38','Outros · 308'].map((c, i) => <Chip key={c} theme={t} active={i === 0}>{c}</Chip>)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, flex: 1, overflow: 'auto' }}>
        {DATA.exercicios.slice(0, 12).concat(DATA.exercicios.slice(0, 8)).map((ex, i) => (
          <Card key={i} theme={t} p={14}>
            <div style={{
              aspectRatio: '16/10', borderRadius: t.r.md,
              background: ex.video ? t.chipBg : t.surface2,
              border: `1px solid ${t.line}`,
              position: 'relative', marginBottom: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {ex.video
                ? <span style={{ color: '#fff' }}><Icon.Play size={28}/></span>
                : <span style={{ color: t.ink4 }}><Icon.X size={28}/></span>}
              <Badge theme={t} tone={ex.video ? 'danger' : 'neutral'} size="sm" style={{ position: 'absolute', top: 6, left: 6 }}>
                {ex.video ? 'VÍDEO' : 'SEM VÍDEO'}
              </Badge>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.nome}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 10, color: t.ink3 }}>{ex.grupo}</span>
              <span style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>ex_{((i + 1) * 17).toString(16)}</span>
            </div>
          </Card>
        ))}
      </div>
    </AdShell>
  );
}

// ─── 06 · XP / Streak ────────────────────────────────────────────────────
function AdXP({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="xp" sub="Sistema de gamificação" title="XP · Streak"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Nova regra</Button>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        <Stat theme={t} label="XP distribuídos · maio" value="284k" delta="+18%"/>
        <Stat theme={t} label="Streaks ativos" value="2.840"/>
        <Stat theme={t} label="Maior streak" value="312 dias" delta="Eduardo M."/>
        <Stat theme={t} label="Nível médio" value="6,2"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={20}>
          <SectionTitle theme={t}>REGRAS DE XP</SectionTitle>
          <Table theme={t} dense columns={[
            { key: 'r', label: 'Ação' },
            { key: 'xp', label: 'XP', render: r => <span style={{ color: t.accent, fontWeight: 700, fontFamily: TOKENS.font.mono }}>+{r.xp}</span> },
            { key: 'a', label: 'Ativa', render: r => <Switch theme={t} checked={r.a}/> },
          ]} rows={[
            { r: 'Concluir treino', xp: 50, a: true },
            { r: 'Novo recorde (PR)', xp: 100, a: true },
            { r: 'Treino antes das 7h', xp: 20, a: true },
            { r: 'Streak 7 dias', xp: 200, a: true },
            { r: 'Streak 30 dias', xp: 1000, a: true },
            { r: 'Avaliação enviada', xp: 80, a: true },
            { r: 'Foto de evolução', xp: 30, a: true },
            { r: 'Convidar amigo', xp: 150, a: false },
          ]}/>
        </Card>

        <Card theme={t} p={20}>
          <SectionTitle theme={t}>NÍVEIS</SectionTitle>
          {[
            { n: 1, l: 'Iniciante',  x: 0,    c: '#94A3B8' },
            { n: 2, l: 'Aprendiz',   x: 100,  c: '#64748B' },
            { n: 3, l: 'Persistente',x: 250,  c: '#0EA5E9' },
            { n: 4, l: 'Dedicado',   x: 500,  c: '#10B981' },
            { n: 5, l: 'Forte',      x: 800,  c: '#F59E0B' },
            { n: 6, l: 'Determinado',x: 1100, c: '#F97316' },
            { n: 7, l: 'Guerreiro',  x: 1500, c: '#EF4444' },
            { n: 8, l: 'Atleta',     x: 2000, c: '#DC2626' },
            { n: 9, l: 'Beast',      x: 3000, c: '#B91C1C' },
            { n: 10, l: 'Lendário',  x: 5000, c: '#7F1D1D' },
          ].map(lv => (
            <div key={lv.n} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: `1px solid ${t.line}` }}>
              <span style={{
                width: 32, height: 32, borderRadius: t.r.md,
                background: lv.c + '30', color: lv.c,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--display)', fontSize: 16,
              }}>{lv.n}</span>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{lv.l}</span>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{lv.x.toLocaleString('pt-BR')} XP</span>
              <IconButton theme={t} icon={<Icon.Edit size={12}/>} size={24} variant="ghost"/>
            </div>
          ))}
        </Card>
      </div>
    </AdShell>
  );
}

// ─── 07 · Marketing ──────────────────────────────────────────────────────
function AdMarketing({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="marketing" sub="Banners, campanhas, segmentação" title="Marketing"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Nova campanha</Button>}>
      <Tabs theme={t} variant="underline" active="banners" items={['Banners','Campanhas','Segmentos','Push','Templates']}/>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, flex: 1, overflow: 'auto' }}>
        {[
          { st: 'ATIVO',   c: 'success', t: 'Promo PRO 50% OFF',         d: 'app aluno · home',   p: '12k impressões · 3.8% CTR', s: '14 dias restantes' },
          { st: 'ATIVO',   c: 'success', t: 'Indique e ganhe',           d: 'app pro · sidebar',  p: '4.2k imp · 1.2% CTR',       s: 'sem expiração' },
          { st: 'AGENDADO',c: 'info',    t: 'Black Friday 2026',         d: 'web · landing',      p: '—',                          s: 'inicia 25/nov' },
          { st: 'INATIVO', c: 'neutral', t: 'Lançamento ELITE',          d: 'app pro · onboarding', p: '8.1k imp · 2.1% CTR',      s: 'finalizada 12/abr' },
          { st: 'ATIVO',   c: 'success', t: 'Anamnese atualizada',        d: 'app pro · banner',  p: '2.8k imp · 5.4% CTR',        s: '7 dias restantes' },
          { st: 'PAUSADO', c: 'warn',    t: 'Aluno convide amigo',        d: 'app aluno · perfil',p: '1.1k imp · 0.4% CTR',        s: 'pausada por baixa perf.' },
        ].map((b, i) => (
          <Card key={i} theme={t} p={16}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <Badge theme={t} tone={b.c} size="sm">{b.st}</Badge>
              <IconButton theme={t} icon={<Icon.MoreV size={14}/>} size={24} variant="ghost"/>
            </div>
            <div style={{
              aspectRatio: '16/9', borderRadius: t.r.md,
              background: `repeating-linear-gradient(135deg, ${t.surface2} 0 12px, ${t.surface3} 12px 24px)`,
              display: 'flex', alignItems: 'flex-end', padding: 12,
              marginBottom: 12,
            }}>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>↳ preview banner</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{b.t}</div>
            <div style={{ fontSize: 11, color: t.ink3, marginTop: 2 }}>{b.d}</div>
            <Divider theme={t} style={{ margin: '12px 0' }}/>
            <div style={{ fontSize: 11, color: t.ink2 }}>{b.p}</div>
            <div style={{ fontSize: 10, color: t.ink3, marginTop: 4 }}>{b.s}</div>
          </Card>
        ))}
      </div>
    </AdShell>
  );
}

// ─── 08 · Leads ──────────────────────────────────────────────────────────
function AdLeads({ theme }) {
  const t = theme;
  const leads = [
    { d: '14/mai 11:32', n: 'Felipe Andrade',    e: 'felipe.a@gmail.com',  c: 'Vila Mariana', o: 'landing', s: 'novo' },
    { d: '14/mai 09:18', n: 'Mariana Pacheco',   e: 'mari.p@me.com',       c: 'Recife',       o: 'IG ads',  s: 'contatado' },
    { d: '13/mai 22:04', n: 'Cesar Augusto',     e: 'cesar.aug@outlook.com', c: 'Belo Horizonte', o: 'landing', s: 'novo' },
    { d: '13/mai 17:41', n: 'Beatriz Marques',   e: 'bia.marques@gmail.com', c: 'Curitiba',   o: 'indicação', s: 'qualificado' },
    { d: '13/mai 14:09', n: 'Rodrigo Castro',    e: 'rcastro@coach.com',   c: 'São Paulo',    o: 'landing', s: 'trial' },
    { d: '12/mai 19:50', n: 'Larissa Yamamoto',  e: 'lari.yam@gmail.com',  c: 'Maringá',      o: 'IG ads',  s: 'perdido' },
    { d: '12/mai 11:21', n: 'João Castelan',     e: 'castelan.j@gmail.com', c: 'Florianópolis',o: 'landing', s: 'contatado' },
  ];
  return (
    <AdShell theme={t} active="leads" sub="328 leads neste mês" title="Leads"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Adicionar</Button>
      </>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
        {[
          { l: 'Novo',         v: 142, c: 'info' },
          { l: 'Contatado',    v: 87,  c: 'warn' },
          { l: 'Qualificado',  v: 48,  c: 'accent' },
          { l: 'Em trial',     v: 36,  c: 'success' },
          { l: 'Perdido',      v: 15,  c: 'danger' },
        ].map(k => (
          <Card key={k.l} theme={t} p={14}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, color: t.ink3, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{k.l}</span>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: t[k.c] }}/>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 32, lineHeight: 1, marginTop: 6 }}>{k.v}</div>
          </Card>
        ))}
      </div>

      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden' }}>
        <Table theme={t} dense columns={[
          { key: 'd', label: 'Quando', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{r.d}</span> },
          { key: 'n', label: 'Lead', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={r.n} size={26}/>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{r.n}</div>
                <div style={{ fontSize: 10, color: t.ink3 }}>{r.e}</div>
              </div>
            </div>
          )},
          { key: 'c', label: 'Cidade' },
          { key: 'o', label: 'Origem', render: r => <Badge theme={t} tone="neutral" size="sm">{r.o}</Badge> },
          { key: 's', label: 'Status', render: r => {
            const m = { novo: 'info', contatado: 'warn', qualificado: 'accent', trial: 'success', perdido: 'danger' };
            return <Badge theme={t} tone={m[r.s]} size="sm">{r.s}</Badge>;
          }},
          { key: 'a', label: '', align: 'right', render: () => <IconButton theme={t} icon={<Icon.Whatsapp size={12}/>} size={24} variant="ghost"/> },
        ]} rows={leads}/>
      </Card>
    </AdShell>
  );
}

// ─── 09 · Planos · Stripe ────────────────────────────────────────────────
function AdPlanos({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="planos" sub="Sincronia com Stripe" title="Planos · Stripe"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Refresh size={14}/>}>Sync agora</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Novo plano</Button>
      </>}>
      <Tabs theme={t} variant="underline" active="planos" items={['Planos','Webhooks','Erros · 12','Produtos Stripe']}/>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, flex: 1, minHeight: 0 }}>
        {[
          { n: 'START',  p: 'R$ 49,90',  a: 'até 10 alunos',          c: '142 contas', pid: 'prod_8K1L', prid: 'price_4F8a', sync: 'ok' },
          { n: 'PRO',    p: 'R$ 99,90',  a: 'até 30 alunos',          c: '284 contas', pid: 'prod_2P9F', prid: 'price_5K2c', sync: 'ok' },
          { n: 'ELITE',  p: 'R$ 199,90', a: 'ilimitado · multiprof',  c: '61 contas',  pid: 'prod_4G8H', prid: 'price_2A8e', sync: 'erro' },
        ].map(pl => (
          <Card key={pl.n} theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, letterSpacing: '-0.01em' }}>{pl.n}</div>
                <div style={{ fontSize: 11, color: t.ink3, marginTop: 4 }}>{pl.a}</div>
              </div>
              <Badge theme={t} tone={pl.sync === 'ok' ? 'success' : 'danger'} size="sm">{pl.sync === 'ok' ? 'sync ok' : 'erro sync'}</Badge>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 44, lineHeight: 1, marginTop: 18, letterSpacing: '-0.02em' }}>{pl.p}</div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>{pl.c}</div>
            <Divider theme={t} style={{ margin: '16px 0' }}/>
            <div style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>product_id</span><span style={{ color: t.ink2 }}>{pl.pid}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>price_id</span><span style={{ color: t.ink2 }}>{pl.prid}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>moeda</span><span style={{ color: t.ink2 }}>BRL</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}><span>recorrência</span><span style={{ color: t.ink2 }}>mensal</span></div>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
              <Button theme={t} variant="outline" size="sm">Editar</Button>
              <Button theme={t} variant="outline" size="sm" icon={<Icon.ExternalLink size={12}/>}>Abrir Stripe</Button>
            </div>
          </Card>
        ))}
      </div>
    </AdShell>
  );
}

// ─── 10 · Suporte ────────────────────────────────────────────────────────
function AdSuporte({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="suporte" sub="18 tickets abertos" title="Suporte"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Novo ticket</Button>}>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 300px', gap: 12, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: 14, borderBottom: `1px solid ${t.line}` }}>
            <Search theme={t} placeholder="Buscar ticket" size="sm"/>
            <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              <Chip theme={t} active>Abertos · 18</Chip>
              <Chip theme={t}>Meus · 6</Chip>
              <Chip theme={t}>Urgente · 3</Chip>
            </div>
          </div>
          <div style={{ overflow: 'auto', maxHeight: 600 }}>
            {[
              { n: 'Renata Lacerda',   t: '#1284 · Pagamento não confirmado', s: 'urgente', d: 'há 4 min', a: true },
              { n: 'Diogo Marçal',     t: '#1283 · Não consigo enviar treino', s: 'normal', d: 'há 17 min' },
              { n: 'Camila Borges',    t: '#1282 · Cartão recusado pela 3ª vez', s: 'urgente', d: 'há 32 min' },
              { n: 'Tatiana Ribeiro',  t: '#1281 · Como funciona o trial?', s: 'baixa', d: 'há 1h' },
              { n: 'Marcos Aurélio',   t: '#1280 · Quero migrar do app antigo', s: 'normal', d: 'há 2h' },
              { n: 'Felipe Cardoso',   t: '#1279 · Importação CSV com erro', s: 'normal', d: 'há 4h' },
            ].map((tk, i) => (
              <div key={i} style={{
                display: 'flex', gap: 10,
                padding: '12px 14px',
                background: tk.a ? t.surface2 : 'transparent',
                borderLeft: `3px solid ${tk.a ? t.accent : 'transparent'}`,
                borderBottom: `1px solid ${t.line}`,
                cursor: 'pointer',
              }}>
                <Avatar name={tk.n} size={32}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 12, fontWeight: 700 }}>{tk.n}</span>
                    <span style={{ fontSize: 10, color: t.ink3 }}>{tk.d}</span>
                  </div>
                  <div style={{ fontSize: 11, color: t.ink2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tk.t}</div>
                  <Badge theme={t} tone={tk.s === 'urgente' ? 'danger' : tk.s === 'normal' ? 'info' : 'neutral'} size="sm" style={{ marginTop: 4 }}>{tk.s}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card theme={t} p={0} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: 16, borderBottom: `1px solid ${t.line}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar name="Renata Lacerda" size={36}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>#1284 · Pagamento não confirmado</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>Renata Lacerda · renata@traino.com</div>
              </div>
              <Badge theme={t} tone="danger" size="md">URGENTE</Badge>
            </div>
          </div>
          <div style={{ flex: 1, overflow: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r.lg, padding: 12,
            }}>
              <div style={{ fontSize: 11, color: t.ink3 }}><strong style={{ color: t.ink2 }}>Renata</strong> · há 4 min</div>
              <div style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>Oi pessoal! Paguei a renovação ontem pelo Pix mas o app continua mostrando "pendente". Já tentei dar refresh e logout/login. Print anexado.</div>
            </div>
            <div style={{
              background: t.accent + '12', border: `1px solid ${t.accent}40`,
              borderRadius: t.r.lg, padding: 12,
            }}>
              <div style={{ fontSize: 11, color: t.ink3 }}><strong style={{ color: t.accent }}>Bruno · suporte</strong> · há 1 min</div>
              <div style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>Oi Renata! Vou conferir no Stripe agora.</div>
            </div>
            <div style={{ background: t.surface2, border: `1px dashed ${t.line2}`, borderRadius: t.r.lg, padding: 12, fontSize: 12, color: t.ink3 }}>
              📝 Nota interna: webhook invoice.paid não disparou. Já vi 12 casos parecidos hoje. Reproduzir via QA antes de processar manual.
            </div>
          </div>
          <div style={{ padding: 14, borderTop: `1px solid ${t.line}`, display: 'flex', gap: 8 }}>
            <Input theme={t} placeholder="Responder…" style={{ flex: 1 }}/>
            <Button theme={t} variant="primary" size="md" icon={<Icon.Send size={14}/>}>Enviar</Button>
          </div>
        </Card>

        <Card theme={t} p={16} style={{ overflow: 'auto' }}>
          <SectionTitle theme={t}>DADOS DO USUÁRIO</SectionTitle>
          <div style={{ fontFamily: TOKENS.font.mono, fontSize: 11 }}>
            {[
              ['e-mail', 'renata@traino.com'],
              ['ID', 'cf_8K1L'],
              ['User ID', 'auth_a7d2'],
              ['Plano', 'PRO'],
              ['MRR', 'R$ 99,90'],
              ['Status', 'ativo'],
              ['Stripe', 'cus_PqXxxx'],
              ['Cidade', 'São Paulo'],
              ['Versão app', '2.4.1'],
              ['Dispositivo', 'iOS 18'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: `1px solid ${t.line}` }}>
                <span style={{ color: t.ink3 }}>{k}</span>
                <span style={{ color: t.ink2 }}>{v}</span>
              </div>
            ))}
          </div>
          <Divider theme={t} style={{ margin: '14px 0' }}/>
          <SectionTitle theme={t}>AÇÕES</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[['Refresh','Reprocessar Stripe'],['Tool','Reset billing QA'],['ExternalLink','Abrir central']].map(([i, l]) => (
              <Button key={l} theme={t} variant="outline" size="sm" icon={React.createElement(Icon[i], { size: 12 })}>{l}</Button>
            ))}
          </div>
        </Card>
      </div>
    </AdShell>
  );
}

// ─── 11 · Auditoria · Logs ───────────────────────────────────────────────
function AdAuditoria({ theme }) {
  const t = theme;
  const logs = [
    { d: '14/mai 14:48:21', a: 'Bruno Cubo',   act: 'admin.user.impersonate', tgt: 'cf_8K1L · Renata Lacerda', ip: '187.41.x.x', s: 'sucesso' },
    { d: '14/mai 14:32:09', a: 'Bruno Cubo',   act: 'admin.subscription.activate_30', tgt: 'cf_4G8H · Tatiana Ribeiro', ip: '187.41.x.x', s: 'sucesso' },
    { d: '14/mai 11:14:55', a: 'sistema',      act: 'webhook.stripe.invoice.failed', tgt: 'cf_5T6Y · Camila Borges', ip: 'stripe.com', s: 'erro' },
    { d: '14/mai 10:02:14', a: 'Bruno Cubo',   act: 'admin.user.trial.extend',  tgt: 'cf_4G8H · Tatiana Ribeiro', ip: '187.41.x.x', s: 'sucesso' },
    { d: '14/mai 09:48:33', a: 'Paula Suporte', act: 'admin.ticket.reply',       tgt: '#1283', ip: '177.22.x.x', s: 'sucesso' },
    { d: '13/mai 22:11:08', a: 'sistema',      act: 'auth.login.failed_3x',     tgt: 'IP 45.x.x.x · bloqueado', ip: '45.x.x.x', s: 'bloqueado' },
    { d: '13/mai 17:33:41', a: 'Bruno Cubo',   act: 'admin.plan.update',        tgt: 'prod_8K1L · START', ip: '187.41.x.x', s: 'sucesso' },
    { d: '13/mai 15:09:22', a: 'sistema',      act: 'cron.churn.compute',       tgt: 'maio/2026', ip: 'internal', s: 'sucesso' },
  ];
  return (
    <AdShell theme={t} active="auditoria" sub="Eventos críticos" title="Auditoria · Logs">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <Chip theme={t} active>Todos</Chip>
          <Chip theme={t}>Admin</Chip>
          <Chip theme={t}>Sistema</Chip>
          <Chip theme={t}>Erros · 12</Chip>
          <Chip theme={t}>Segurança</Chip>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Search theme={t} placeholder="Filtrar logs" size="sm" style={{ width: 280 }}/>
          <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar</Button>
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden' }}>
        <Table theme={t} dense columns={[
          { key: 'd',  label: 'Quando', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 10, color: t.ink3 }}>{r.d}</span> },
          { key: 'a',  label: 'Ator', render: r => <span style={{ fontWeight: 600, color: r.a === 'sistema' ? t.info : t.ink }}>{r.a}</span> },
          { key: 'act',label: 'Ação', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink2 }}>{r.act}</span> },
          { key: 'tgt',label: 'Alvo', render: r => <span style={{ color: t.ink2 }}>{r.tgt}</span> },
          { key: 'ip', label: 'IP', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{r.ip}</span> },
          { key: 's',  label: 'Resultado', render: r => {
            const m = { sucesso: 'success', erro: 'danger', bloqueado: 'warn' };
            return <Badge theme={t} tone={m[r.s]} size="sm">{r.s}</Badge>;
          }},
          { key: 'x', label: '', align: 'right', render: () => <IconButton theme={t} icon={<Icon.ExternalLink size={12}/>} size={24} variant="ghost"/> },
        ]} rows={logs}/>
      </Card>
    </AdShell>
  );
}

// ─── 12 · QA · Utilitários ───────────────────────────────────────────────
function AdQA({ theme }) {
  const t = theme;
  return (
    <AdShell theme={t} active="qa" sub="Ações de QA · Reset · Geração de dados" title="QA · Utilitários">
      <Card theme={t} p={20} style={{ background: t.warn + '15', border: `1px solid ${t.warn}40` }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Icon.Alert size={24} style={{ color: t.warn }}/>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: t.warn }}>ZONA SENSÍVEL · use com cuidado</div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>Todas as ações nesta tela são logadas em auditoria com seu IP e dispositivo. Não execute em produção sem aprovação.</div>
          </div>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, flex: 1, overflow: 'auto' }}>
        {[
          { sec: 'BILLING', items: [
            ['Refresh', 'Reset billing de QA', 'Limpa estado de assinatura de uma conta'],
            ['Refresh', 'Recriar customer Stripe', 'Cria customer novo para uma conta'],
            ['Refresh', 'Forçar webhook invoice.paid', 'Dispara evento manual'],
          ]},
          { sec: 'CONTAS', items: [
            ['User', 'Criar conta de teste', 'Conta com dados realistas'],
            ['User', 'Resetar conta', 'Apaga alunos, treinos e dados'],
            ['Lock', 'Forçar logout global', 'Invalida todas as sessões'],
          ]},
          { sec: 'DADOS', items: [
            ['Plus', 'Gerar 10 alunos para a conta', '+ treinos + mensagens'],
            ['Plus', 'Gerar 30 dias de histórico', 'Backfill de eventos'],
            ['Plus', 'Popular financeiro mock', '6 meses de dados'],
          ]},
          { sec: 'NOTIFICAÇÕES', items: [
            ['Bell', 'Enviar push de teste', 'Para o dispositivo logado'],
            ['Mail', 'Enviar e-mail de teste', 'Template selecionado'],
            ['Whatsapp', 'Enviar WhatsApp', 'Texto livre via API'],
          ]},
          { sec: 'CRONS', items: [
            ['Refresh', 'Rodar churn.compute',  'Reprocessa o dia atual'],
            ['Refresh', 'Rodar billing.dunning','Etapa 1, 2 ou 3'],
            ['Refresh', 'Limpar cache de leads', 'Apaga cache Redis'],
          ]},
          { sec: 'SEGURANÇA', items: [
            ['Shield', 'Listar tokens MFA ativos', 'Por conta'],
            ['Shield', 'Revogar token', 'Por hash'],
            ['Shield', 'Banir IP', 'Adiciona à lista'],
          ]},
        ].map(g => (
          <Card key={g.sec} theme={t} p={18}>
            <SectionTitle theme={t}>{g.sec}</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {g.items.map(([i, l, d]) => (
                <button key={l} style={{
                  display: 'flex', gap: 10, alignItems: 'start',
                  background: t.surface2, border: `1px solid ${t.line}`,
                  borderRadius: t.r.md, padding: '10px 12px',
                  cursor: 'pointer', textAlign: 'left',
                }}>
                  <span style={{ color: t.accent, flexShrink: 0, marginTop: 2 }}>{React.createElement(Icon[i], { size: 14 })}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: t.ink }}>{l}</div>
                    <div style={{ fontSize: 10, color: t.ink3, marginTop: 2 }}>{d}</div>
                  </div>
                  <Icon.ChevronRight size={12} style={{ color: t.ink3 }}/>
                </button>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </AdShell>
  );
}

Object.assign(window, {
  AdShell, AdDash, AdProfessores, AdProfDetalhe, AdAlunos, AdExercicios,
  AdXP, AdMarketing, AdLeads, AdPlanos, AdSuporte, AdAuditoria, AdQA,
});
