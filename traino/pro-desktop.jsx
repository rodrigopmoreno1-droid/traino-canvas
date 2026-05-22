// Traino — App do Professor · Desktop (1440x900)
// 12 telas operacionais sob uma shell comum.

const { useState: _pus } = React;

// ─── Shell: sidebar + topbar wrapping content ────────────────────────────
function ProShell({ theme, children, active = 'home', topRight, title, sub, actions }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink, fontFamily: TOKENS.font.body,
      display: 'grid', gridTemplateColumns: '236px 1fr',
    }}>
      {/* Sidebar */}
      <aside style={{
        background: t.surface, borderRight: `1px solid ${t.line}`,
        padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16,
      }}>
        <div style={{ padding: '0 4px' }}><TrainoLogo theme={t} size={20}/></div>

        {/* Coach card */}
        <div style={{
          background: t.surface2, border: `1px solid ${t.line}`, borderRadius: t.r.xl,
          padding: 12, display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Avatar name={DATA.coach.name} size={40}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: t.ink, letterSpacing: '-0.005em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{DATA.coach.name}</div>
            <div style={{ fontSize: 11, color: t.ink3, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Badge theme={t} tone="accent" size="sm">{DATA.coach.plano}</Badge>
              <span>· {DATA.coach.alunos} alunos</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {PRO_NAV.map(n => (
            <NavItem key={n.id} theme={t} icon={React.createElement(Icon[n.icon], { size: 18 })} label={n.label} badge={n.badge} active={n.id === active}/>
          ))}
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavItem theme={t} icon={<Icon.Help size={18}/>} label="Suporte"/>
          <NavItem theme={t} icon={<Icon.Settings size={18}/>} label="Configurações"/>
        </div>
      </aside>

      {/* Main */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar */}
        <header style={{
          height: 64, padding: '0 28px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: `1px solid ${t.line}`,
          background: t.bg, gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>
              <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 24, lineHeight: 1, letterSpacing: '-0.01em' }}>{title}</h1>
            </div>
          </div>
          <div style={{ flex: 1, maxWidth: 380, margin: '0 32px' }}>
            <Search theme={t} placeholder="Buscar aluno, treino, exercício…" size="md"/>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {actions}
            <IconButton theme={t} icon={<Icon.Bell size={18}/>} variant="ghost" badge/>
            <IconButton theme={t} icon={<Icon.Plus size={18}/>} variant="accent"/>
          </div>
        </header>

        {/* Body */}
        <div style={{ flex: 1, overflow: 'hidden', padding: 28, display: 'flex', flexDirection: 'column', gap: 16, minHeight: 0 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── 01 · Home / Painel ─────────────────────────────────────────────────
function ProHome({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="home"
      sub="Quarta-feira · 14 mai" title="Bom dia, Renata."
      actions={<Button theme={t} variant="outline" size="sm" icon={<Icon.Plus size={14}/>}>Novo aluno</Button>}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 14 }}>
        <Stat theme={t} label="Faturamento · maio" value="R$ 18.420" delta="+18% vs abr" icon={<Icon.Money size={18} style={{ color: t.ink3 }}/>}/>
        <Stat theme={t} label="Alunos ativos" value="23" delta="+2"/>
        <Stat theme={t} label="Aderência" value="84%" delta="+4%"/>
        <Stat theme={t} label="Inadimplência" value="3,8%" delta="-1,2%"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, flex: 1, minHeight: 0 }}>
        {/* Left column: Schedule + students-at-risk */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>HOJE · 8 sessões</SectionTitle>
              <a style={{ fontSize: 12, color: t.accent, fontWeight: 600 }}>Ver agenda →</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { h: '06:00', a: 'Lucas Hadad', t: 'Presencial · Costas + Bíceps', s: 'concluído' },
                { h: '07:00', a: 'Carla Mendes', t: 'Online · Peito + Tríceps', s: 'concluído' },
                { h: '10:00', a: 'Mariana Vasques', t: 'Online · Funcional', s: 'em andamento' },
                { h: '14:00', a: 'Isadora Klein', t: 'Online · Glúteo + Posterior', s: 'agendado' },
                { h: '17:00', a: 'Bruno Tavares', t: 'Presencial · Perna', s: 'agendado' },
                { h: '18:00', a: 'Diego Marçal', t: 'Presencial · Peito + Ombro', s: 'agendado' },
              ].map((s, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '64px 1fr auto auto', gap: 14, alignItems: 'center',
                  padding: '10px 12px', borderRadius: t.r.lg,
                  background: s.s === 'em andamento' ? t.accent + '12' : 'transparent',
                  border: s.s === 'em andamento' ? `1px solid ${t.accent}40` : '1px solid transparent',
                }}>
                  <span style={{ fontFamily: 'var(--display)', fontSize: 18, color: t.ink, letterSpacing: '-0.01em' }}>{s.h}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={s.a} size={28}/>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>{s.a}</div>
                      <div style={{ fontSize: 11, color: t.ink3 }}>{s.t}</div>
                    </div>
                  </div>
                  <Badge theme={t} tone={s.s === 'concluído' ? 'success' : s.s === 'em andamento' ? 'accent' : 'neutral'} size="sm">{s.s}</Badge>
                  <IconButton theme={t} icon={<Icon.MoreV size={14}/>} size={28}/>
                </div>
              ))}
            </div>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1, minHeight: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>ALUNOS EM RISCO</SectionTitle>
              <Badge theme={t} tone="danger" size="sm">3</Badge>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {DATA.alunos.filter(a => a.risco).slice(0, 3).map(a => (
                <div key={a.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '10px 12px',
                  background: t.surface2, borderRadius: t.r.lg,
                  border: `1px solid ${t.line}`,
                }}>
                  <Avatar name={a.name} size={36}/>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: t.ink3 }}>{a.objetivo} · sem treino há {a.ultimoTreino}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'var(--display)', fontSize: 18, color: t.danger, letterSpacing: '-0.01em' }}>{a.adesao}%</div>
                    <div style={{ fontSize: 10, color: t.ink3 }}>aderência</div>
                  </div>
                  <Button theme={t} variant="outline" size="sm" icon={<Icon.Chat size={12}/>}>Falar</Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right column: messages + next-steps + financial pulse */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <Card theme={t} p={20} tone="ink">
            <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>RECEBIMENTOS · 7 DIAS</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.03em', marginTop: 8 }}>R$ 5.220</div>
            <div style={{ marginTop: 14 }}>
              <Spark theme={{...t, accent: '#fff'}} data={[8,12,9,14,17,13,18]} width={300} height={50} color="#fff"/>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: 0.7, marginTop: 8 }}>
              <span>seg</span><span>ter</span><span>qua</span><span>qui</span><span>sex</span><span>sab</span><span>dom</span>
            </div>
          </Card>

          <Card theme={t} p={20}>
            <SectionTitle theme={t}>MENSAGENS · 6 não lidas</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DATA.mensagens.slice(0, 4).map(m => (
                <div key={m.aluno} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={m.aluno} size={32}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{m.aluno}</span>
                      <span style={{ fontSize: 10, color: t.ink3 }}>{m.time}</span>
                    </div>
                    <div style={{ fontSize: 12, color: t.ink3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.last}</div>
                  </div>
                  {m.unread > 0 && <span style={{ width: 18, height: 18, borderRadius: 99, background: t.accent, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>{m.unread}</span>}
                </div>
              ))}
            </div>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>PRÓXIMOS PASSOS</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { i: 'Dumbbell', t: 'Prescrever treino', d: '3 alunos sem treino' },
                { i: 'Doc', t: 'Anamnese pendente', d: 'Mariana Vasques · 5 dias' },
                { i: 'Money', t: 'Pagamento atrasado', d: 'João Pedro · R$ 540,00' },
              ].map(p => (
                <button key={p.t} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  background: t.surface2, border: `1px solid ${t.line}`, borderRadius: t.r.lg,
                  padding: '10px 12px', cursor: 'pointer', textAlign: 'left',
                }}>
                  <span style={{ width: 32, height: 32, borderRadius: t.r.md, background: t.accent + '18', color: t.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{React.createElement(Icon[p.i], { size: 16 })}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{p.t}</div>
                    <div style={{ fontSize: 11, color: t.ink3 }}>{p.d}</div>
                  </div>
                  <Icon.ChevronRight size={14} style={{ color: t.ink3 }}/>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

// ─── 02 · Lista de alunos ────────────────────────────────────────────────
function ProAlunos({ theme }) {
  const t = theme;
  const filters = ['Todos', 'Ativos', 'Em risco', 'Novos', 'Pausados'];
  return (
    <ProShell theme={t} active="alunos" sub="23 alunos" title="Sua carteira."
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Upload size={14}/>}>Importar CSV</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Novo aluno</Button>
      </>}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {filters.map((f, i) => (
            <Chip key={f} active={i === 0} theme={t}>{f}{i === 2 && ' · 3'}</Chip>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Search theme={t} placeholder="Buscar nome ou e-mail" size="md" style={{ width: 280 }}/>
          <IconButton theme={t} icon={<Icon.Filter size={16}/>} variant="outline" size={40}/>
          <Tabs theme={t} items={[{id:'cards',label:<Icon.Grid size={14}/>},{id:'tabela',label:<Icon.List size={14}/>}]} active="tabela" size="sm"/>
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Table theme={t} columns={[
          { key: 'aluno', label: 'Aluno', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={r.name} size={32}/>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{r.name}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>{r.email}</div>
              </div>
            </div>
          )},
          { key: 'plano',    label: 'Plano',     render: r => <span style={{ color: t.ink2, fontWeight: 500 }}>{r.plano}</span> },
          { key: 'objetivo', label: 'Objetivo',  render: r => <Badge theme={t} tone="neutral" size="sm">{r.objetivo}</Badge> },
          { key: 'status',   label: 'Status',    render: r => {
            const tones = { ativo: 'success', risco: 'danger', novo: 'info', pausado: 'warn' };
            return <Badge theme={t} tone={tones[r.status]} size="sm">{r.status}</Badge>;
          }},
          { key: 'adesao',   label: 'Aderência', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 120 }}>
              <div style={{ flex: 1 }}><Progress theme={t} value={r.adesao} height={6} color={r.adesao < 50 ? t.danger : r.adesao < 75 ? t.warn : t.success}/></div>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3, minWidth: 30 }}>{r.adesao}%</span>
            </div>
          )},
          { key: 'ultimo',   label: 'Últ. treino', render: r => <span style={{ fontSize: 12, color: r.risco ? t.danger : t.ink2 }}>{r.ultimoTreino}</span> },
          { key: 'pr',       label: 'PRs', align: 'center', render: () => <span style={{ display: 'inline-flex', gap: 2 }}><Icon.Trophy size={14} style={{ color: t.accent }}/><span style={{ fontFamily: TOKENS.font.mono, fontSize: 12 }}>{(Math.random()*5+1)|0}</span></span> },
          { key: 'acoes',    label: '', align: 'right', render: () => (
            <span style={{ display: 'inline-flex', gap: 4, justifyContent: 'flex-end' }}>
              <IconButton theme={t} icon={<Icon.Chat size={14}/>} size={28} variant="ghost"/>
              <IconButton theme={t} icon={<Icon.ExternalLink size={14}/>} size={28} variant="ghost"/>
            </span>
          )},
        ]} rows={DATA.alunos}/>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: t.ink3, fontSize: 12 }}>
        <span>Mostrando 12 de 23 alunos</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <IconButton theme={t} icon={<Icon.ChevronLeft size={14}/>} variant="outline" size={32}/>
          <IconButton theme={t} icon={<Icon.ChevronRight size={14}/>} variant="outline" size={32}/>
        </div>
      </div>
    </ProShell>
  );
}

