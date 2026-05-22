// Traino — App do Aluno · Mobile (390x844 inside <Phone>)
// Dark, motivational, gamified.

function AlNav({ theme, active = 'home' }) {
  const t = theme;
  const items = [
    { id: 'home', i: 'Home', l: 'Hoje' },
    { id: 'treinos', i: 'Dumbbell', l: 'Treinos' },
    { id: 'progresso', i: 'Trend', l: 'Progresso' },
    { id: 'chat', i: 'Chat', l: 'Chat' },
    { id: 'perfil', i: 'User', l: 'Perfil' },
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
            <span style={{ fontSize: 10, fontWeight: 700 }}>{it.l}</span>
          </button>
        );
      })}
    </div>
  );
}

function AlTopbar({ theme, title, back, right, sub, transparent }) {
  const t = theme;
  return (
    <div style={{
      flexShrink: 0,
      padding: '12px 20px 14px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      background: transparent ? 'transparent' : t.bg,
    }}>
      {back ? <IconButton theme={t} icon={<Icon.ChevronLeft size={18}/>} variant="surface"/> : <Avatar name="Carla Mendes" size={36}/>}
      <div style={{ textAlign: 'center', flex: 1 }}>
        {sub && <div style={{ fontSize: 10, fontWeight: 600, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{sub}</div>}
        {title && <div style={{ fontFamily: 'var(--display)', fontSize: 18, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{title}</div>}
      </div>
      {right || <IconButton theme={t} icon={<Icon.Bell size={18}/>} variant="surface" badge/>}
    </div>
  );
}

// ─── 01 · Home ───────────────────────────────────────────────────────────
function AlHome({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <div style={{ fontSize: 11, color: t.ink3, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>BOM DIA, CARLA</div>
        <h1 style={{ margin: '4px 0 18px', fontFamily: 'var(--display)', fontSize: 38, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Bora pro<br/>treino. <span style={{ color: t.accent }}>🔥</span>
        </h1>

        {/* Streak strip */}
        <Card theme={t} p={14} style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 99, background: t.accent + '20', color: t.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.Fire size={22}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: t.ink3, fontWeight: 600 }}>STREAK</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 20, lineHeight: 1, marginTop: 2 }}>7 DIAS SEGUIDOS</div>
          </div>
          <div style={{ display: 'flex', gap: 3 }}>
            {['s','t','q','q','s','s','d'].map((d, i) => (
              <div key={i} style={{
                width: 20, textAlign: 'center', fontSize: 10, fontFamily: TOKENS.font.mono,
                color: i < 5 ? t.accent : t.ink3,
              }}>
                <div style={{ width: 18, height: 18, borderRadius: 99, background: i < 5 ? t.accent : t.surface2, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: i < 5 ? '#fff' : t.ink3 }}>
                  {i < 5 ? '✓' : ''}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Today's workout big card */}
        <div style={{
          background: t.accent, color: '#fff',
          borderRadius: t.r['2xl'], padding: 20, marginBottom: 14,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <Badge theme={{...t, surface2: '#ffffff20', ink2: '#fff', line: 'transparent'}} tone="neutral" size="sm">TREINO DO DIA</Badge>
              <div style={{ fontFamily: 'var(--display)', fontSize: 44, lineHeight: 0.9, letterSpacing: '-0.02em', marginTop: 12, textTransform: 'uppercase' }}>Peito +<br/>Tríceps</div>
              <div style={{ fontSize: 12, marginTop: 10, opacity: 0.9 }}>5 exercícios · 52 min · Bloco A · S3</div>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 36, opacity: 0.6, letterSpacing: '-0.02em' }}>A</div>
          </div>
          <Button theme={{...t, accent: '#fff', accentInk: t.accent}} variant="primary" size="lg" block iconRight={<Icon.Play size={14}/>} style={{ marginTop: 18 }}>Começar treino</Button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 14 }}>
          {[['1.240','XP'],['7','PRs'],['92%','aderência']].map(([v, l]) => (
            <Card key={l} theme={t} p={12} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 24, lineHeight: 1 }}>{v}</div>
              <div style={{ fontSize: 10, color: t.ink3, marginTop: 4, fontWeight: 600, textTransform: 'uppercase' }}>{l}</div>
            </Card>
          ))}
        </div>

        <SectionTitle theme={t}>RECORDES RECENTES</SectionTitle>
        {[
          { e: 'Supino reto', v: '80kg', up: '+5kg', d: 'há 2 dias' },
          { e: 'Agachamento', v: '110kg', up: '+5kg', d: 'há 4 dias' },
        ].map(pr => (
          <Card key={pr.e} theme={t} p={14} style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
            <Icon.Trophy size={20} style={{ color: t.accent }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{pr.e}</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{pr.d}</div>
            </div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 22, color: t.accent }}>{pr.v}</div>
          </Card>
        ))}
      </div>
      <AlNav theme={t} active="home"/>
    </div>
  );
}

// ─── 02 · Treino do dia ──────────────────────────────────────────────────
function AlTreinoDoDia({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} back title="HOJE · BLOCO A" sub="14 mai · quarta" right={<IconButton theme={t} icon={<Icon.Sparkle size={18}/>} variant="surface"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <div style={{ fontFamily: 'var(--display)', fontSize: 44, lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Peito +<br/><span style={{ color: t.accent }}>Tríceps</span>
        </div>
        <div style={{ fontSize: 13, color: t.ink3, marginTop: 6, marginBottom: 18 }}>5 exercícios · ~52 min · ganha 50 XP</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {DATA.treinoHoje.exercicios.map((ex, i) => (
            <Card key={i} theme={t} p={14}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{
                  width: 36, height: 36, borderRadius: t.r.md,
                  background: ex.video ? t.accent + '20' : t.surface3,
                  color: ex.video ? t.accent : t.ink3,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{ex.video ? <Icon.Play size={14}/> : <Icon.Dumbbell size={14}/>}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{i + 1}. {ex.nome}</div>
                  <div style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono, marginTop: 2 }}>{ex.series} · {ex.reps} · {ex.carga} · descanso {ex.desc}</div>
                </div>
              </div>
              {ex.nota && <div style={{ fontSize: 11, color: t.ink3, fontStyle: 'italic', marginTop: 8, paddingLeft: 48 }}>📝 {ex.nota}</div>}
            </Card>
          ))}
        </div>
      </div>
      <div style={{ flexShrink: 0, padding: '0 20px 20px' }}>
        <Button theme={t} variant="primary" size="xl" block iconRight={<Icon.ArrowRight size={18}/>}>Começar agora</Button>
      </div>
    </div>
  );
}

// ─── 03 · Lista de treinos ────────────────────────────────────────────────
function AlListaTreinos({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} title="MEUS TREINOS" sub="Bloco A · semana 3"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Tabs theme={t} variant="underline" active="ativos" items={[
          { id: 'ativos', label: 'Em andamento' },
          { id: 'historico', label: 'Histórico' },
        ]}/>

        <Card theme={t} p={16} style={{ marginTop: 16, marginBottom: 14, background: t.surface }}>
          <Badge theme={t} tone="accent" size="sm">ATIVO · SEMANA 3 DE 6</Badge>
          <div style={{ fontFamily: 'var(--display)', fontSize: 26, marginTop: 8, lineHeight: 1, letterSpacing: '-0.02em' }}>BLOCO A · HIPERTROFIA</div>
          <div style={{ fontSize: 12, color: t.ink3, marginTop: 6 }}>Renata Lacerda · 3x semana</div>
          <Progress theme={t} value={62} style={{ marginTop: 12 }}/>
        </Card>

        {[
          { l: 'A', t: 'Peito + Tríceps', e: '5 ex', d: '52 min', n: 4, today: true },
          { l: 'B', t: 'Costas + Bíceps', e: '6 ex', d: '58 min', n: 4 },
          { l: 'C', t: 'Perna + Glúteo', e: '7 ex', d: '64 min', n: 3 },
        ].map(tr => (
          <Card key={tr.l} theme={t} p={14} style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12, border: `1px solid ${tr.today ? t.accent + '40' : t.line}` }}>
            <span style={{
              width: 48, height: 48, borderRadius: t.r.lg,
              background: tr.today ? t.accent : t.surface2,
              color: tr.today ? '#fff' : t.ink,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--display)', fontSize: 24,
            }}>{tr.l}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{tr.t}</div>
              <div style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{tr.e} · {tr.d} · {tr.n}x feitos</div>
              {tr.today && <Badge theme={t} tone="accent" size="sm" style={{ marginTop: 4 }}>HOJE</Badge>}
            </div>
            <Icon.ChevronRight size={18} style={{ color: t.ink3 }}/>
          </Card>
        ))}
      </div>
      <AlNav theme={t} active="treinos"/>
    </div>
  );
}

