// Traino — App do Professor · Mobile (390x844 inside <Phone>)

// Shared bottom nav for mobile
function ProMobNav({ theme, active = 'home' }) {
  const t = theme;
  const items = [
    { id: 'home', i: 'Home' },
    { id: 'alunos', i: 'Users' },
    { id: 'agenda', i: 'Calendar' },
    { id: 'chat', i: 'Chat' },
    { id: 'mais', i: 'More' },
  ];
  return (
    <div style={{
      flexShrink: 0,
      background: t.surface,
      borderTop: `1px solid ${t.line}`,
      padding: '10px 8px 28px',
      display: 'flex', justifyContent: 'space-around',
    }}>
      {items.map(it => {
        const isActive = it.id === active;
        const I = Icon[it.i];
        return (
          <button key={it.id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: isActive ? t.accent : t.ink3,
            padding: '4px 12px',
          }}>
            <I size={22}/>
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '-0.005em' }}>{
              it.id === 'home' ? 'Início' :
              it.id === 'alunos' ? 'Alunos' :
              it.id === 'agenda' ? 'Agenda' :
              it.id === 'chat' ? 'Chat' : 'Mais'
            }</span>
          </button>
        );
      })}
    </div>
  );
}

function ProMobTopbar({ theme, title, back, right, sub }) {
  const t = theme;
  return (
    <div style={{
      flexShrink: 0,
      padding: '12px 20px 14px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: t.bg,
    }}>
      {back ? <IconButton theme={t} icon={<Icon.ChevronLeft size={18}/>} variant="surface"/> : <Avatar name={DATA.coach.name} size={36}/>}
      <div style={{ textAlign: 'center', flex: 1 }}>
        {sub && <div style={{ fontSize: 10, fontWeight: 600, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>}
        {title && <div style={{ fontFamily: 'var(--display)', fontSize: 18, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{title}</div>}
      </div>
      {right || <IconButton theme={t} icon={<Icon.Bell size={18}/>} variant="surface" badge/>}
    </div>
  );
}

function ProMobHome({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <div style={{ fontSize: 12, color: t.ink3, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>BOM DIA, RENATA</div>
        <h1 style={{ margin: '4px 0 18px', fontFamily: 'var(--display)', fontSize: 36, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Hoje tem<br/><span style={{ color: t.accent }}>8 sessões.</span>
        </h1>

        <Card theme={t} p={16} tone="ink" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>FATURAMENTO · MAIO</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1, letterSpacing: '-0.02em' }}>R$ 18.420</div>
              <div style={{ fontSize: 11, color: t.success, marginTop: 4, fontWeight: 600 }}>↑ 18%</div>
            </div>
            <Spark theme={{...t, accent: '#fff'}} data={DATA.monthBars.slice(-7)} width={120} height={48} color="#fff"/>
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <Stat theme={t} label="Alunos ativos" value="23"/>
          <Stat theme={t} label="Aderência" value="84%"/>
        </div>

        <SectionTitle theme={t}>HOJE · PRÓXIMOS</SectionTitle>
        {[
          { h: '10:00', a: 'Mariana Vasques', s: 'em andamento' },
          { h: '14:00', a: 'Isadora Klein', s: 'agendado' },
          { h: '17:00', a: 'Bruno Tavares', s: 'agendado' },
        ].map(s => (
          <div key={s.h} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: t.surface, border: `1px solid ${t.line}`,
            borderRadius: t.r.lg, padding: '12px 14px', marginBottom: 8,
          }}>
            <div style={{ fontFamily: 'var(--display)', fontSize: 18, color: t.ink, letterSpacing: '-0.01em' }}>{s.h}</div>
            <Avatar name={s.a} size={28}/>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{s.a}</div>
            {s.s === 'em andamento' && <Badge theme={t} tone="accent" size="sm">live</Badge>}
          </div>
        ))}

        <SectionTitle theme={t} style={{ marginTop: 20 }}>AÇÕES RÁPIDAS</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            ['Dumbbell','Novo treino'],
            ['User','Ver aluno'],
            ['Calendar','Agendar'],
            ['Bolt','Conceder XP'],
          ].map(([i, l]) => (
            <button key={l} style={{
              background: t.surface, border: `1px solid ${t.line}`, borderRadius: t.r.lg,
              padding: 14, display: 'flex', flexDirection: 'column', gap: 8,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <span style={{ width: 36, height: 36, borderRadius: t.r.md, background: t.accent + '18', color: t.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{React.createElement(Icon[i], { size: 18 })}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{l}</span>
            </button>
          ))}
        </div>
      </div>
      <ProMobNav theme={t} active="home"/>
    </div>
  );
}

function ProMobAlunos({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} title="Alunos" sub="23 na carteira" right={<IconButton theme={t} icon={<Icon.Plus size={18}/>} variant="accent"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Search theme={t} placeholder="Buscar aluno…" size="md"/>
        <div style={{ display: 'flex', gap: 8, marginTop: 14, overflow: 'auto', paddingBottom: 4 }}>
          {['Todos','Ativos','Em risco','Novos','Pausados'].map((f, i) => <Chip key={f} theme={t} active={i === 0}>{f}{i === 2 && ' · 3'}</Chip>)}
        </div>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {DATA.alunos.slice(0, 8).map(a => (
            <div key={a.id} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r.xl, padding: 14,
            }}>
              <Avatar name={a.name} size={44}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{a.name}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>{a.objetivo} · {a.ultimoTreino}</div>
                <Progress theme={t} value={a.adesao} height={4} color={a.adesao < 50 ? t.danger : t.success} style={{ marginTop: 6 }}/>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 18, color: a.adesao < 50 ? t.danger : t.ink, letterSpacing: '-0.01em' }}>{a.adesao}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ProMobNav theme={t} active="alunos"/>
    </div>
  );
}

function ProMobAluno({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} back title="CARLA MENDES" sub="Aluna · ATIVO"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <div style={{ textAlign: 'center', padding: '12px 0 18px' }}>
          <Avatar name="Carla Mendes" size={88}/>
          <div style={{ marginTop: 12, fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em' }}>CARLA MENDES</div>
          <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>Hipertrofia · R$ 380/mês · há 87 dias</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          {[['92%','aderência'],['23','treinos'],['7','PRs']].map(([v, l]) => (
            <Card key={l} theme={t} p={12} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 26, lineHeight: 1, color: l === 'aderência' ? t.accent : t.ink }}>{v}</div>
              <div style={{ fontSize: 10, color: t.ink3, marginTop: 4, textTransform: 'uppercase', fontWeight: 600 }}>{l}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          <Button theme={t} variant="outline" size="md" icon={<Icon.Chat size={14}/>}>Conversar</Button>
          <Button theme={t} variant="primary" size="md" icon={<Icon.Dumbbell size={14}/>}>Editar treino</Button>
        </div>

        <Tabs theme={t} variant="underline" active="visao" items={['Visão','Treinos','Progresso','Histórico']}/>

        <SectionTitle theme={t} style={{ marginTop: 16 }}>RECORDES</SectionTitle>
        {[
          { e: 'Supino reto', v: '80kg', d: 'há 2 dias', up: '+5kg' },
          { e: 'Agachamento', v: '110kg', d: 'há 4 dias', up: '+5kg' },
        ].map(pr => (
          <div key={pr.e} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: `1px solid ${t.line}` }}>
            <Icon.Trophy size={18} style={{ color: t.accent }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{pr.e}</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{pr.d}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 20, color: t.accent }}>{pr.v}</div>
              <Badge theme={t} tone="success" size="sm">{pr.up}</Badge>
            </div>
          </div>
        ))}
      </div>
      <ProMobNav theme={t} active="alunos"/>
    </div>
  );
}

function ProMobTreino({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} back title="PEITO + TRÍCEPS" sub="Bloco A · semana 3" right={<IconButton theme={t} icon={<Icon.Check size={18}/>} variant="accent"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Card theme={t} p={14} style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 11, color: t.ink3, textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.06em' }}>Carla Mendes</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>5 exercícios · ~52 min</div>
          </div>
          <IconButton theme={t} icon={<Icon.Copy size={14}/>} variant="outline" size={32}/>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {DATA.treinoHoje.exercicios.map((ex, i) => (
            <div key={i} style={{
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r.lg, padding: 12,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon.Drag size={14} style={{ color: t.ink3 }}/>
                <span style={{
                  width: 32, height: 32, borderRadius: t.r.md,
                  background: ex.video ? t.accent + '18' : t.surface3,
                  color: ex.video ? t.accent : t.ink4,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{ex.video ? <Icon.Play size={12}/> : <Icon.X size={12}/>}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: t.ink }}>{ex.nome}</div>
                  <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{ex.series} · {ex.reps} · {ex.carga}</div>
                </div>
                <Icon.MoreV size={14} style={{ color: t.ink3 }}/>
              </div>
            </div>
          ))}
          <Button theme={t} variant="outline" size="md" icon={<Icon.Plus size={14}/>}>Adicionar exercício</Button>
        </div>
      </div>
      <ProMobNav theme={t} active="alunos"/>
    </div>
  );
}

function ProMobAgenda({ theme }) {
  const t = theme;
  const slots = [
    { h: '06:00', a: 'Lucas Hadad', tipo: 'Presencial · Costas + Bíceps', s: 'concluído' },
    { h: '07:00', a: 'Carla Mendes', tipo: 'Online · Peito + Tríceps', s: 'concluído' },
    { h: '10:00', a: 'Mariana Vasques', tipo: 'Online · Funcional', s: 'live' },
    { h: '14:00', a: 'Isadora Klein', tipo: 'Online · Glúteo', s: 'agendado' },
    { h: '17:00', a: 'Bruno Tavares', tipo: 'Presencial · Perna', s: 'agendado' },
    { h: '18:00', a: 'Diego Marçal', tipo: 'Presencial · Peito', s: 'agendado' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} title="AGENDA" sub="Hoje · 14 mai" right={<IconButton theme={t} icon={<Icon.Plus size={18}/>} variant="accent"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        {/* Day strip */}
        <div style={{ display: 'flex', gap: 8, overflow: 'auto', paddingBottom: 6, marginBottom: 14 }}>
          {['seg 12','ter 13','qua 14','qui 15','sex 16','sab 17','dom 18'].map((d, i) => {
            const isActive = i === 2;
            return (
              <button key={d} style={{
                flexShrink: 0, width: 56, padding: '10px 0',
                borderRadius: t.r.xl,
                background: isActive ? t.accent : t.surface,
                color: isActive ? t.accentInk : t.ink,
                border: `1px solid ${isActive ? 'transparent' : t.line}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                cursor: 'pointer',
              }}>
                <span style={{ fontSize: 10, fontWeight: 600, opacity: 0.7, textTransform: 'uppercase' }}>{d.split(' ')[0]}</span>
                <span style={{ fontFamily: 'var(--display)', fontSize: 20, letterSpacing: '-0.01em' }}>{d.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {slots.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: s.s === 'live' ? t.accent + '12' : t.surface,
              border: `1px solid ${s.s === 'live' ? t.accent + '40' : t.line}`,
              borderRadius: t.r.lg, padding: '12px 14px',
            }}>
              <div style={{ width: 54, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--display)', fontSize: 18, lineHeight: 1 }}>{s.h.split(':')[0]}</div>
                <div style={{ fontSize: 9, color: t.ink3, fontFamily: TOKENS.font.mono }}>{s.h.split(':')[1]}</div>
              </div>
              <div style={{ width: 2, height: 36, background: s.tipo.startsWith('Online') ? t.info : t.accent, borderRadius: 99 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{s.a}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>{s.tipo}</div>
              </div>
              {s.s === 'live' && <Badge theme={t} tone="accent" size="sm">live</Badge>}
              {s.s === 'concluído' && <Icon.Check2 size={16} style={{ color: t.success }}/>}
            </div>
          ))}
        </div>
      </div>
      <ProMobNav theme={t} active="agenda"/>
    </div>
  );
}

function ProMobFinanceiro({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} title="FINANCEIRO" sub="Maio · 2026"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Card theme={t} p={20} tone="ink" style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>FATURADO</div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.03em' }}>R$ 18.420</div>
          <div style={{ fontSize: 12, color: t.success, marginTop: 4, fontWeight: 600 }}>↑ 18% vs abril</div>
          <Bars theme={{...t, accent: '#fff', surface3: '#ffffff15'}} data={DATA.monthBars.slice(-6)} labels={DATA.monthLabels.slice(-6)} height={64} color="#fff" style={{ marginTop: 14 }}/>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          <Stat theme={t} label="Recebido" value="R$ 14.880"/>
          <Stat theme={t} label="Pendente" value="R$ 2.840"/>
        </div>

        <SectionTitle theme={t}>RECEBIMENTOS</SectionTitle>
        {DATA.financeiro.pagamentos.slice(0, 5).map((p, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 0', borderBottom: `1px solid ${t.line}`,
          }}>
            <Avatar name={p.aluno} size={36}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{p.aluno}</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{p.data} · {p.metodo}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: TOKENS.font.mono, fontSize: 13, fontWeight: 600 }}>{p.valor}</div>
              <Badge theme={t} tone={p.status === 'pago' ? 'success' : p.status === 'pendente' ? 'warn' : p.status === 'atrasado' ? 'danger' : 'neutral'} size="sm">{p.status}</Badge>
            </div>
          </div>
        ))}
      </div>
      <ProMobNav theme={t} active="mais"/>
    </div>
  );
}

function ProMobChat({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} title="CONVERSAS" sub="6 não lidas"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 0' }}>
        <Search theme={t} placeholder="Buscar conversa" size="md"/>
        <div style={{ display: 'flex', gap: 8, marginTop: 12, marginBottom: 8 }}>
          <Chip theme={t} active>Todos</Chip>
          <Chip theme={t}>Não lidas · 6</Chip>
          <Chip theme={t}>Sinalizadas</Chip>
        </div>
        {DATA.mensagens.map(m => (
          <div key={m.aluno} style={{
            display: 'flex', gap: 12, alignItems: 'center',
            padding: '14px 0', borderBottom: `1px solid ${t.line}`,
          }}>
            <Avatar name={m.aluno} size={44}/>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{m.aluno}</span>
                <span style={{ fontSize: 10, color: t.ink3 }}>{m.time}</span>
              </div>
              <div style={{ fontSize: 12, color: m.unread > 0 ? t.ink2 : t.ink3, fontWeight: m.unread > 0 ? 600 : 400, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: 2 }}>{m.last}</div>
            </div>
            {m.unread > 0 && <span style={{ width: 20, height: 20, borderRadius: 99, background: t.accent, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{m.unread}</span>}
          </div>
        ))}
      </div>
      <ProMobNav theme={t} active="chat"/>
    </div>
  );
}

function ProMobMais({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProMobTopbar theme={t} title="MAIS"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Card theme={t} p={16} style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
          <Avatar name={DATA.coach.name} size={56}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Renata Lacerda</div>
            <div style={{ fontSize: 11, color: t.ink3 }}>CREF 012345-G/SP</div>
            <Badge theme={t} tone="accent" size="sm" style={{ marginTop: 4 }}>Plano PRO</Badge>
          </div>
          <Icon.ChevronRight size={18} style={{ color: t.ink3 }}/>
        </Card>

        {[
          { sec: 'OPERACIONAL', items: [
            { i: 'Dumbbell', l: 'Modelos de treino' },
            { i: 'Doc', l: 'Anamnese · modelos' },
            { i: 'Money', l: 'Financeiro' },
            { i: 'Chart', l: 'Relatórios' },
          ]},
          { sec: 'CONTA', items: [
            { i: 'User', l: 'Perfil profissional' },
            { i: 'Settings', l: 'Configurações' },
            { i: 'Bell', l: 'Notificações' },
            { i: 'Shield', l: 'Privacidade e LGPD' },
          ]},
          { sec: 'SUPORTE', items: [
            { i: 'Help', l: 'Central de ajuda' },
            { i: 'Whatsapp', l: 'Falar no WhatsApp' },
            { i: 'Logout', l: 'Sair' },
          ]},
        ].map(g => (
          <div key={g.sec} style={{ marginTop: 18 }}>
            <SectionTitle theme={t}>{g.sec}</SectionTitle>
            <Card theme={t} p={0}>
              {g.items.map((it, i) => (
                <div key={it.l} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 16px',
                  borderBottom: i < g.items.length - 1 ? `1px solid ${t.line}` : 'none',
                }}>
                  <span style={{ color: t.ink3 }}>{React.createElement(Icon[it.i], { size: 18 })}</span>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{it.l}</span>
                  <Icon.ChevronRight size={14} style={{ color: t.ink3 }}/>
                </div>
              ))}
            </Card>
          </div>
        ))}
      </div>
      <ProMobNav theme={t} active="mais"/>
    </div>
  );
}

Object.assign(window, {
  ProMobHome, ProMobAlunos, ProMobAluno, ProMobTreino,
  ProMobAgenda, ProMobFinanceiro, ProMobChat, ProMobMais,
});