// ─── 03 · Perfil do aluno · Visão geral ──────────────────────────────────
function ProAlunoPerfil({ theme, activeTab = 'visao' }) {
  const t = theme;
  const a = DATA.alunos[0];
  return (
    <ProShell theme={t} active="alunos" sub="Aluno · ATIVO" title="Carla Mendes"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Chat size={14}/>}>Conversar</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Calendar size={14}/>}>Agendar</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Dumbbell size={14}/>}>Editar treino</Button>
      </>}>
      {/* Profile header */}
      <Card theme={t} p={24}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <Avatar name="Carla Mendes" size={88}/>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1, letterSpacing: '-0.02em' }}>CARLA MENDES</h2>
              <Badge theme={t} tone="success" size="md">ativo</Badge>
            </div>
            <div style={{ marginTop: 8, display: 'flex', gap: 20, color: t.ink3, fontSize: 13 }}>
              <span>📍 São Paulo</span>
              <span>📞 (11) 9 7777-6666</span>
              <span>✉ carla.mendes@gmail.com</span>
              <span>Desde mar/25</span>
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
              <Badge theme={t} tone="accent">Hipertrofia</Badge>
              <Badge theme={t} tone="neutral">Online · Mensal</Badge>
              <Badge theme={t} tone="neutral">R$ 380,00 / mês</Badge>
              <Badge theme={t} tone="neutral">3x semana</Badge>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: 16, alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36, color: t.accent, lineHeight: 1 }}>92%</div>
              <div style={{ fontSize: 10, color: t.ink3, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>aderência</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1 }}>23</div>
              <div style={{ fontSize: 10, color: t.ink3, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>treinos</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1 }}>7</div>
              <div style={{ fontSize: 10, color: t.ink3, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>PRs</div>
            </div>
          </div>
        </div>
      </Card>

      <Tabs theme={t} variant="underline" active={activeTab} items={[
        { id: 'visao', label: 'Visão geral' },
        { id: 'treinos', label: 'Treinos' },
        { id: 'progresso', label: 'Progresso' },
        { id: 'anamnese', label: 'Anamnese' },
        { id: 'financeiro', label: 'Financeiro' },
        { id: 'historico', label: 'Histórico' },
      ]}/>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <SectionTitle theme={t}>RECORDES RECENTES</SectionTitle>
              <a style={{ fontSize: 12, color: t.accent, fontWeight: 600 }}>Ver todos →</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { e: 'Supino reto', v: '80kg', d: 'há 2 dias', up: '+5kg' },
                { e: 'Agachamento', v: '110kg', d: 'há 4 dias', up: '+5kg' },
                { e: 'Stiff', v: '85kg', d: 'há 6 dias', up: '+10kg' },
                { e: 'Puxada', v: '65kg', d: 'há 8 dias', up: '+5kg' },
              ].map(pr => (
                <div key={pr.e} style={{ background: t.surface2, border: `1px solid ${t.line}`, borderRadius: t.r.lg, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Icon.Trophy size={14} style={{ color: t.accent }}/>
                    <Badge theme={t} tone="success" size="sm">{pr.up}</Badge>
                  </div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 28, marginTop: 8, lineHeight: 1, letterSpacing: '-0.01em' }}>{pr.v}</div>
                  <div style={{ fontSize: 12, color: t.ink2, marginTop: 2, fontWeight: 600 }}>{pr.e}</div>
                  <div style={{ fontSize: 10, color: t.ink3, marginTop: 4 }}>{pr.d}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>FREQUÊNCIA · ÚLTIMAS 12 SEMANAS</SectionTitle>
              <Tabs theme={t} items={['12s','6m','1a']} active="12s" size="sm"/>
            </div>
            <Bars theme={t} data={[3,4,3,5,4,5,4,4,5,3,4,5]} labels={['s1','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','s12']} height={120}/>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>NOTAS PRIVADAS · só você vê</SectionTitle>
            <div style={{ background: t.surface2, border: `1px dashed ${t.line2}`, borderRadius: t.r.lg, padding: 14, fontSize: 13.5, color: t.ink2, lineHeight: 1.55 }}>
              "Animadíssima depois do PR de supino. Aumentar volume em ombros nas próximas 3 semanas — ela vem reclamando que está 'estagnada' no superior. Próxima medição: 28/mai. Aniversário: 12/jul."
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: t.ink3 }}>
                <span>Editado há 2 dias</span>
                <Icon.Edit size={12}/>
              </div>
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>TREINO ATIVO</SectionTitle>
            <div style={{ fontFamily: 'var(--display)', fontSize: 24, letterSpacing: '-0.01em', textTransform: 'uppercase', lineHeight: 1 }}>BLOCO A · S3</div>
            <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>3 treinos por semana · há 18 dias</div>
            <Progress theme={t} value={62} style={{ marginTop: 14 }} label="Progresso do bloco · 62%"/>
            <Button theme={t} variant="outline" size="sm" block style={{ marginTop: 14 }} iconRight={<Icon.ArrowRight size={14}/>}>Ver treinos</Button>
          </Card>

          <Card theme={t} p={20}>
            <SectionTitle theme={t}>INFO RÁPIDA</SectionTitle>
            {[
              ['Idade', '28 anos'],
              ['Altura', '1.65 m'],
              ['Peso atual', '62 kg'],
              ['Peso inicial', '68 kg'],
              ['Próx. medição', '28/mai · 14 dias'],
              ['Anamnese', 'preenchida · há 47d'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${t.line}`, fontSize: 13 }}>
                <span style={{ color: t.ink3 }}>{k}</span>
                <span style={{ fontWeight: 600, color: t.ink }}>{v}</span>
              </div>
            ))}
          </Card>

          <Card theme={t} p={20}>
            <SectionTitle theme={t}>HISTÓRICO · 5 ÚLTIMOS</SectionTitle>
            {[
              { d: 'Hoje', t: 'Peito + Tríceps', s: '✓' },
              { d: 'Ontem', t: 'Costas + Bíceps', s: '✓' },
              { d: '3d', t: 'Perna + Glúteo', s: '✓' },
              { d: '5d', t: 'Peito + Tríceps', s: '✓' },
              { d: '7d', t: 'Costas + Bíceps', s: '·' },
            ].map((h, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 4 ? `1px solid ${t.line}` : 'none', fontSize: 13 }}>
                <span style={{ color: t.ink3, fontFamily: TOKENS.font.mono, fontSize: 11 }}>{h.d}</span>
                <span style={{ flex: 1, marginLeft: 14, fontWeight: 600 }}>{h.t}</span>
                <span style={{ color: h.s === '✓' ? t.success : t.ink3 }}>{h.s}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

// ─── 04 · Perfil · Treinos tab ───────────────────────────────────────────
function ProAlunoTreinos({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="alunos" sub="Aluno · ATIVO · TREINOS" title="Carla Mendes"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Novo bloco</Button>}>
      <Tabs theme={t} variant="underline" active="treinos" items={[
        { id: 'visao', label: 'Visão geral' },
        { id: 'treinos', label: 'Treinos' },
        { id: 'progresso', label: 'Progresso' },
        { id: 'anamnese', label: 'Anamnese' },
        { id: 'financeiro', label: 'Financeiro' },
        { id: 'historico', label: 'Histórico' },
      ]}/>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={20}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Badge theme={t} tone="accent" size="md">ATIVO · SEMANA 3 DE 6</Badge>
              <div style={{ fontFamily: 'var(--display)', fontSize: 32, lineHeight: 1, marginTop: 8, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>BLOCO A · HIPERTROFIA</div>
              <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>3x/semana · ABC · iniciado 22/abr</div>
            </div>
            <IconButton theme={t} icon={<Icon.MoreV size={16}/>} variant="outline"/>
          </div>

          <Progress theme={t} value={62} style={{ marginTop: 20 }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.ink3, marginTop: 4, fontFamily: TOKENS.font.mono }}>
            <span>S1</span><span>S2</span><span>S3</span><span>S4</span><span>S5</span><span>S6</span>
          </div>

          <SectionTitle theme={t} style={{ marginTop: 24, marginBottom: 10 }}>OS 3 TREINOS DO BLOCO</SectionTitle>
          {[
            { l: 'A', t: 'Peito + Tríceps', e: '5 exercícios', d: '52 min', n: 4 },
            { l: 'B', t: 'Costas + Bíceps', e: '6 exercícios', d: '58 min', n: 4 },
            { l: 'C', t: 'Perna + Glúteo', e: '7 exercícios', d: '64 min', n: 3 },
          ].map(tr => (
            <div key={tr.l} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              background: t.surface2, border: `1px solid ${t.line}`,
              borderRadius: t.r.lg, padding: '12px 14px', marginBottom: 8,
            }}>
              <span style={{ width: 44, height: 44, borderRadius: t.r.md, background: t.accent, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--display)', fontSize: 22 }}>{tr.l}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{tr.t}</div>
                <div style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{tr.e} · {tr.d} · concluído {tr.n}x</div>
              </div>
              <Button theme={t} variant="outline" size="sm">Editar</Button>
            </div>
          ))}
        </Card>

        <Card theme={t} p={20}>
          <SectionTitle theme={t}>BLOCOS ANTERIORES</SectionTitle>
          {[
            { n: 'Bloco · Reab. ombro', p: '6 semanas', d: 'jan–mar/25', a: 78 },
            { n: 'Adaptação inicial',   p: '4 semanas', d: 'mar/25',     a: 84 },
            { n: 'Bloco força',         p: '6 semanas', d: 'mar–abr/25', a: 89 },
          ].map(b => (
            <div key={b.n} style={{ padding: '14px 0', borderBottom: `1px solid ${t.line}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>{b.n}</div>
                  <div style={{ fontSize: 11, color: t.ink3, marginTop: 2 }}>{b.p} · {b.d}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 22, color: b.a >= 85 ? t.success : t.ink }}>{b.a}%</div>
                  <div style={{ fontSize: 9, color: t.ink3, fontFamily: TOKENS.font.mono }}>aderência</div>
                </div>
              </div>
            </div>
          ))}

          <SectionTitle theme={t} style={{ marginTop: 24 }}>OBSERVAÇÕES DO ÚLT. BLOCO</SectionTitle>
          <div style={{ background: t.surface2, borderRadius: t.r.lg, padding: 14, fontSize: 13, color: t.ink2, lineHeight: 1.55 }}>
            Conseguiu progredir carga em 4 dos 6 exercícios principais. Posterior de coxa precisa de mais atenção — só 2/6 progressões. Próximo bloco: foco em isquiotibiais e cintura escapular.
          </div>
        </Card>
      </div>
    </ProShell>
  );
}