// ─── 04 · Player ─────────────────────────────────────────────────────────
function AlPlayer({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: t.bg }}>
      <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <IconButton theme={t} icon={<Icon.X size={18}/>} variant="surface"/>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 10, color: t.ink3, fontWeight: 600, letterSpacing: '0.08em' }}>EXERCÍCIO 1 DE 5</div>
          <Progress theme={t} value={20} height={4} style={{ width: 120, marginTop: 4 }}/>
        </div>
        <IconButton theme={t} icon={<Icon.MoreV size={18}/>} variant="surface"/>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '0 16px' }}>
        {/* Video placeholder */}
        <div style={{
          aspectRatio: '4/5', background: t.chipBg, borderRadius: t.r['2xl'],
          position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            width: 72, height: 72, borderRadius: 99,
            background: '#ffffff20', backdropFilter: 'blur(8px)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}><Icon.Play size={28}/></span>
          <Badge theme={t} tone="solid" style={{ position: 'absolute', top: 12, left: 12 }}>DEMO · 0:24</Badge>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontFamily: 'var(--display)', fontSize: 32, lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>SUPINO RETO</div>
          <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>Peito · 4 séries · 8-10 reps · 90s descanso</div>
        </div>

        {/* Sets table */}
        <div style={{ marginTop: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 1fr 40px', gap: 8, fontSize: 10, color: t.ink3, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.08em', padding: '0 4px 6px' }}>
            <span>SÉRIE</span><span>CARGA</span><span>REPS</span><span></span>
          </div>
          {[
            { s: '1', c: '70kg', r: '10', ok: true },
            { s: '2', c: '70kg', r: '10', ok: true },
            { s: '3', c: '70kg', r: '9', active: true },
            { s: '4', c: '70kg', r: '—', ok: false },
          ].map(set => (
            <div key={set.s} style={{
              display: 'grid', gridTemplateColumns: '40px 1fr 1fr 40px', gap: 8, alignItems: 'center',
              padding: '10px 8px', borderRadius: t.r.md, marginBottom: 6,
              background: set.active ? t.accent + '12' : t.surface,
              border: `1px solid ${set.active ? t.accent + '40' : t.line}`,
            }}>
              <span style={{ fontFamily: 'var(--display)', fontSize: 18, color: set.active ? t.accent : t.ink }}>{set.s}</span>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 14, fontWeight: 600 }}>{set.c}</span>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 14, fontWeight: 600 }}>{set.r}</span>
              <span>{set.ok && <Icon.Check2 size={18} style={{ color: t.success }}/>}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Rest timer */}
      <div style={{ flexShrink: 0, padding: '0 20px 20px' }}>
        <div style={{ background: t.surface, borderRadius: t.r['2xl'], padding: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, border: `1px solid ${t.line}` }}>
          <div>
            <div style={{ fontSize: 11, color: t.ink3, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>DESCANSO</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, marginTop: 4 }}>00:47</div>
          </div>
          <Ring theme={t} value={75} size={64} stroke={6}>
            <div style={{ fontSize: 12, fontWeight: 700 }}>75%</div>
          </Ring>
        </div>
        <Button theme={t} variant="primary" size="xl" block iconRight={<Icon.ArrowRight size={18}/>}>Próxima série</Button>
      </div>
    </div>
  );
}

