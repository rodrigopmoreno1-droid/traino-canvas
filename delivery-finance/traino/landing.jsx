// Traino — Landing page (desktop + mobile). Editorial sport, rounded, energetic.

function LandingDesktop({ theme }) {
  const t = theme;
  const featurePillsBg = t.surface2;

  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: t.bg,
      fontFamily: TOKENS.font.body,
      color: t.ink,
    }}>
      {/* ─── Topbar ─── */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '24px 64px',
        position: 'sticky', top: 0, zIndex: 5,
        background: t.bg + 'f0', backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${t.line}`,
      }}>
        <TrainoLogo theme={t} size={22}/>
        <nav style={{ display: 'flex', gap: 32, fontSize: 14, fontWeight: 500, color: t.ink2 }}>
          <a style={{ color: 'inherit', textDecoration: 'none' }}>Recursos</a>
          <a style={{ color: 'inherit', textDecoration: 'none' }}>Como funciona</a>
          <a style={{ color: 'inherit', textDecoration: 'none' }}>Planos</a>
          <a style={{ color: 'inherit', textDecoration: 'none' }}>App do aluno</a>
          <a style={{ color: 'inherit', textDecoration: 'none' }}>Histórias</a>
        </nav>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Button theme={t} variant="ghost" size="md">Entrar</Button>
          <Button theme={t} variant="primary" size="md" iconRight={<Icon.ArrowRight size={16}/>}>Começar grátis</Button>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section style={{ padding: '72px 64px 0' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 56, alignItems: 'center',
        }}>
          <div>
            <Badge theme={t} tone="solid" icon={<Icon.Sparkle size={12}/>} size="lg" style={{ marginBottom: 24 }}>
              Novo · Cobrança via Pix recorrente
            </Badge>
            <h1 style={{
              margin: 0,
              fontFamily: 'var(--display)',
              fontSize: 132, lineHeight: 0.88,
              letterSpacing: '-0.03em', fontWeight: 400,
              textTransform: 'uppercase', color: t.ink,
            }}>
              A plataforma<br/>
              do <span style={{ color: t.accent }}>personal</span><br/>
              moderno.
            </h1>
            <p style={{
              fontSize: 19, lineHeight: 1.55, color: t.ink2,
              maxWidth: 540, margin: '32px 0 36px',
            }}>
              Gestão de alunos, treinos, agenda, financeiro e relacionamento — em um único app.
              Saia da planilha e do WhatsApp. <strong style={{ color: t.ink }}>Volte a treinar gente.</strong>
            </p>
            <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
              <Button theme={t} variant="primary" size="xl" iconRight={<Icon.ArrowRight size={18}/>}>
                Começar 14 dias grátis
              </Button>
              <Button theme={t} variant="outline" size="xl" icon={<Icon.Play size={14}/>}>
                Ver em 2 minutos
              </Button>
            </div>
            <div style={{ display: 'flex', gap: 24, alignItems: 'center', fontSize: 13, color: t.ink3 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon.Check2 size={16} style={{ color: t.success }}/> Sem cartão
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon.Check2 size={16} style={{ color: t.success }}/> Setup em 5 min
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon.Check2 size={16} style={{ color: t.success }}/> Cancele quando quiser
              </span>
            </div>
          </div>

          {/* Stack mockup */}
          <div style={{ position: 'relative', height: 620 }}>
            {/* Big rounded card with mock dashboard */}
            <div style={{
              position: 'absolute', inset: 0,
              background: t.chipBg, borderRadius: t.r['3xl'],
              padding: 28, color: t.chipInk,
              transform: 'rotate(-2deg)',
              boxShadow: '0 40px 80px -30px rgba(0,0,0,.35)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.6, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Carteira · Maio</span>
                <span style={{ display: 'inline-flex', gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: '#ffffff20' }}/>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: '#ffffff20' }}/>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: '#ffffff20' }}/>
                </span>
              </div>
              <div style={{
                fontFamily: 'var(--display)', fontSize: 96, lineHeight: 0.9,
                letterSpacing: '-0.03em',
              }}>R$ 18.420</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, fontSize: 13, opacity: 0.7 }}>
                <span>Faturado este mês</span>
                <span style={{ color: t.success, fontWeight: 600 }}>↑ 18% vs abr</span>
              </div>
              <div style={{ marginTop: 28 }}>
                <Bars theme={{...t, accent: '#fff', surface3: '#ffffff15'}} data={DATA.monthBars} labels={DATA.monthLabels} height={110} color="#fff" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 28 }}>
                {[
                  { l: 'Alunos ativos', v: '23' },
                  { l: 'Treinos prescritos', v: '78' },
                  { l: 'Aderência média', v: '84%' },
                  { l: 'Inadimplência', v: '3,8%' },
                ].map(s => (
                  <div key={s.l} style={{ background: '#ffffff10', borderRadius: 18, padding: '14px 16px' }}>
                    <div style={{ fontSize: 11, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{s.l}</div>
                    <div style={{ fontFamily: 'var(--display)', fontSize: 32, marginTop: 4, letterSpacing: '-0.02em' }}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating phone */}
            <div style={{
              position: 'absolute', right: -20, bottom: -30, width: 220, height: 460,
              borderRadius: 44, background: t.surface, border: `8px solid ${t.ink}`,
              transform: 'rotate(6deg)',
              boxShadow: '0 30px 60px -20px rgba(0,0,0,.4)',
              overflow: 'hidden',
              display: 'flex', flexDirection: 'column', padding: 14,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name="Carla Mendes" size={36}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: t.ink3, fontWeight: 600 }}>BOM DIA, CARLA</div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 18, letterSpacing: '-0.02em', lineHeight: 1 }}>HOJE TEM PEITO</div>
                </div>
              </div>
              <div style={{
                marginTop: 14, background: t.accent, color: '#fff',
                borderRadius: 20, padding: '16px 14px',
              }}>
                <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 600, letterSpacing: '0.05em' }}>TREINO DO DIA</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 26, lineHeight: 1, marginTop: 4 }}>PEITO + TRÍCEPS</div>
                <div style={{ fontSize: 11, marginTop: 8, opacity: 0.9 }}>5 exercícios · 52 min</div>
                <div style={{
                  marginTop: 14, background: '#ffffff25',
                  borderRadius: 99, padding: '8px 14px',
                  fontSize: 12, fontWeight: 700, textAlign: 'center',
                }}>▶ Começar</div>
              </div>
              <div style={{ marginTop: 12, fontSize: 11, color: t.ink3, fontWeight: 600 }}>RECORDES RECENTES</div>
              <div style={{ marginTop: 8, background: t.surface2, borderRadius: 14, padding: '10px 12px', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Supino reto</span>
                <span style={{ fontFamily: 'var(--display)', fontSize: 18, color: t.accent }}>80<span style={{ fontSize: 11 }}>kg</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* Logo strip */}
        <div style={{
          marginTop: 80, padding: '24px 0',
          borderTop: `1px solid ${t.line}`, borderBottom: `1px solid ${t.line}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: 'var(--display)', fontSize: 22, letterSpacing: '-0.01em',
          color: t.ink3, textTransform: 'uppercase',
        }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: t.ink3, fontFamily: TOKENS.font.body, letterSpacing: '0.08em', textTransform: 'uppercase' }}>+ de 4.800 personals usam Traino</span>
          <span>BODYTECH</span>
          <span>SMARTFIT</span>
          <span>SELFIT</span>
          <span>CIA. ATHLETICA</span>
          <span>BIO RITMO</span>
          <span>JUST FIT</span>
        </div>
      </section>

      {/* ─── Pillars ─── */}
      <section style={{ padding: '96px 64px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 56 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>O QUE A TRAINO RESOLVE</div>
            <h2 style={{
              margin: 0, fontFamily: 'var(--display)', fontSize: 80, lineHeight: 0.95,
              letterSpacing: '-0.02em', maxWidth: 760,
            }}>UMA SÓ FERRAMENTA<br/>PRO SEU NEGÓCIO INTEIRO.</h2>
          </div>
          <div style={{ fontSize: 15, color: t.ink2, maxWidth: 320, lineHeight: 1.5 }}>
            Sete pilares trabalhando juntos — não sete planilhas, sete grupos de WhatsApp e três apps grátis se enrolando.
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { i: 'Users',     n: '01', t: 'Alunos',       d: 'Carteira inteira em cards. Filtros por risco, status, aderência. Importação por CSV.' },
            { i: 'Dumbbell',  n: '02', t: 'Treinos',      d: 'Biblioteca de exercícios, vídeos vinculados, blocos arrastáveis, notas para o aluno.' },
            { i: 'Calendar',  n: '03', t: 'Agenda',       d: 'Grade semanal estilo Google. Reagendar arrastando. Confirmação automática.' },
            { i: 'Money',     n: '04', t: 'Financeiro',   d: 'Pix recorrente, Stripe, faturamento, projeção, despesas, exportação em PDF.' },
            { i: 'Chat',      n: '05', t: 'Chat',         d: 'Conversas separadas por aluno. Envio de treino, conceder XP, anexos.' },
            { i: 'Doc',       n: '06', t: 'Anamnese',     d: 'Formulário guiado, edição fácil, histórico. Tudo dentro do perfil do aluno.' },
            { i: 'Trend',     n: '07', t: 'Relatórios',   d: 'Medidas, fotos, comparativos, gráficos de evolução, recordes pessoais.' },
            { i: 'Bolt',      n: '08', t: 'App do aluno', d: 'Gamificação, streak, conquistas. O aluno volta porque quer.' },
          ].map((p) => (
            <div key={p.n} style={{
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r['2xl'], padding: 24,
              minHeight: 220,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                <span style={{
                  width: 44, height: 44, borderRadius: t.r.full,
                  background: t.accent, color: t.accentInk,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>{React.createElement(Icon[p.i], { size: 22 })}</span>
                <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.ink3 }}>{p.n}</span>
              </div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{p.t}</div>
              <div style={{ fontSize: 13.5, color: t.ink3, marginTop: 10, lineHeight: 1.5 }}>{p.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{ background: t.chipBg, color: t.chipInk, borderRadius: t.r['3xl'], padding: '64px 56px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>COMO FUNCIONA</div>
            <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 72, lineHeight: 0.95, letterSpacing: '-0.02em' }}>SETUP EM 5 MINUTOS.<br/>RESULTADO NO MESMO DIA.</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 56 }}>
              {[
                { n: '1', t: 'Crie sua conta', d: 'CREF, foto e seu nome. Sem cartão.' },
                { n: '2', t: 'Importe seus alunos', d: 'CSV ou um por um. Convite por WhatsApp.' },
                { n: '3', t: 'Prescreva o primeiro treino', d: 'Biblioteca pronta com 850 exercícios.' },
                { n: '4', t: 'Cobre automaticamente', d: 'Pix recorrente. Você só treina.' },
              ].map(st => (
                <div key={st.n} style={{ position: 'relative' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 99,
                    background: t.accent, color: t.accentInk,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, marginBottom: 18,
                  }}>{st.n}</div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 24, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{st.t}</div>
                  <div style={{ fontSize: 13.5, opacity: 0.7, marginTop: 8, lineHeight: 1.5 }}>{st.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Big feature 1 — Workout builder ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <Badge theme={t} tone="accent" size="md" style={{ marginBottom: 20 }}>CRIADOR DE TREINO</Badge>
            <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 68, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              Arraste.<br/>Solte. <span style={{ color: t.accent }}>Pronto.</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.55, color: t.ink2, margin: '24px 0 32px', maxWidth: 480 }}>
              Biblioteca com mais de 850 exercícios já demonstrados em vídeo. Crie um treino completo em menos tempo do que leva pra abrir o Excel.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {['Séries, reps, carga, descanso e nota por exercício',
                'Filtros por grupo muscular: peito, perna, costas, ombro, cardio…',
                'Indicador vermelho de vídeo · cinza para exercícios sem demo',
                'Modelos salvos e duplicação 1-clique entre alunos'].map(li => (
                <li key={li} style={{ display: 'flex', gap: 12, alignItems: 'start', fontSize: 14.5, color: t.ink2 }}>
                  <Icon.Check2 size={20} style={{ color: t.accent, flexShrink: 0 }}/>{li}
                </li>
              ))}
            </ul>
          </div>
          <div style={{
            background: t.surface, borderRadius: t.r['3xl'],
            border: `1px solid ${t.line}`, padding: 24,
            boxShadow: '0 20px 60px -20px rgba(0,0,0,.15)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: t.ink3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>TREINO B · Peito + Tríceps</span>
              <Badge theme={t} tone="accent">Bloco A</Badge>
            </div>
            {DATA.treinoHoje.exercicios.slice(0, 4).map((ex, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '14px 12px',
                borderRadius: t.r.lg,
                borderBottom: i < 3 ? `1px solid ${t.line}` : 'none',
              }}>
                <span style={{ color: t.ink4 }}><Icon.Drag size={18}/></span>
                <span style={{
                  width: 36, height: 36, borderRadius: t.r.md,
                  background: ex.video ? t.accent + '15' : t.surface3,
                  color: ex.video ? t.accent : t.ink4,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {ex.video ? <Icon.Play size={14}/> : <Icon.X size={14}/>}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>{ex.nome}</div>
                  <div style={{ fontSize: 12, color: t.ink3, fontFamily: TOKENS.font.mono }}>
                    {ex.series} · {ex.reps} · {ex.carga} · {ex.desc}
                  </div>
                </div>
                <Icon.MoreV size={16} style={{ color: t.ink4 }}/>
              </div>
            ))}
            <Button theme={t} variant="outline" size="md" icon={<Icon.Plus size={16}/>} style={{ marginTop: 12 }}>Adicionar exercício</Button>
          </div>
        </div>
      </section>

      {/* ─── Big feature 2 — Aluno app ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{
          background: t.chipBg, color: t.chipInk,
          borderRadius: t.r['3xl'], padding: '64px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center',
        }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>
            {[
              { tag: '07 DIAS', big: 'STREAK', sub: '🔥 Carla Mendes', accent: true, rot: -4 },
              { tag: 'CONCLUÍDO', big: '52:14', sub: 'Treino do dia', rot: 2 },
              { tag: 'NOVO PR', big: '80kg', sub: 'Supino reto', accent: true, rot: -2 },
            ].map((p, i) => (
              <div key={i} style={{
                width: 200, padding: '20px 18px', borderRadius: t.r['2xl'],
                background: p.accent ? t.accent : '#ffffff10',
                color: p.accent ? t.accentInk : t.chipInk,
                transform: `translateY(${i % 2 === 0 ? '20' : '-20'}px) rotate(${p.rot}deg)`,
                border: p.accent ? 'none' : '1px solid #ffffff15',
              }}>
                <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600, letterSpacing: '0.08em' }}>{p.tag}</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.02em', marginTop: 8 }}>{p.big}</div>
                <div style={{ fontSize: 12, marginTop: 12, opacity: 0.8 }}>{p.sub}</div>
              </div>
            ))}
          </div>
          <div>
            <Badge theme={{...t, surface2: '#ffffff15', ink2: '#fff', line: 'transparent'}} tone="neutral" style={{ marginBottom: 20 }}>APP DO ALUNO</Badge>
            <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 68, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              Eles voltam<br/>porque <span style={{ color: t.accent }}>querem.</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.55, opacity: 0.75, margin: '24px 0 32px', maxWidth: 480 }}>
              Streak, conquistas, XP, comparativos de fotos, vídeos do exercício, chat direto com o professor. O aluno entra todo dia — e fica.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <Button theme={{...t, accent: '#fff', accentInk: t.chipBg}} variant="primary" size="lg" iconRight={<Icon.ArrowRight size={16}/>}>Ver fluxo do aluno</Button>
              <Button theme={{...t, ink: '#fff', line2: '#ffffff30'}} variant="outline" size="lg">App Store · Play</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>QUEM JÁ USA</div>
        <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 64, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: 48, textTransform: 'uppercase' }}>
          4.800 personals já mudaram<br/>a operação.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { q: 'Em três meses dobrei a carteira sem dobrar as horas. O Traino me devolveu as noites.', n: 'Renata Lacerda', r: 'Personal · São Paulo', m: '+112%', ml: 'faturamento' },
            { q: 'Meus alunos param a aula pra elogiar o app. Parece que virei outro profissional.', n: 'Diego Marçal', r: 'CREF · Florianópolis', m: '4.9', ml: 'NPS médio' },
            { q: 'A cobrança automática sozinha já paga a plataforma três vezes no mês.', n: 'Lucas Hadad', r: 'Personal · Curitiba', m: 'R$ 0', ml: 'inadimplência' },
          ].map((te, i) => (
            <div key={i} style={{
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r['2xl'], padding: 28,
              display: 'flex', flexDirection: 'column', gap: 24,
              minHeight: 320,
            }}>
              <div style={{ fontSize: 56, fontFamily: 'var(--display)', color: t.accent, lineHeight: 0.6 }}>"</div>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45, color: t.ink, fontWeight: 500, letterSpacing: '-0.01em', flex: 1 }}>{te.q}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={te.n} size={38}/>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{te.n}</div>
                    <div style={{ fontSize: 12, color: t.ink3 }}>{te.r}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 26, color: t.accent, letterSpacing: '-0.02em', lineHeight: 1 }}>{te.m}</div>
                  <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{te.ml}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>PLANOS</div>
          <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 72, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
            Comece grátis.<br/>Cresça quando precisar.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, maxWidth: 1120, margin: '0 auto' }}>
          {[
            { n: 'START', p: '49,90', t: 'Para personals iniciando', a: 'até 10 alunos', popular: false, feat: ['Biblioteca de exercícios','Criação de treinos','Agenda','Anamnese','Chat com alunos','XP e gamificação'] },
            { n: 'PRO',   p: '99,90', t: 'O completo, para crescer', a: 'até 30 alunos',  popular: true, feat: ['Tudo do START, mais:','Controle financeiro','Contratos digitais','Cobrança recorrente (Pix/Stripe)','Personalização da marca'] },
            { n: 'ELITE', p: '199,90',t: 'Grandes carteiras',         a: 'alunos ilimitados', popular: false, feat: ['Tudo do PRO, mais:','Suporte 1:1 prioritário','Relatórios avançados','Múltiplos professores','API e integrações','Onboarding dedicado'] },
          ].map(pl => (
            <div key={pl.n} style={{
              background: pl.popular ? t.chipBg : t.surface,
              color: pl.popular ? t.chipInk : t.ink,
              border: pl.popular ? 'none' : `1px solid ${t.line}`,
              borderRadius: t.r['2xl'], padding: 32, position: 'relative',
            }}>
              {pl.popular && <Badge theme={t} tone="accent" style={{ position: 'absolute', top: -10, left: 24 }}>MAIS POPULAR</Badge>}
              <div style={{ fontFamily: 'var(--display)', fontSize: 32, letterSpacing: '-0.01em' }}>{pl.n}</div>
              <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4 }}>{pl.t}</div>
              <div style={{ marginTop: 24, marginBottom: 4, display: 'flex', alignItems: 'baseline', gap: 4 }}>
                <span style={{ fontSize: 14, opacity: 0.6 }}>R$</span>
                <span style={{ fontFamily: 'var(--display)', fontSize: 76, lineHeight: 0.9, letterSpacing: '-0.03em' }}>{pl.p}</span>
                <span style={{ fontSize: 13, opacity: 0.6 }}>/mês</span>
              </div>
              <div style={{ fontSize: 12, opacity: 0.6, fontFamily: TOKENS.font.mono, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{pl.a}</div>
              <Button theme={pl.popular ? {...t, accent: '#fff', accentInk: t.chipBg} : t} variant={pl.popular ? 'primary' : 'outline'} size="lg" block style={{ marginTop: 24 }}>
                Começar 14 dias grátis
              </Button>
              <Divider theme={pl.popular ? {...t, line: '#ffffff15'} : t} style={{ margin: '24px 0' }}/>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {pl.feat.map(f => (
                  <li key={f} style={{ fontSize: 13.5, display: 'flex', gap: 10, alignItems: 'start', opacity: f.endsWith(':') ? 0.6 : 1 }}>
                    {!f.endsWith(':') && <Icon.Check size={16} style={{ color: pl.popular ? t.accent : t.accent, flexShrink: 0 }}/>}
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 56 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>DÚVIDAS FREQUENTES</div>
            <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              Tira a dúvida<br/>antes de assinar.
            </h2>
            <p style={{ marginTop: 24, fontSize: 14, color: t.ink3 }}>Ainda com dúvida? <a style={{ color: t.accent, fontWeight: 600 }}>Fale com o time.</a></p>
          </div>
          <div>
            {[
              { q: 'Tem fidelidade ou multa?', a: 'Não. Você pode cancelar a qualquer momento, sem multa, sem ligação.' },
              { q: 'Preciso de cartão pra começar o trial?', a: 'Não. 14 dias com tudo liberado, sem cartão. Após o trial, o plano START fica gratuito até 3 alunos.' },
              { q: 'Como funciona a cobrança dos meus alunos?', a: 'A Traino gera Pix recorrente via Open Finance e/ou Stripe. Você define o valor, a data de vencimento e a Traino cuida do resto.' },
              { q: 'Posso migrar do meu sistema atual?', a: 'Sim. Importamos CSV de alunos, e a equipe de onboarding ajuda nos primeiros 30 dias.' },
              { q: 'A Traino emite recibo / nota?', a: 'Plano PRO ou superior emite recibo PDF automático. NFS-e via integração com Asaas, em breve.' },
              { q: 'Posso testar com poucos alunos primeiro?', a: 'Sim. O START é grátis até 3 alunos, sem prazo. Use à vontade.' },
            ].map(faq => (
              <details key={faq.q} style={{
                borderBottom: `1px solid ${t.line}`,
                padding: '20px 0',
              }}>
                <summary style={{
                  fontWeight: 700, fontSize: 17, color: t.ink,
                  cursor: 'pointer', listStyle: 'none',
                  display: 'flex', justifyContent: 'space-between',
                  letterSpacing: '-0.005em',
                }}>
                  {faq.q}
                  <Icon.Plus size={20} style={{ color: t.ink3 }}/>
                </summary>
                <p style={{ margin: '12px 0 0', fontSize: 14.5, color: t.ink3, lineHeight: 1.55 }}>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section style={{ padding: '0 64px 96px' }}>
        <div style={{
          background: t.accent, color: '#fff',
          borderRadius: t.r['3xl'], padding: '80px 56px',
          textAlign: 'center', overflow: 'hidden', position: 'relative',
        }}>
          <h2 style={{
            margin: 0, fontFamily: 'var(--display)', fontSize: 96, lineHeight: 0.9,
            letterSpacing: '-0.03em', textTransform: 'uppercase',
          }}>
            Pare de gerenciar.<br/>Volte a treinar.
          </h2>
          <p style={{ fontSize: 19, opacity: 0.9, margin: '24px auto 36px', maxWidth: 600, lineHeight: 1.5 }}>
            14 dias grátis. Setup em 5 minutos. Cancele quando quiser.
          </p>
          <div style={{ display: 'inline-flex', gap: 12 }}>
            <Button theme={{...t, accent: '#fff', accentInk: t.chipBg}} variant="primary" size="xl" iconRight={<Icon.ArrowRight size={18}/>}>
              Começar grátis agora
            </Button>
            <Button theme={{...t, ink: '#fff', line2: '#ffffff60'}} variant="outline" size="xl">
              Falar com o time
            </Button>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer style={{ padding: '48px 64px', borderTop: `1px solid ${t.line}`, color: t.ink3, fontSize: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: 48 }}>
          <div style={{ maxWidth: 320 }}>
            <TrainoLogo theme={t} size={22}/>
            <p style={{ marginTop: 16, fontSize: 13, lineHeight: 1.5 }}>A plataforma de gestão para personal trainers que querem operar como negócio — sem deixar de treinar gente.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: 64, fontSize: 13 }}>
            {[
              { t: 'Produto', l: ['Recursos','Planos','App do aluno','Mudanças','Roadmap'] },
              { t: 'Empresa', l: ['Sobre','Histórias','Carreiras','Imprensa','Contato'] },
              { t: 'Recursos', l: ['Blog','Academia Traino','Guias','Calculadoras','API'] },
              { t: 'Legal', l: ['Termos','Privacidade','LGPD','Cookies'] },
            ].map(col => (
              <div key={col.t} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: t.ink2 }}>{col.t}</div>
                {col.l.map(it => <a key={it} style={{ color: 'inherit', textDecoration: 'none' }}>{it}</a>)}
              </div>
            ))}
          </div>
        </div>
        <Divider theme={t} style={{ margin: '40px 0 24px' }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span>© 2026 Traino Tecnologia · CNPJ 00.000.000/0001-00</span>
          <span>Feito no Brasil 🇧🇷 · São Paulo</span>
        </div>
      </footer>
    </div>
  );
}

function LandingMobile({ theme }) {
  const t = theme;
  return (
    <div style={{ width: '100%', background: t.bg, fontFamily: TOKENS.font.body, color: t.ink, paddingBottom: 40 }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: `1px solid ${t.line}` }}>
        <TrainoLogo theme={t} size={20}/>
        <IconButton theme={t} icon={<Icon.Menu size={18}/>} variant="outline"/>
      </header>

      <section style={{ padding: '40px 24px 32px' }}>
        <Badge theme={t} tone="solid" icon={<Icon.Sparkle size={11}/>} style={{ marginBottom: 20 }}>Pix recorrente · novo</Badge>
        <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 68, lineHeight: 0.88, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
          A plataforma do <span style={{ color: t.accent }}>personal</span> moderno.
        </h1>
        <p style={{ fontSize: 15.5, lineHeight: 1.5, color: t.ink2, margin: '20px 0 24px' }}>
          Alunos, treinos, agenda, financeiro e relacionamento. Um único app. Saia da planilha.
        </p>
        <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Começar grátis</Button>
        <Button theme={t} variant="outline" size="lg" block icon={<Icon.Play size={14}/>} style={{ marginTop: 10 }}>Ver em 2 min</Button>
      </section>

      <section style={{ padding: '0 24px 32px' }}>
        <div style={{ background: t.chipBg, color: t.chipInk, borderRadius: t.r['2xl'], padding: 24 }}>
          <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Carteira · Maio</div>
          <div style={{ fontFamily: 'var(--display)', fontSize: 64, lineHeight: 0.9, letterSpacing: '-0.03em', marginTop: 6 }}>R$ 18.420</div>
          <Bars theme={{...t, accent: '#fff', surface3: '#ffffff15'}} data={DATA.monthBars.slice(-8)} labels={DATA.monthLabels.slice(-8)} height={80} color="#fff"/>
        </div>
      </section>

      <section style={{ padding: '0 24px 32px' }}>
        <h2 style={{ margin: '0 0 24px', fontFamily: 'var(--display)', fontSize: 44, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Uma só<br/>ferramenta.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { i: 'Users', t: 'Alunos', d: 'Toda a carteira em cards. Filtros por risco.' },
            { i: 'Dumbbell', t: 'Treinos', d: '850 exercícios em vídeo. Arrastáveis.' },
            { i: 'Money', t: 'Financeiro', d: 'Pix recorrente. Inadimplência zero.' },
            { i: 'Bolt', t: 'App do aluno', d: 'Streak, XP, conquistas. Eles voltam.' },
          ].map(it => (
            <div key={it.t} style={{
              display: 'flex', gap: 14, alignItems: 'center',
              background: t.surface, border: `1px solid ${t.line}`,
              borderRadius: t.r.xl, padding: 16,
            }}>
              <span style={{ width: 44, height: 44, borderRadius: t.r.full, background: t.accent, color: t.accentInk, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {React.createElement(Icon[it.i], { size: 20 })}
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{it.t}</div>
                <div style={{ fontSize: 12.5, color: t.ink3, marginTop: 2 }}>{it.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '0 24px 32px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>PLANOS</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { n: 'START', p: '49,90', popular: false },
            { n: 'PRO', p: '99,90', popular: true },
            { n: 'ELITE', p: '199,90', popular: false },
          ].map(pl => (
            <div key={pl.n} style={{
              background: pl.popular ? t.chipBg : t.surface,
              color: pl.popular ? t.chipInk : t.ink,
              border: pl.popular ? 'none' : `1px solid ${t.line}`,
              borderRadius: t.r['2xl'], padding: 20,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 24, letterSpacing: '-0.01em' }}>{pl.n}</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 0.9, marginTop: 4 }}>R$ {pl.p}</div>
              </div>
              <Button theme={pl.popular ? {...t, accent: '#fff', accentInk: t.chipBg} : t} variant={pl.popular ? 'primary' : 'outline'} size="md">Testar</Button>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '0 24px 24px' }}>
        <div style={{ background: t.accent, color: '#fff', borderRadius: t.r['2xl'], padding: 28, textAlign: 'center' }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 46, lineHeight: 0.92, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>Pare de gerenciar.<br/>Volte a treinar.</h2>
          <Button theme={{...t, accent: '#fff', accentInk: t.chipBg}} variant="primary" size="lg" block style={{ marginTop: 20 }}>Começar grátis</Button>
        </div>
      </section>

      <footer style={{ padding: 24, borderTop: `1px solid ${t.line}`, color: t.ink3, fontSize: 12 }}>
        <TrainoLogo theme={t} size={18}/>
        <div style={{ marginTop: 12 }}>© 2026 Traino · Feito em SP 🇧🇷</div>
      </footer>
    </div>
  );
}

window.LandingDesktop = LandingDesktop;
window.LandingMobile = LandingMobile;