// ─── 05 · Criador de treino ──────────────────────────────────────────────
function ProTreinoBuilder({ theme }) {
  const t = theme;
  const grupos = ['Todos', 'Peito', 'Perna', 'Costas', 'Ombro', 'Bíceps', 'Tríceps', 'Abdômen', 'Cardio'];
  return (
    <ProShell theme={t} active="treinos" sub="Criador · Bloco A · Treino A" title="Peito + Tríceps"
      actions={<>
        <Button theme={t} variant="outline" size="sm">Pré-visualizar</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Check size={14}/>}>Salvar e enviar</Button>
      </>}>
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 360px', gap: 14, flex: 1, minHeight: 0 }}>
        {/* Library */}
        <Card theme={t} p={16} style={{ display: 'flex', flexDirection: 'column', gap: 12, minHeight: 0, overflow: 'hidden' }}>
          <SectionTitle theme={t} style={{ marginBottom: 0 }}>BIBLIOTECA · 850 EX.</SectionTitle>
          <Search theme={t} placeholder="Buscar exercício" size="sm"/>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {grupos.map((g, i) => <Chip key={g} theme={t} active={i === 1}>{g}</Chip>)}
          </div>
          <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 6, minHeight: 0 }}>
            {DATA.exercicios.filter(e => e.grupo === 'Peito' || e.grupo === 'Tríceps').map(ex => (
              <div key={ex.id} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px', borderRadius: t.r.md,
                background: t.surface2, border: `1px solid ${t.line}`,
                cursor: 'grab',
              }}>
                <Icon.Drag size={14} style={{ color: t.ink3 }}/>
                <span style={{
                  width: 28, height: 28, borderRadius: t.r.sm,
                  background: ex.video ? t.accent + '18' : t.surface3,
                  color: ex.video ? t.accent : t.ink4,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{ex.video ? <Icon.Play size={12}/> : <Icon.X size={12}/>}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ex.nome}</div>
                  <div style={{ fontSize: 10, color: t.ink3 }}>{ex.grupo}</div>
                </div>
                <Icon.Plus size={14} style={{ color: t.ink3 }}/>
              </div>
            ))}
          </div>
        </Card>

        {/* Current workout */}
        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Input theme={t} value="Peito + Tríceps" size="md" style={{ width: 280 }}/>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: t.ink3 }}>
              <span>{DATA.treinoHoje.exercicios.length} exercícios · ~52 min</span>
              <IconButton theme={t} icon={<Icon.Copy size={14}/>} variant="outline" size={32}/>
            </div>
          </div>

          <div style={{ flex: 1, overflow: 'auto', marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
            {DATA.treinoHoje.exercicios.map((ex, i) => {
              const selected = i === 0;
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'stretch', gap: 12,
                  background: selected ? t.accent + '0c' : t.surface2,
                  border: `1px solid ${selected ? t.accent + '40' : t.line}`,
                  borderRadius: t.r.lg, padding: 12,
                }}>
                  <Icon.Drag size={16} style={{ color: t.ink3, alignSelf: 'center' }}/>
                  <span style={{
                    width: 36, height: 36, borderRadius: t.r.md,
                    background: ex.video ? t.accent + '18' : t.surface3,
                    color: ex.video ? t.accent : t.ink4,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>{ex.video ? <Icon.Play size={14}/> : <Icon.X size={14}/>}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>{ex.nome}</span>
                      <IconButton theme={t} icon={<Icon.MoreV size={14}/>} size={24} variant="ghost"/>
                    </div>
                    <div style={{ marginTop: 6, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, fontFamily: TOKENS.font.mono, fontSize: 12 }}>
                      {[['SÉRIES', ex.series.split(' ')[0]], ['REPS', ex.reps], ['CARGA', ex.carga], ['DESC', ex.desc]].map(([k, v]) => (
                        <div key={k} style={{
                          background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.sm,
                          padding: '4px 8px',
                        }}>
                          <div style={{ fontSize: 9, color: t.ink3, fontWeight: 600 }}>{k}</div>
                          <div style={{ fontSize: 13, color: t.ink, fontWeight: 600 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    {ex.nota && <div style={{ marginTop: 8, fontSize: 11, color: t.ink3, fontStyle: 'italic' }}>📝 {ex.nota}</div>}
                  </div>
                </div>
              );
            })}
            <Button theme={t} variant="outline" size="md" icon={<Icon.Plus size={14}/>} block>Adicionar exercício</Button>
          </div>
        </Card>

        {/* Right: editor for selected exercise */}
        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <SectionTitle theme={t} style={{ marginBottom: 0 }}>EDITANDO · SUPINO RETO</SectionTitle>

          <div style={{ aspectRatio: '16/10', background: t.chipBg, borderRadius: t.r.lg, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff90' }}>
              <Icon.Play size={36}/>
            </div>
            <Badge theme={t} tone="solid" style={{ position: 'absolute', top: 8, right: 8 }}>VÍDEO</Badge>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Input theme={t} label="Séries" value="4" size="sm"/>
            <Input theme={t} label="Reps" value="8 - 10" size="sm"/>
            <Input theme={t} label="Carga sugerida" value="70 kg" size="sm"/>
            <Input theme={t} label="Descanso" value="90 s" size="sm"/>
          </div>
          <Textarea theme={t} label="Nota para o aluno" rows={3} value="Cadência 2-0-1, parar 1 dedo do peito. Aquecimento progressivo."/>

          <Divider theme={t}/>

          <SectionTitle theme={t} style={{ marginBottom: 0 }}>OPÇÕES</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              ['Drop-set após última série', false],
              ['Pré-fadiga', false],
              ['Bi-set com…', false],
            ].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: t.ink2 }}>{l}</span>
                <Switch checked={v} theme={t}/>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </ProShell>
  );
}

// ─── 06 · Agenda semanal ─────────────────────────────────────────────────
function ProAgenda({ theme }) {
  const t = theme;
  const dias = ['seg 12', 'ter 13', 'qua 14', 'qui 15', 'sex 16', 'sab 17', 'dom 18'];
  const horas = ['06:00','07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00'];
  const slots = DATA.agenda;
  return (
    <ProShell theme={t} active="agenda" sub="Semana · 12 a 18 mai" title="Agenda"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.ChevronLeft size={14}/>}>Anterior</Button>
        <Button theme={t} variant="outline" size="sm">Hoje</Button>
        <Button theme={t} variant="outline" size="sm" iconRight={<Icon.ChevronRight size={14}/>}>Próxima</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Agendar</Button>
      </>}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Tabs theme={t} items={[{id:'sem',label:'Semana'},{id:'dia',label:'Dia'},{id:'mes',label:'Mês'}]} active="sem"/>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12, color: t.ink3 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, background: t.accent }}/> Presencial</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, background: t.info }}/> Online</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, background: t.warn }}/> Pendente</span>
        </div>
      </div>

      <Card theme={t} p={0} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Header row */}
        <div style={{
          display: 'grid', gridTemplateColumns: '70px repeat(7, 1fr)',
          borderBottom: `1px solid ${t.line}`,
        }}>
          <div></div>
          {dias.map((d, i) => (
            <div key={d} style={{
              padding: '14px 12px', fontSize: 13, fontWeight: 700, color: t.ink,
              borderLeft: `1px solid ${t.line}`,
              background: i === 2 ? t.accent + '0c' : 'transparent',
            }}>
              <div style={{ fontSize: 10, color: t.ink3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{d.split(' ')[0]}</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 22, letterSpacing: '-0.01em', color: i === 2 ? t.accent : t.ink }}>{d.split(' ')[1]}</div>
            </div>
          ))}
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {horas.map(h => (
            <div key={h} style={{
              display: 'grid', gridTemplateColumns: '70px repeat(7, 1fr)',
              borderBottom: `1px solid ${t.line}`,
              minHeight: 56,
            }}>
              <div style={{ padding: '4px 10px', fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{h}</div>
              {['seg','ter','qua','qui','sex','sab','dom'].map((d, i) => {
                const slot = slots.find(s => s.dia === d && s.hora === h);
                return (
                  <div key={d + h} style={{
                    borderLeft: `1px solid ${t.line}`,
                    padding: 4,
                    background: i === 2 ? t.accent + '06' : 'transparent',
                  }}>
                    {slot && (
                      <div style={{
                        background: slot.status === 'pendente' ? t.warn + '15' : slot.tipo === 'Online' ? t.info + '15' : t.accent + '15',
                        borderLeft: `3px solid ${slot.status === 'pendente' ? t.warn : slot.tipo === 'Online' ? t.info : t.accent}`,
                        borderRadius: t.r.sm, padding: '6px 8px',
                        height: '100%', cursor: 'grab',
                      }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: t.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{slot.aluno}</div>
                        <div style={{ fontSize: 9, color: t.ink3, marginTop: 2 }}>{slot.tipo}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>
    </ProShell>
  );
}

// ─── 07 · Financeiro ─────────────────────────────────────────────────────
function ProFinanceiro({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="financeiro" sub="Maio · 2026" title="Financeiro"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>Exportar PDF</Button>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Plus size={14}/>}>Despesa</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Plus size={14}/>}>Registrar recebimento</Button>
      </>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Stat theme={t} label="Faturado" value="R$ 18.420" delta="+18%" tone="invert"/>
        <Stat theme={t} label="Recebido" value="R$ 14.880" delta="80%"/>
        <Stat theme={t} label="Pendente" value="R$ 2.840"/>
        <Stat theme={t} label="Atrasado" value="R$ 700" delta="-R$ 200"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <SectionTitle theme={t} style={{ marginBottom: 0 }}>EVOLUÇÃO · 12 MESES</SectionTitle>
            <Tabs theme={t} items={['6m','12m','24m']} active="12m" size="sm"/>
          </div>
          <Bars theme={t} data={DATA.monthBars} labels={DATA.monthLabels} height={160}/>

          <SectionTitle theme={t} style={{ marginTop: 24 }}>RECEBIMENTOS · MAIO</SectionTitle>
          <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
            <Table theme={t} dense columns={[
              { key: 'aluno', label: 'Aluno', render: r => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar name={r.aluno} size={24}/>
                  <span style={{ fontSize: 12, fontWeight: 600, color: t.ink }}>{r.aluno}</span>
                </div>
              )},
              { key: 'valor', label: 'Valor', render: r => <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 600 }}>{r.valor}</span> },
              { key: 'data', label: 'Vencimento', render: r => <span style={{ color: t.ink2 }}>{r.data}</span> },
              { key: 'metodo', label: 'Método' },
              { key: 'status', label: 'Status', render: r => {
                const m = { pago: 'success', pendente: 'warn', atrasado: 'danger', pausado: 'neutral' };
                return <Badge theme={t} tone={m[r.status]} size="sm">{r.status}</Badge>;
              }},
            ]} rows={DATA.financeiro.pagamentos}/>
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>PROJEÇÃO · JUNHO</SectionTitle>
            <div style={{ fontFamily: 'var(--display)', fontSize: 48, lineHeight: 0.9, letterSpacing: '-0.03em' }}>R$ 19.200</div>
            <div style={{ fontSize: 12, color: t.success, marginTop: 4, fontWeight: 600 }}>↑ 4,2% vs maio</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: t.ink3, marginTop: 14 }}>
              <span>Mensal recorrente</span>
              <span style={{ color: t.ink, fontWeight: 600 }}>R$ 16.400</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: t.ink3, marginTop: 6 }}>
              <span>Pacotes presenciais</span>
              <span style={{ color: t.ink, fontWeight: 600 }}>R$ 2.800</span>
            </div>
          </Card>

          <Card theme={t} p={20} tone="surface2">
            <SectionTitle theme={t}>ALERTAS</SectionTitle>
            {[
              { i: 'Alert', c: 'danger', t: '1 atraso há 5 dias', d: 'João Pedro Ramos · R$ 540' },
              { i: 'Clock', c: 'warn', t: '2 vencimentos amanhã', d: 'Aline Bonfim, Mariana Vasques' },
              { i: 'Stripe', c: 'info', t: 'Stripe atualizou cartão', d: 'Lucas Hadad · *4242' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'start', padding: '10px 0', borderBottom: i < 2 ? `1px solid ${t.line}` : 'none' }}>
                <span style={{ width: 28, height: 28, borderRadius: 99, background: t[a.c] + '18', color: t[a.c], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{React.createElement(Icon[a.i], { size: 14 })}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{a.t}</div>
                  <div style={{ fontSize: 11, color: t.ink3 }}>{a.d}</div>
                </div>
              </div>
            ))}
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>DESPESAS · MAIO</SectionTitle>
            {[
              ['App / SaaS', 'R$ 480,00'],
              ['Marketing', 'R$ 920,00'],
              ['Equipamento', 'R$ 320,00'],
              ['Contador', 'R$ 240,00'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: `1px solid ${t.line}`, fontSize: 13 }}>
                <span style={{ color: t.ink3 }}>{k}</span>
                <span style={{ fontFamily: TOKENS.font.mono, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', fontSize: 13, fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ fontFamily: TOKENS.font.mono }}>R$ 1.960,00</span>
            </div>
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

// ─── 08 · Chat ───────────────────────────────────────────────────────────
function ProChat({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="chat" sub="6 mensagens não lidas" title="Conversas">
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 320px', gap: 14, flex: 1, minHeight: 0 }}>
        {/* List */}
        <Card theme={t} p={0} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
          <div style={{ padding: 14, borderBottom: `1px solid ${t.line}` }}>
            <Search theme={t} placeholder="Buscar aluno" size="sm"/>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <Chip theme={t} active>Todos</Chip>
              <Chip theme={t}>Não lidas</Chip>
              <Chip theme={t}>Sinalizadas</Chip>
            </div>
          </div>
          <div style={{ flex: 1, overflow: 'auto', minHeight: 0 }}>
            {DATA.mensagens.map((m, i) => {
              const isActive = i === 0;
              return (
                <div key={m.aluno} style={{
                  display: 'flex', gap: 12, alignItems: 'center',
                  padding: '12px 14px',
                  background: isActive ? t.surface2 : 'transparent',
                  borderLeft: `3px solid ${isActive ? t.accent : 'transparent'}`,
                  borderBottom: `1px solid ${t.line}`,
                  cursor: 'pointer',
                }}>
                  <Avatar name={m.aluno} size={40}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{m.aluno}</span>
                      <span style={{ fontSize: 10, color: t.ink3 }}>{m.time}</span>
                    </div>
                    <div style={{ fontSize: 12, color: m.unread > 0 ? t.ink : t.ink3, fontWeight: m.unread > 0 ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 2 }}>{m.last}</div>
                  </div>
                  {m.unread > 0 && <span style={{ width: 18, height: 18, borderRadius: 99, background: t.accent, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{m.unread}</span>}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Thread */}
        <Card theme={t} p={0} style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
          <div style={{
            padding: 14, borderBottom: `1px solid ${t.line}`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <Avatar name="Carla Mendes" size={40}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Carla Mendes</div>
              <div style={{ fontSize: 11, color: t.success }}>● online · respondeu há 5 min</div>
            </div>
            <IconButton theme={t} icon={<Icon.Phone size={16}/>} variant="outline" size={32}/>
            <IconButton theme={t} icon={<Icon.User size={16}/>} variant="outline" size={32}/>
            <IconButton theme={t} icon={<Icon.MoreV size={16}/>} variant="ghost" size={32}/>
          </div>

          <div style={{ flex: 1, overflow: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 12, background: t.surface2, minHeight: 0 }}>
            <div style={{ textAlign: 'center', fontSize: 11, color: t.ink3, padding: '8px 0' }}>Hoje</div>
            {[
              { me: false, t: 'Oi Renata! Tive uma dúvida sobre a cadência do supino' },
              { me: true,  t: 'Bom dia, Carla! Pode mandar' },
              { me: false, t: 'Você falou pra fazer 2-0-1, mas eu estava fazendo 1-0-1. Mudo agora mesmo?' },
              { me: true,  t: 'Pode trocar! 2-0-1 vai dar mais controle na excêntrica. Vai sentir mais o peito recrutar.' },
              { me: false, t: 'Bora amanhã 7h? Estou no embalo!' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  background: m.me ? t.accent : t.surface,
                  color: m.me ? t.accentInk : t.ink,
                  borderRadius: t.r.xl,
                  borderTopRightRadius: m.me ? 4 : t.r.xl,
                  borderTopLeftRadius: m.me ? t.r.xl : 4,
                  padding: '10px 14px',
                  maxWidth: '70%',
                  border: m.me ? 'none' : `1px solid ${t.line}`,
                  fontSize: 14, lineHeight: 1.4,
                }}>{m.t}</div>
              </div>
            ))}

            {/* Attached training preview */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div style={{
                background: t.chipBg, color: t.chipInk,
                borderRadius: t.r.xl, padding: 14, maxWidth: '70%',
                border: `2px solid ${t.accent}`,
              }}>
                <div style={{ fontSize: 10, opacity: 0.7, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>TREINO ENVIADO</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 22, marginTop: 4, letterSpacing: '-0.01em' }}>BLOCO A · S4</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>3 treinos · semana 14 a 20 mai</div>
                <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
                  <span style={{ padding: '4px 8px', background: '#ffffff15', borderRadius: 99, fontSize: 10 }}>+50 XP ao concluir</span>
                </div>
              </div>
            </div>
          </div>

          {/* Input */}
          <div style={{ padding: 14, borderTop: `1px solid ${t.line}`, display: 'flex', gap: 8, alignItems: 'center' }}>
            <IconButton theme={t} icon={<Icon.Paperclip size={16}/>} variant="ghost"/>
            <IconButton theme={t} icon={<Icon.Dumbbell size={16}/>} variant="outline"/>
            <Input theme={t} placeholder="Mensagem para Carla…" style={{ flex: 1 }}/>
            <IconButton theme={t} icon={<Icon.Bolt size={16}/>} variant="ghost"/>
            <IconButton theme={t} icon={<Icon.Send size={16}/>} variant="accent"/>
          </div>
        </Card>

        {/* Right info */}
        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0, overflow: 'auto' }}>
          <div style={{ textAlign: 'center' }}>
            <Avatar name="Carla Mendes" size={72}/>
            <div style={{ fontWeight: 700, marginTop: 10, fontSize: 16 }}>Carla Mendes</div>
            <div style={{ fontSize: 12, color: t.ink3 }}>Hipertrofia · 23 treinos · 92% aderência</div>
            <Button theme={t} variant="outline" size="sm" block style={{ marginTop: 14 }} iconRight={<Icon.ArrowRight size={14}/>}>Abrir perfil</Button>
          </div>
          <Divider theme={t}/>
          <SectionTitle theme={t}>AÇÕES RÁPIDAS</SectionTitle>
          {[
            { i: 'Dumbbell', l: 'Enviar treino' },
            { i: 'Bolt', l: 'Conceder XP' },
            { i: 'Calendar', l: 'Agendar sessão' },
            { i: 'Trend', l: 'Ver progresso' },
            { i: 'Doc', l: 'Enviar anamnese' },
          ].map(a => (
            <button key={a.l} style={{
              display: 'flex', gap: 10, alignItems: 'center',
              background: t.surface2, border: `1px solid ${t.line}`,
              borderRadius: t.r.lg, padding: '10px 12px',
              cursor: 'pointer', textAlign: 'left',
            }}>
              <span style={{ color: t.accent }}>{React.createElement(Icon[a.i], { size: 16 })}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: t.ink, flex: 1 }}>{a.l}</span>
              <Icon.ChevronRight size={12} style={{ color: t.ink3 }}/>
            </button>
          ))}
        </Card>
      </div>
    </ProShell>
  );
}

// ─── 09 · Anamnese ───────────────────────────────────────────────────────
function ProAnamnese({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="alunos" sub="Carla Mendes · Anamnese" title="Anamnese · Editar"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Download size={14}/>}>PDF</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Check size={14}/>}>Salvar</Button>
      </>}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={16}>
          <SectionTitle theme={t}>SEÇÕES</SectionTitle>
          {[
            ['Dados pessoais', true, true],
            ['Histórico de saúde', true, true],
            ['Atividade física', true, true],
            ['Alimentação', false, true],
            ['Hábitos', false, true],
            ['Objetivo e expectativa', false, false],
            ['Termos e assinatura', false, false],
          ].map(([s, active, done], i) => (
            <div key={s} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', borderRadius: t.r.md,
              background: active ? t.surface2 : 'transparent',
              fontWeight: active ? 700 : 500,
              fontSize: 13, color: active ? t.ink : t.ink2,
              cursor: 'pointer', marginBottom: 4,
            }}>
              <span style={{
                width: 22, height: 22, borderRadius: 99,
                background: done ? t.success : t.surface3,
                color: done ? '#fff' : t.ink3,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700,
              }}>{done ? '✓' : i + 1}</span>
              {s}
            </div>
          ))}
          <Divider theme={t} style={{ margin: '14px 0' }}/>
          <div style={{ fontSize: 11, color: t.ink3 }}>Última edição</div>
          <div style={{ fontSize: 12, color: t.ink, fontWeight: 600 }}>há 47 dias</div>
          <div style={{ fontSize: 11, color: t.ink3, marginTop: 6 }}>5 de 7 seções</div>
          <Progress theme={t} value={71} style={{ marginTop: 6 }}/>
        </Card>

        <Card theme={t} p={28} style={{ overflow: 'auto' }}>
          <div style={{ fontFamily: 'var(--display)', fontSize: 32, letterSpacing: '-0.02em', textTransform: 'uppercase', lineHeight: 1 }}>HISTÓRICO DE SAÚDE</div>
          <div style={{ fontSize: 13, color: t.ink3, marginTop: 6, marginBottom: 24 }}>Informações para garantir segurança e prescrição adequada.</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Input theme={t} label="Pressão arterial" value="115/75 mmHg" size="md"/>
            <Input theme={t} label="Frequência cardíaca de repouso" value="62 bpm" size="md"/>
            <Input theme={t} label="Histórico de lesões" value="Tendinite leve em ombro D (2023)" size="md"/>
            <Input theme={t} label="Cirurgias" value="Nenhuma" size="md"/>
          </div>

          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: t.ink2, marginBottom: 8 }}>Condições médicas (selecione todas que se aplicam)</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Hipertensão','Diabetes','Asma','Dor lombar crônica','Tendinopatia','Hérnia de disco','Nenhuma das anteriores'].map((c, i) => (
                <Checkbox key={c} theme={t} checked={i === 6} label={c}/>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            <Textarea theme={t} label="Medicamentos em uso (nome, dose, frequência)" value="Anticoncepcional oral · uso contínuo" rows={3}/>
          </div>

          <div style={{ marginTop: 16 }}>
            <Textarea theme={t} label="Observações livres" rows={4} value="Aluna refere desconforto leve no ombro D ao fazer remada alta, sem dor em outros movimentos. Recomendação: evitar elevação acima de 90° por enquanto, reavaliar em 30 dias." />
          </div>

          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between' }}>
            <Button theme={t} variant="outline" size="md" icon={<Icon.ChevronLeft size={14}/>}>Anterior</Button>
            <Button theme={t} variant="primary" size="md" iconRight={<Icon.ChevronRight size={14}/>}>Próxima · Atividade física</Button>
          </div>
        </Card>
      </div>
    </ProShell>
  );
}

// ─── 10 · Relatórios e evolução ──────────────────────────────────────────
function ProRelatorios({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="relatorios" sub="Carla Mendes · Evolução" title="Relatórios"
      actions={<>
        <Button theme={t} variant="outline" size="sm" icon={<Icon.Plus size={14}/>}>Nova medição</Button>
        <Button theme={t} variant="primary" size="sm" icon={<Icon.Camera size={14}/>}>Adicionar fotos</Button>
      </>}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Stat theme={t} label="Peso · agora" value="62kg" delta="-6kg em 90d"/>
        <Stat theme={t} label="% Gordura" value="22,4%" delta="-3,1%"/>
        <Stat theme={t} label="Massa magra" value="44,8kg" delta="+1,4kg"/>
        <Stat theme={t} label="Recordes" value="7" delta="+3"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, flex: 1, minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
              <SectionTitle theme={t} style={{ marginBottom: 0 }}>PESO · 12 SEMANAS</SectionTitle>
              <Tabs theme={t} items={['Peso','% Gord.','Cintura','Quadril']} active="Peso" size="sm"/>
            </div>
            <Spark theme={t} data={[68,67.6,67,66.5,66,65.4,64.8,64.2,63.6,63,62.5,62]} width={800} height={160}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: t.ink3, marginTop: 8, fontFamily: TOKENS.font.mono }}>
              <span>22/fev</span><span>29/fev</span><span>7/mar</span><span>14/mar</span><span>21/mar</span><span>28/mar</span><span>4/abr</span><span>11/abr</span><span>18/abr</span><span>25/abr</span><span>2/mai</span><span>9/mai</span>
            </div>
          </Card>

          <Card theme={t} p={20} style={{ flex: 1 }}>
            <SectionTitle theme={t}>FOTOS DE EVOLUÇÃO · COMPARATIVO</SectionTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                { label: 'INÍCIO · 22 FEV', peso: '68kg' },
                { label: 'AGORA · 14 MAI', peso: '62kg' },
              ].map((p, i) => (
                <div key={i}>
                  <div style={{
                    aspectRatio: '3/4', background: `repeating-linear-gradient(135deg, ${t.surface3} 0 12px, ${t.surface2} 12px 24px)`,
                    borderRadius: t.r.lg, position: 'relative',
                  }}>
                    <span style={{ position: 'absolute', bottom: 8, left: 8, fontFamily: TOKENS.font.mono, fontSize: 9, color: t.ink3 }}>↳ foto de evolução</span>
                  </div>
                  <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: t.ink, letterSpacing: '0.06em' }}>{p.label}</div>
                    <Badge theme={t} tone="neutral" size="sm">{p.peso}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 0 }}>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>MEDIDAS · ÚLTIMA</SectionTitle>
            <div style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono, marginBottom: 14 }}>9 mai · em casa</div>
            {[
              ['Peso',     '62.0kg', '-1.0kg'],
              ['% Gordura','22.4%',  '-0.6%'],
              ['Cintura',  '72cm',   '-1cm'],
              ['Quadril',  '94cm',   '0cm'],
              ['Coxa',     '54cm',   '+0.5cm'],
              ['Braço',    '28cm',   '+0.3cm'],
            ].map(([k, v, d]) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '1fr 60px 60px', gap: 10, padding: '8px 0', borderBottom: `1px solid ${t.line}`, fontSize: 13 }}>
                <span style={{ color: t.ink3 }}>{k}</span>
                <span style={{ fontWeight: 600, textAlign: 'right' }}>{v}</span>
                <span style={{ color: d.startsWith('-') && (k.includes('Gord') || k.includes('Peso') || k.includes('Cintura')) ? t.success : d.startsWith('+') ? t.success : t.ink3, fontFamily: TOKENS.font.mono, fontSize: 11, textAlign: 'right' }}>{d}</span>
              </div>
            ))}
          </Card>

          <Card theme={t} p={20}>
            <SectionTitle theme={t}>RECORDES · 4 ÚLTIMOS</SectionTitle>
            {[
              { e: 'Supino reto', v: '80kg', d: 'há 2d' },
              { e: 'Agachamento', v: '110kg', d: '4d' },
              { e: 'Stiff', v: '85kg', d: '6d' },
              { e: 'Puxada', v: '65kg', d: '8d' },
            ].map(pr => (
              <div key={pr.e} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${t.line}` }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Icon.Trophy size={16} style={{ color: t.accent }}/>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{pr.e}</div>
                    <div style={{ fontSize: 10, color: t.ink3 }}>{pr.d}</div>
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 22, color: t.accent, letterSpacing: '-0.01em' }}>{pr.v}</div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </ProShell>
  );
}

// ─── 11 · Documentos do aluno ────────────────────────────────────────────
function ProDocs({ theme }) {
  const t = theme;
  return (
    <ProShell theme={t} active="docs" sub="Carla Mendes · Documentos" title="Documentos"
      actions={<Button theme={t} variant="primary" size="sm" icon={<Icon.Upload size={14}/>}>Novo documento</Button>}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 14, flex: 1, minHeight: 0 }}>
        <Card theme={t} p={20}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Tabs theme={t} items={['Todos','Contratos','Atestados','Exames','Fotos','Outros']} active="Todos"/>
            <Search theme={t} placeholder="Buscar documento" size="sm" style={{ width: 240 }}/>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {[
              { n: 'Contrato 2025', t: 'PDF', d: '22/fev', s: '128 KB', c: 'danger' },
              { n: 'Anamnese assinada', t: 'PDF', d: '22/fev', s: '92 KB', c: 'danger' },
              { n: 'Atestado médico', t: 'PDF', d: '15/mar', s: '54 KB', c: 'danger' },
              { n: 'Exame de sangue', t: 'PDF', d: '5/abr', s: '380 KB', c: 'danger' },
              { n: 'Foto perfil 22/02', t: 'JPG', d: '22/fev', s: '1.2 MB', c: 'info' },
              { n: 'Foto costas 22/02', t: 'JPG', d: '22/fev', s: '1.4 MB', c: 'info' },
              { n: 'Foto perfil 9/05', t: 'JPG', d: '9/mai', s: '1.1 MB', c: 'info' },
              { n: 'Foto costas 9/05', t: 'JPG', d: '9/mai', s: '1.3 MB', c: 'info' },
            ].map(d => (
              <div key={d.n} style={{ background: t.surface2, border: `1px solid ${t.line}`, borderRadius: t.r.lg, padding: 14 }}>
                <div style={{
                  aspectRatio: '4/3', borderRadius: t.r.md,
                  background: d.t === 'JPG' ? `repeating-linear-gradient(135deg, ${t.surface3} 0 8px, ${t.surface} 8px 16px)` : t.surface,
                  border: `1px solid ${t.line}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative', marginBottom: 10,
                }}>
                  {d.t === 'PDF' && <Icon.Doc size={28} style={{ color: t.danger }}/>}
                  {d.t === 'JPG' && <Icon.Image size={28} style={{ color: t.info, opacity: 0.5 }}/>}
                  <Badge theme={t} tone={d.c} size="sm" style={{ position: 'absolute', top: 6, left: 6 }}>{d.t}</Badge>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: t.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.n}</div>
                <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono, marginTop: 2 }}>{d.d} · {d.s}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card theme={t} p={20} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <SectionTitle theme={t}>SELECIONADO</SectionTitle>
          <div style={{
            aspectRatio: '3/4', background: `repeating-linear-gradient(135deg, ${t.surface3} 0 12px, ${t.surface2} 12px 24px)`,
            borderRadius: t.r.lg, position: 'relative',
          }}>
            <span style={{ position: 'absolute', bottom: 8, left: 8, fontFamily: TOKENS.font.mono, fontSize: 9, color: t.ink3 }}>↳ preview do arquivo</span>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Contrato 2025</div>
            <div style={{ fontSize: 12, color: t.ink3 }}>PDF · 128 KB · enviado 22/fev/25</div>
          </div>
          <Divider theme={t}/>
          <Button theme={t} variant="outline" size="md" block icon={<Icon.Download size={14}/>}>Baixar</Button>
          <Button theme={t} variant="outline" size="md" block icon={<Icon.Send size={14}/>}>Enviar para Carla</Button>
          <Button theme={t} variant="outline" size="md" block icon={<Icon.Trash size={14}/>}>Excluir</Button>
        </Card>
      </div>
    </ProShell>
  );
}

Object.assign(window, {
  ProShell, ProHome, ProAlunos, ProAlunoPerfil, ProAlunoTreinos,
  ProTreinoBuilder, ProAgenda, ProFinanceiro, ProChat,
  ProAnamnese, ProRelatorios, ProDocs,
});