// ─── 05 · Progresso ──────────────────────────────────────────────────────
function AlProgresso({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} title="PROGRESSO"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Tabs theme={t} variant="underline" active="medidas" items={['Medidas','Recordes','Fotos','Histórico']}/>

        <Card theme={t} p={20} style={{ marginTop: 16, marginBottom: 14 }}>
          <SectionTitle theme={t}>PESO · 12 SEMANAS</SectionTitle>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
            <span style={{ fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.03em' }}>62</span>
            <span style={{ fontSize: 16, color: t.ink3 }}>kg</span>
            <Badge theme={t} tone="success" size="md" style={{ marginLeft: 'auto' }}>-6kg</Badge>
          </div>
          <Spark theme={t} data={[68,67.6,67,66.5,66,65.4,64.8,64.2,63.6,63,62.5,62]} width={300} height={80}/>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[
            ['22.4%', '% Gordura', '-3.1%'],
            ['72cm',  'Cintura',    '-4cm'],
            ['94cm',  'Quadril',    '-2cm'],
            ['28cm',  'Braço',      '+0.3cm'],
          ].map(([v, l, d]) => (
            <Card key={l} theme={t} p={14}>
              <div style={{ fontSize: 10, color: t.ink3, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{l}</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, marginTop: 4, letterSpacing: '-0.02em' }}>{v}</div>
              <div style={{ fontSize: 11, color: d.startsWith('-') ? t.success : t.ink3, marginTop: 4, fontWeight: 600 }}>{d}</div>
            </Card>
          ))}
        </div>

        <Button theme={t} variant="outline" size="md" block icon={<Icon.Plus size={14}/>}>Registrar nova medição</Button>
      </div>
      <AlNav theme={t} active="progresso"/>
    </div>
  );
}

// ─── 06 · Fotos ──────────────────────────────────────────────────────────
function AlFotos({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} title="FOTOS DE EVOLUÇÃO" right={<IconButton theme={t} icon={<Icon.Camera size={18}/>} variant="accent"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Tabs theme={t} variant="underline" active="comp" items={['Comparar','Galeria']}/>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
          {[
            { l: 'INÍCIO · 22 FEV', p: '68kg' },
            { l: 'AGORA · 14 MAI', p: '62kg' },
          ].map((it, i) => (
            <div key={i}>
              <div style={{
                aspectRatio: '3/4',
                background: `repeating-linear-gradient(135deg, ${t.surface3} 0 12px, ${t.surface2} 12px 24px)`,
                borderRadius: t.r.lg, position: 'relative',
              }}>
                <span style={{ position: 'absolute', bottom: 8, left: 8, fontFamily: TOKENS.font.mono, fontSize: 9, color: t.ink3 }}>↳ foto frontal</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.06em' }}>{it.l}</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 22, marginTop: 2 }}>{it.p}</div>
            </div>
          ))}
        </div>

        <Card theme={t} p={16} style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <SectionTitle theme={t} style={{ marginBottom: 4 }}>EVOLUÇÃO</SectionTitle>
              <div style={{ fontFamily: 'var(--display)', fontSize: 30, lineHeight: 1, color: t.success }}>-6kg</div>
              <div style={{ fontSize: 12, color: t.ink3, marginTop: 2 }}>em 82 dias</div>
            </div>
            <Icon.Trend size={32} style={{ color: t.success }}/>
          </div>
        </Card>

        <SectionTitle theme={t} style={{ marginTop: 18 }}>GALERIA · 8 FOTOS</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {Array.from({length: 6}).map((_, i) => (
            <div key={i} style={{
              aspectRatio: '3/4',
              background: `repeating-linear-gradient(135deg, ${t.surface3} 0 10px, ${t.surface2} 10px 20px)`,
              borderRadius: t.r.md,
            }}/>
          ))}
        </div>
      </div>
      <AlNav theme={t} active="progresso"/>
    </div>
  );
}

// ─── 07 · XP / Conquistas ────────────────────────────────────────────────
function AlXP({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} back title="CONQUISTAS"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Card theme={t} p={20} tone="ink" style={{ marginBottom: 14, textAlign: 'center' }}>
          <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>NÍVEL 8 · ATLETA</div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 72, lineHeight: 0.9, letterSpacing: '-0.03em', marginTop: 8 }}>1.240</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>XP totais</div>
          <Progress theme={{...t, accent: '#fff', surface3: '#ffffff20'}} value={62} style={{ marginTop: 16 }} color="#fff"/>
          <div style={{ fontSize: 11, opacity: 0.7, marginTop: 6 }}>620 / 1.000 XP até <strong>Nível 9 · Beast</strong></div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
          {[['Fire','7','dias seguidos'],['Trophy','7','recordes pessoais']].map(([i, v, l]) => (
            <Card key={l} theme={t} p={14} style={{ textAlign: 'center' }}>
              <span style={{ display: 'inline-flex', color: t.accent }}>{React.createElement(Icon[i], { size: 24 })}</span>
              <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, marginTop: 6 }}>{v}</div>
              <div style={{ fontSize: 10, color: t.ink3, marginTop: 4, fontWeight: 600, textTransform: 'uppercase' }}>{l}</div>
            </Card>
          ))}
        </div>

        <SectionTitle theme={t}>MEDALHAS · 4 DE 24</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 10 }}>
          {[
            { i: 'Fire',  c: '#F97316', n: 'Streak 7', unlocked: true },
            { i: 'Trophy',c: '#F59E0B', n: '5 PRs',    unlocked: true },
            { i: 'Bolt',  c: '#0EA5E9', n: '50 XP',    unlocked: true },
            { i: 'Heart', c: '#EC4899', n: '50 dias',  unlocked: true },
            { i: 'Star',  c: '#888',    n: 'Streak 30', unlocked: false },
            { i: 'Target',c: '#888',    n: '20 PRs',   unlocked: false },
            { i: 'Shield',c: '#888',    n: '100 dias', unlocked: false },
            { i: 'Globe', c: '#888',    n: 'Nível 10', unlocked: false },
          ].map((m, i) => (
            <div key={i} style={{
              aspectRatio: '1', borderRadius: t.r.xl,
              background: m.unlocked ? m.c + '20' : t.surface2,
              border: `1px solid ${m.unlocked ? m.c + '60' : t.line}`,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 4,
              opacity: m.unlocked ? 1 : 0.4,
            }}>
              <span style={{ color: m.unlocked ? m.c : t.ink4 }}>{React.createElement(Icon[m.i], { size: 24 })}</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: t.ink2, textAlign: 'center' }}>{m.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 08 · Chat com professor ─────────────────────────────────────────────
function AlChat({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{
        padding: '12px 16px 14px', display: 'flex', alignItems: 'center', gap: 12,
        background: t.bg, borderBottom: `1px solid ${t.line}`,
      }}>
        <IconButton theme={t} icon={<Icon.ChevronLeft size={18}/>} variant="surface"/>
        <Avatar name="Renata Lacerda" size={36}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Renata Lacerda</div>
          <div style={{ fontSize: 10, color: t.success }}>● online</div>
        </div>
        <IconButton theme={t} icon={<Icon.Phone size={16}/>} variant="surface" size={32}/>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ textAlign: 'center', fontSize: 11, color: t.ink3 }}>HOJE</div>
        {[
          { me: false, t: 'Bom dia Carla! Tudo certo pro treino hoje?' },
          { me: true,  t: 'Sim! Tô animada. Aquele 80kg ficou bem mais leve da última vez ✊' },
          { me: false, t: 'Vamos pra 82,5kg hoje. Devagar com a cadência.' },
        ].map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
            <div style={{
              background: m.me ? t.accent : t.surface, color: m.me ? t.accentInk : t.ink,
              borderRadius: t.r.xl,
              borderTopRightRadius: m.me ? 4 : t.r.xl,
              borderTopLeftRadius: m.me ? t.r.xl : 4,
              padding: '10px 14px', maxWidth: '78%',
              border: m.me ? 'none' : `1px solid ${t.line}`,
              fontSize: 14,
            }}>{m.t}</div>
          </div>
        ))}

        {/* Workout shared */}
        <div style={{
          background: t.chipBg, color: t.chipInk, borderRadius: t.r['2xl'], padding: 16,
          border: `2px solid ${t.accent}`,
        }}>
          <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>SEU TREINO DE HOJE</div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 24, marginTop: 4, letterSpacing: '-0.02em' }}>PEITO + TRÍCEPS</div>
          <div style={{ fontSize: 11, opacity: 0.6, marginTop: 4 }}>5 exercícios · 52 min</div>
          <Button theme={{...t, accent: '#fff', accentInk: t.chipBg}} variant="primary" size="md" block iconRight={<Icon.Play size={14}/>} style={{ marginTop: 12 }}>Abrir</Button>
        </div>

        {[
          { me: true, t: 'Bora 🔥' },
        ].map((m, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start' }}>
            <div style={{
              background: m.me ? t.accent : t.surface, color: m.me ? t.accentInk : t.ink,
              borderRadius: t.r.xl, padding: '10px 14px', maxWidth: '78%',
              fontSize: 14,
            }}>{m.t}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: 14, borderTop: `1px solid ${t.line}`, display: 'flex', gap: 8, alignItems: 'center' }}>
        <IconButton theme={t} icon={<Icon.Plus size={16}/>} variant="ghost"/>
        <Input theme={t} placeholder="Mensagem…" style={{ flex: 1 }}/>
        <IconButton theme={t} icon={<Icon.Mic size={16}/>} variant="accent"/>
      </div>
    </div>
  );
}

// ─── 09 · Agenda ─────────────────────────────────────────────────────────
function AlAgenda({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} title="MINHA AGENDA"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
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
                <span style={{ fontSize: 10, fontWeight: 600, opacity: 0.7 }}>{d.split(' ')[0]}</span>
                <span style={{ fontFamily: 'var(--display)', fontSize: 20 }}>{d.split(' ')[1]}</span>
              </button>
            );
          })}
        </div>

        <SectionTitle theme={t}>HOJE</SectionTitle>
        {[
          { h: '07:00', t: 'Sessão online com Renata', d: '60 min · Peito + Tríceps', s: 'concluído' },
          { h: '14:30', t: 'Treino sozinho', d: 'Cardio leve · esteira', s: 'agendado' },
        ].map((it, i) => (
          <Card key={i} theme={t} p={14} style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ textAlign: 'center', width: 54 }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 18 }}>{it.h.split(':')[0]}</div>
              <div style={{ fontSize: 9, color: t.ink3, fontFamily: TOKENS.font.mono }}>{it.h.split(':')[1]}</div>
            </div>
            <div style={{ width: 2, height: 36, background: t.accent, borderRadius: 99 }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{it.t}</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{it.d}</div>
            </div>
            {it.s === 'concluído' && <Icon.Check2 size={16} style={{ color: t.success }}/>}
          </Card>
        ))}

        <SectionTitle theme={t} style={{ marginTop: 18 }}>PRÓXIMAS</SectionTitle>
        {[
          { d: '15 mai · qui', h: '06:00', t: 'Sessão presencial', l: 'Bio Ritmo Vila Mariana' },
          { d: '17 mai · sab', h: '09:00', t: 'Avaliação física', l: 'Online · Renata' },
        ].map((it, i) => (
          <Card key={i} theme={t} p={14} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{it.d}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
              <div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 22, lineHeight: 1 }}>{it.h}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 4 }}>{it.t}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>{it.l}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <AlNav theme={t}/>
    </div>
  );
}

// ─── 10 · Pagamento ──────────────────────────────────────────────────────
function AlPagamento({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} back title="PAGAMENTO"/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <Card theme={t} p={20} tone="ink" style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>MENSALIDADE · MAIO</div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.03em', marginTop: 8 }}>R$ 380,00</div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>Vence em <strong>3 dias</strong> · 17/mai</div>
        </Card>

        <SectionTitle theme={t}>COMO QUER PAGAR?</SectionTitle>
        {[
          { i: 'Bolt', t: 'Pix', d: 'Aprovação imediata', best: true },
          { i: 'Stripe', t: 'Cartão de crédito', d: 'Visa, Master, Elo' },
          { i: 'Doc', t: 'Boleto', d: 'Compensa em 1-3 dias úteis' },
        ].map((m, i) => (
          <button key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: i === 0 ? t.accent + '12' : t.surface,
            border: `1px solid ${i === 0 ? t.accent : t.line}`,
            borderRadius: t.r.xl, padding: 14, width: '100%', marginBottom: 8,
            cursor: 'pointer', textAlign: 'left',
          }}>
            <span style={{
              width: 40, height: 40, borderRadius: t.r.md,
              background: i === 0 ? t.accent : t.surface2,
              color: i === 0 ? '#fff' : t.ink2,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>{React.createElement(Icon[m.i], { size: 18 })}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                {m.t} {m.best && <Badge theme={t} tone="accent" size="sm">RECOMENDADO</Badge>}
              </div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{m.d}</div>
            </div>
            {i === 0 && <Icon.Check size={20} style={{ color: t.accent }}/>}
          </button>
        ))}

        <SectionTitle theme={t} style={{ marginTop: 18 }}>HISTÓRICO</SectionTitle>
        {[
          { m: 'Abril', d: '15/abr', v: 'R$ 380,00', s: 'pago' },
          { m: 'Março', d: '15/mar', v: 'R$ 380,00', s: 'pago' },
          { m: 'Fevereiro', d: '15/fev', v: 'R$ 380,00', s: 'pago' },
        ].map((h, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${t.line}` }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{h.m}</div>
              <div style={{ fontSize: 10, color: t.ink3 }}>{h.d}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: TOKENS.font.mono, fontSize: 13, fontWeight: 600 }}>{h.v}</div>
              <Badge theme={t} tone="success" size="sm">{h.s}</Badge>
            </div>
          </div>
        ))}
      </div>
      <div style={{ flexShrink: 0, padding: '0 20px 20px' }}>
        <Button theme={t} variant="primary" size="xl" block iconRight={<Icon.ArrowRight size={18}/>}>Pagar com Pix · R$ 380,00</Button>
      </div>
    </div>
  );
}

// ─── 11 · Perfil ─────────────────────────────────────────────────────────
function AlPerfil({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} title="PERFIL" right={<IconButton theme={t} icon={<Icon.Settings size={18}/>} variant="surface"/>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <div style={{ textAlign: 'center', padding: '12px 0 18px' }}>
          <Avatar name="Carla Mendes" size={96}/>
          <div style={{ marginTop: 12, fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1 }}>CARLA MENDES</div>
          <div style={{ fontSize: 12, color: t.ink3, marginTop: 4 }}>Hipertrofia · há 87 dias com Renata</div>
        </div>

        <Card theme={t} p={16} style={{ marginBottom: 14, display: 'flex', gap: 12, alignItems: 'center' }}>
          <Avatar name="Renata Lacerda" size={44}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.06em' }}>SEU PERSONAL</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 2 }}>Renata Lacerda</div>
            <div style={{ fontSize: 11, color: t.ink3 }}>CREF 012345-G/SP</div>
          </div>
          <IconButton theme={t} icon={<Icon.Chat size={16}/>} variant="accent"/>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 18 }}>
          {[['1.240','XP'],['7','PRs'],['Nv 8','Atleta']].map(([v, l]) => (
            <Card key={l} theme={t} p={12} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 22 }}>{v}</div>
              <div style={{ fontSize: 10, color: t.ink3, marginTop: 4, fontWeight: 600, textTransform: 'uppercase' }}>{l}</div>
            </Card>
          ))}
        </div>

        {[
          { sec: 'CONTA', items: [['User','Dados pessoais'],['Lock','Senha'],['Bell','Notificações']] },
          { sec: 'TREINO', items: [['Dumbbell','Treinos arquivados'],['Trophy','Conquistas'],['Camera','Fotos de evolução']] },
          { sec: 'PAGAMENTO', items: [['Money','Mensalidade'],['Doc','Histórico de pagamentos']] },
          { sec: 'OUTROS', items: [['Help','Ajuda'],['Logout','Sair']] },
        ].map(g => (
          <div key={g.sec} style={{ marginBottom: 14 }}>
            <SectionTitle theme={t}>{g.sec}</SectionTitle>
            <Card theme={t} p={0}>
              {g.items.map(([i, l], k) => (
                <div key={l} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 16px',
                  borderBottom: k < g.items.length - 1 ? `1px solid ${t.line}` : 'none',
                }}>
                  <span style={{ color: t.ink3 }}>{React.createElement(Icon[i], { size: 16 })}</span>
                  <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{l}</span>
                  <Icon.ChevronRight size={14} style={{ color: t.ink3 }}/>
                </div>
              ))}
            </Card>
          </div>
        ))}
      </div>
      <AlNav theme={t} active="perfil"/>
    </div>
  );
}

// ─── 12 · Notificações ───────────────────────────────────────────────────
function AlNotif({ theme }) {
  const t = theme;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AlTopbar theme={t} back title="NOTIFICAÇÕES" right={<a style={{ fontSize: 12, color: t.accent, fontWeight: 600 }}>Marcar lidas</a>}/>
      <div style={{ flex: 1, overflow: 'auto', padding: '0 20px 20px' }}>
        <SectionTitle theme={t}>HOJE</SectionTitle>
        {[
          { i: 'Dumbbell', c: 'accent',  t: 'Novo treino prescrito', d: 'Renata enviou seu treino de hoje · Peito + Tríceps', time: 'agora', unread: true },
          { i: 'Trophy',   c: 'warn',    t: 'Novo recorde pessoal!', d: 'Supino reto 80kg · +5kg que da última vez', time: '2h', unread: true },
          { i: 'Chat',     c: 'info',    t: 'Mensagem de Renata', d: '"Bom dia Carla! Tudo certo pro treino hoje?"', time: '2h', unread: true },
          { i: 'Fire',     c: 'danger',  t: 'Streak de 7 dias 🔥', d: 'Mantenha treinando e ganhe a medalha de 30 dias', time: '8h', unread: false },
        ].map((n, i) => (
          <div key={i} style={{
            display: 'flex', gap: 12,
            background: n.unread ? t.surface : 'transparent',
            border: `1px solid ${n.unread ? t.line : 'transparent'}`,
            borderRadius: t.r.lg,
            padding: 12, marginBottom: 6,
          }}>
            <span style={{
              width: 36, height: 36, borderRadius: 99,
              background: t[n.c] + '20', color: t[n.c],
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{React.createElement(Icon[n.i], { size: 18 })}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{n.t}</span>
                <span style={{ fontSize: 10, color: t.ink3, flexShrink: 0 }}>{n.time}</span>
              </div>
              <div style={{ fontSize: 12, color: t.ink3, marginTop: 2 }}>{n.d}</div>
            </div>
            {n.unread && <span style={{ width: 8, height: 8, borderRadius: 99, background: t.accent, marginTop: 14, flexShrink: 0 }}/>}
          </div>
        ))}

        <SectionTitle theme={t} style={{ marginTop: 18 }}>ANTERIORES</SectionTitle>
        {[
          { i: 'Bolt',  c: 'success', t: 'Você ganhou 50 XP',         d: 'Treino concluído', time: 'Ontem' },
          { i: 'Money', c: 'success', t: 'Pagamento confirmado',       d: 'R$ 380,00 · abril', time: '2d' },
          { i: 'Calendar',c: 'info',  t: 'Sessão amanhã às 07:00',     d: 'Online · Peito + Tríceps', time: '3d' },
        ].map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: `1px solid ${t.line}` }}>
            <span style={{ width: 32, height: 32, borderRadius: 99, background: t.surface2, color: t.ink3, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{React.createElement(Icon[n.i], { size: 14 })}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{n.t}</div>
              <div style={{ fontSize: 11, color: t.ink3 }}>{n.d} · {n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  AlNav, AlTopbar, AlHome, AlTreinoDoDia, AlListaTreinos, AlPlayer,
  AlProgresso, AlFotos, AlXP, AlChat, AlAgenda, AlPagamento, AlPerfil, AlNotif,
});
