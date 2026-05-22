// Traino — Biblioteca de Componentes
// Mostra tokens, primitivas, e variações de estados/modais.

function LibFrame({ theme, title, sub, children, style = {} }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink,
      fontFamily: TOKENS.font.body,
      padding: 36, overflow: 'auto',
      ...style,
    }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{sub}</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 42, lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>{title}</h1>
      </div>
      {children}
    </div>
  );
}

function LibGroup({ title, children, theme, style = {} }) {
  const t = theme;
  return (
    <div style={{ marginBottom: 32, ...style }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 14 }}>{title}</div>
      {children}
    </div>
  );
}

// ─── 01 · Tokens ─────────────────────────────────────────────────────────
function LibTokens({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 01" title="Tokens · Tipografia + Cor">
      <LibGroup theme={t} title="TIPOGRAFIA · DISPLAY (ANTON)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 24, background: t.surface, borderRadius: t.r['2xl'], border: `1px solid ${t.line}` }}>
          {[
            { s: 96, l: '96 / 0.9', label: 'Display · Hero' },
            { s: 72, l: '72 / 0.92', label: 'Display · H1' },
            { s: 56, l: '56 / 0.95', label: 'Display · H2' },
            { s: 36, l: '36 / 1', label: 'Display · H3' },
            { s: 24, l: '24 / 1.05', label: 'Display · H4' },
          ].map(t2 => (
            <div key={t2.s} style={{ display: 'grid', gridTemplateColumns: '120px 80px 1fr', gap: 16, alignItems: 'baseline', borderBottom: `1px solid ${t.line}`, padding: '12px 0' }}>
              <span style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{t2.label}</span>
              <span style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{t2.l}</span>
              <span style={{ fontFamily: 'var(--display)', fontSize: t2.s, lineHeight: 0.9, letterSpacing: '-0.02em' }}>BORA TREINAR.</span>
            </div>
          ))}
        </div>
      </LibGroup>

      <LibGroup theme={t} title="TIPOGRAFIA · BODY (INTER TIGHT)">
        <div style={{ padding: 24, background: t.surface, borderRadius: t.r['2xl'], border: `1px solid ${t.line}` }}>
          {[
            { s: 18, w: 700, l: 'Body · L · 700' },
            { s: 15, w: 600, l: 'Body · M · 600' },
            { s: 13, w: 500, l: 'Body · S · 500' },
            { s: 12, w: 500, l: 'Caption · 12 · 500' },
            { s: 11, w: 600, l: 'Overline · 11 · 600 uppercase' },
          ].map(p => (
            <div key={p.l} style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 16, padding: '8px 0', borderBottom: `1px solid ${t.line}` }}>
              <span style={{ fontSize: 11, color: t.ink3, fontFamily: TOKENS.font.mono }}>{p.l}</span>
              <span style={{ fontSize: p.s, fontWeight: p.w, textTransform: p.s === 11 ? 'uppercase' : 'none', letterSpacing: p.s === 11 ? '0.08em' : '-0.005em' }}>
                A Carla bateu PR de supino: 80kg.
              </span>
            </div>
          ))}
        </div>
      </LibGroup>

      <LibGroup theme={t} title="PALETA · NEUTROS">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {[
            ['bg', t.bg], ['surface', t.surface], ['surface2', t.surface2], ['surface3', t.surface3],
            ['line', t.line], ['line2', t.line2],
            ['ink4', t.ink4], ['ink3', t.ink3], ['ink2', t.ink2], ['ink', t.ink],
            ['chipBg', t.chipBg], ['chipInk', t.chipInk],
          ].map(([n, v]) => (
            <div key={n} style={{ borderRadius: t.r.lg, overflow: 'hidden', border: `1px solid ${t.line}` }}>
              <div style={{ height: 72, background: v }}/>
              <div style={{ padding: 10, background: t.surface }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.ink }}>{n}</div>
                <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
      </LibGroup>

      <LibGroup theme={t} title="PALETA · SEMÂNTICA">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {[['accent', t.accent], ['success', t.success], ['warn', t.warn], ['danger', t.danger], ['info', t.info]].map(([n, v]) => (
            <div key={n} style={{ borderRadius: t.r.lg, overflow: 'hidden', border: `1px solid ${t.line}` }}>
              <div style={{ height: 72, background: v }}/>
              <div style={{ padding: 10, background: t.surface }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.ink }}>{n}</div>
                <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{v}</div>
              </div>
            </div>
          ))}
        </div>
      </LibGroup>

      <LibGroup theme={t} title="RAIOS · ARREDONDAMENTO">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {Object.entries(t.r).map(([k, v]) => (
            <div key={k} style={{ textAlign: 'center' }}>
              <div style={{ width: '100%', aspectRatio: '1', background: t.surface, border: `1px solid ${t.line}`, borderRadius: v, marginBottom: 8 }}/>
              <div style={{ fontSize: 11, fontWeight: 700 }}>r.{k}</div>
              <div style={{ fontSize: 10, color: t.ink3, fontFamily: TOKENS.font.mono }}>{v === 999 ? '999 (full)' : v + 'px'}</div>
            </div>
          ))}
        </div>
      </LibGroup>
    </LibFrame>
  );
}

// ─── 02 · Buttons + Inputs + Switches ────────────────────────────────────
function LibButtons({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 02" title="Botões · Inputs · Controles">
      <LibGroup theme={t} title="BOTÕES · VARIANTES">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <Button theme={t} variant="primary">Primary</Button>
            <Button theme={t} variant="secondary">Secondary</Button>
            <Button theme={t} variant="outline">Outline</Button>
            <Button theme={t} variant="ghost">Ghost</Button>
            <Button theme={t} variant="danger">Danger</Button>
            <Button theme={t} variant="success">Success</Button>
            <Button theme={t} variant="primary" disabled>Disabled</Button>
            <Button theme={t} variant="primary" loading>Loading</Button>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <Button theme={t} variant="primary" size="sm">SM</Button>
            <Button theme={t} variant="primary" size="md">MD</Button>
            <Button theme={t} variant="primary" size="lg">LG</Button>
            <Button theme={t} variant="primary" size="xl">XL</Button>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button theme={t} variant="primary" icon={<Icon.Plus size={14}/>}>Com ícone</Button>
            <Button theme={t} variant="outline" iconRight={<Icon.ArrowRight size={14}/>}>Com seta</Button>
            <Button theme={t} variant="primary" icon={<Icon.Dumbbell size={14}/>} iconRight={<Icon.ArrowRight size={14}/>}>Ambos</Button>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="ICON BUTTONS">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', gap: 10 }}>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="ghost"/>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="surface"/>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="outline"/>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="solid"/>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="accent"/>
            <IconButton theme={t} icon={<Icon.Bell size={16}/>} variant="ghost" badge/>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="INPUTS">
        <Card theme={t} p={24}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input theme={t} label="E-mail" placeholder="você@email.com" icon={<Icon.Mail size={16}/>}/>
            <Input theme={t} label="Senha" type="password" value="••••••••" icon={<Icon.Lock size={16}/>} iconRight={<Icon.Eye size={16}/>}/>
            <Input theme={t} label="CREF" value="012345-G/SP"/>
            <Input theme={t} label="E-mail inválido" value="invalido@" error="E-mail não confere"/>
            <Input theme={t} label="Busca" placeholder="Buscar aluno…" icon={<Icon.Search size={16}/>} size="sm"/>
            <Input theme={t} label="Grande" placeholder="Tamanho LG" size="lg"/>
          </div>
          <div style={{ marginTop: 14 }}>
            <Textarea theme={t} label="Observações" placeholder="Notas privadas sobre o aluno…" rows={3}/>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="SWITCHES · CHECKBOXES · CHIPS">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <Switch theme={t} checked/>
            <Switch theme={t} checked={false}/>
            <Checkbox theme={t} checked label="Aceito os termos"/>
            <Checkbox theme={t} checked={false} label="Receber newsletter"/>
          </div>
          <div style={{ marginTop: 18, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Chip theme={t} active>Todos · 23</Chip>
            <Chip theme={t}>Ativos</Chip>
            <Chip theme={t}>Em risco</Chip>
            <Chip theme={t}>Novos</Chip>
            <Chip theme={t} icon={<Icon.Filter size={12}/>}>Filtros</Chip>
          </div>
          <div style={{ marginTop: 18, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
            <Tabs theme={t} items={['Semana','Mês','Ano']} active="Mês"/>
            <Tabs theme={t} variant="underline" items={['Visão','Treinos','Progresso']} active="Visão"/>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="SLIDER (PROGRESS) · RING">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <Progress theme={t} value={62} label="Bloco A · 62%"/>
              <div style={{ height: 12 }}/>
              <Progress theme={t} value={92} label="Aderência · 92%" color={t.success}/>
              <div style={{ height: 12 }}/>
              <Progress theme={t} value={28} label="Pagamentos · 28%" color={t.warn}/>
            </div>
            <Ring theme={t} value={62} size={120} stroke={12}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36 }}>62<span style={{ fontSize: 16 }}>%</span></div>
              <div style={{ fontSize: 10, color: t.ink3, fontWeight: 600 }}>BLOCO A</div>
            </Ring>
          </div>
        </Card>
      </LibGroup>
    </LibFrame>
  );
}

// ─── 03 · Cards + Stats + Badges + Avatares ──────────────────────────────
function LibCards({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 03" title="Cards · Stats · Badges">
      <LibGroup theme={t} title="STATS · 4 VARIAÇÕES">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <Stat theme={t} label="Alunos" value="23" delta="+2"/>
          <Stat theme={t} label="Faturamento" value="R$ 18.420" delta="+18%" tone="invert"/>
          <Stat theme={t} label="Aderência" value="84%" delta="+4%" icon={<Icon.Trend size={16} style={{ color: t.success }}/>}/>
          <Stat theme={t} label="Risco" value="3" delta="-1"/>
        </div>
      </LibGroup>

      <LibGroup theme={t} title="CARDS · TONS">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {['surface','surface2','surface3','ink'].map(tone => (
            <Card key={tone} theme={t} p={20} tone={tone}>
              <div style={{ fontSize: 11, color: tone === 'ink' ? '#ffffffaa' : t.ink3, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>TONE · {tone}</div>
              <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1, marginTop: 8 }}>Card</div>
              <div style={{ fontSize: 12, marginTop: 4, opacity: 0.7 }}>Container padrão</div>
            </Card>
          ))}
        </div>
      </LibGroup>

      <LibGroup theme={t} title="BADGES">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['neutral','accent','success','warn','danger','info','solid','invert'].map(tone => (
              <Badge key={tone} theme={t} tone={tone} size="md">{tone}</Badge>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <Badge theme={t} tone="success" size="sm">PAGO</Badge>
            <Badge theme={t} tone="warn"    size="sm">PENDENTE</Badge>
            <Badge theme={t} tone="danger"  size="sm">ATRASADO</Badge>
            <Badge theme={t} tone="accent"  size="lg" icon={<Icon.Sparkle size={12}/>}>NOVO PR</Badge>
            <Badge theme={t} tone="solid"   size="lg">PRO</Badge>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="AVATARES · INICIAIS + COR DETERMINÍSTICA">
        <Card theme={t} p={24} style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          {['Carla Mendes','Diego Marçal','Aline Bonfim','Lucas Hadad','Mariana Vasques','Bruno Tavares','Fernanda Lima','Rafael Otero','Camila Sodré','João Pedro Ramos','Isadora Klein','Marcos Vinicius'].map(n => (
            <div key={n} style={{ textAlign: 'center' }}>
              <Avatar name={n} size={48}/>
              <div style={{ fontSize: 9, color: t.ink3, marginTop: 4, fontFamily: TOKENS.font.mono }}>{n.split(' ')[0]}</div>
            </div>
          ))}
        </Card>
        <Card theme={t} p={24} style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 10 }}>
          <Avatar name="Carla Mendes" size={24}/>
          <Avatar name="Carla Mendes" size={32}/>
          <Avatar name="Carla Mendes" size={48}/>
          <Avatar name="Carla Mendes" size={64}/>
          <Avatar name="Carla Mendes" size={88}/>
          <Avatar name="Carla Mendes" size={48} square/>
        </Card>
      </LibGroup>
    </LibFrame>
  );
}

// ─── 04 · Tabela + Filtros + Paginação ───────────────────────────────────
function LibTabela({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 04" title="Tabela · Filtros · Paginação">
      <LibGroup theme={t} title="TABELA COMPLETA">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <Chip theme={t} active>Todos · 23</Chip>
            <Chip theme={t}>Ativos</Chip>
            <Chip theme={t}>Em risco · 3</Chip>
            <Chip theme={t}>Novos · 2</Chip>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Search theme={t} placeholder="Buscar nome ou e-mail" size="sm" style={{ width: 260 }}/>
            <IconButton theme={t} icon={<Icon.Filter size={14}/>} variant="outline"/>
          </div>
        </div>

        <Table theme={t} columns={[
          { key: 'aluno', label: 'Aluno', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name={r.name} size={32}/>
              <div>
                <div style={{ fontWeight: 700 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: t.ink3 }}>{r.email}</div>
              </div>
            </div>
          )},
          { key: 'plano', label: 'Plano' },
          { key: 'status', label: 'Status', render: r => {
            const m = { ativo: 'success', risco: 'danger', novo: 'info', pausado: 'warn' };
            return <Badge theme={t} tone={m[r.status]} size="sm">{r.status}</Badge>;
          }},
          { key: 'adesao', label: 'Aderência', render: r => (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1 }}><Progress theme={t} value={r.adesao} height={6} color={r.adesao < 50 ? t.danger : r.adesao < 75 ? t.warn : t.success}/></div>
              <span style={{ fontFamily: TOKENS.font.mono, fontSize: 11 }}>{r.adesao}%</span>
            </div>
          )},
          { key: 'ult', label: 'Últ. treino', render: r => r.ultimoTreino },
        ]} rows={DATA.alunos.slice(0, 6)}/>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, color: t.ink3, fontSize: 12 }}>
          <span>Mostrando 6 de 23 alunos</span>
          <div style={{ display: 'flex', gap: 4 }}>
            <IconButton theme={t} icon={<Icon.ChevronLeft size={14}/>} variant="outline" size={32}/>
            <Button theme={t} variant="primary" size="sm" style={{ minWidth: 32 }}>1</Button>
            <Button theme={t} variant="outline" size="sm" style={{ minWidth: 32 }}>2</Button>
            <Button theme={t} variant="outline" size="sm" style={{ minWidth: 32 }}>3</Button>
            <Button theme={t} variant="outline" size="sm" style={{ minWidth: 32 }}>4</Button>
            <IconButton theme={t} icon={<Icon.ChevronRight size={14}/>} variant="outline" size={32}/>
          </div>
        </div>
      </LibGroup>

      <LibGroup theme={t} title="GRÁFICOS · SPARK · BARS">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>RECEITA · ÚLT. 7 DIAS</SectionTitle>
            <Spark theme={t} data={[8,12,9,14,17,13,18]} width={400} height={80}/>
          </Card>
          <Card theme={t} p={20}>
            <SectionTitle theme={t}>FREQUÊNCIA · 12 SEMANAS</SectionTitle>
            <Bars theme={t} data={DATA.monthBars} labels={DATA.monthLabels} height={90}/>
          </Card>
        </div>
      </LibGroup>
    </LibFrame>
  );
}

// ─── 05 · Modais + Drawers + Confirmação ─────────────────────────────────
function LibModais({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 05" title="Modais · Drawers · Confirmação">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Modal default */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>MODAL · PADRÃO</div>
          <div style={{ position: 'relative', height: 380, borderRadius: t.r['2xl'], background: t.surface2, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
            <Modal theme={t} title="Excluir aluno?" subtitle="Esta ação não pode ser desfeita." width={400}
              footer={<><Button theme={t} variant="outline" size="md">Cancelar</Button><Button theme={t} variant="danger" size="md">Excluir Carla</Button></>}>
              <p>Todo o histórico de Carla Mendes — treinos, recordes, fotos e pagamentos — será permanentemente apagado.</p>
              <p style={{ marginTop: 12 }}>Para confirmar, digite <strong>CARLA MENDES</strong>.</p>
              <Input theme={t} placeholder="Nome do aluno" style={{ marginTop: 8 }}/>
            </Modal>
          </div>
        </div>

        {/* Modal sucesso */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>MODAL · NOVO RECORDE</div>
          <div style={{ position: 'relative', height: 380, borderRadius: t.r['2xl'], background: t.surface2, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
            <Modal theme={t} width={400} onClose={() => {}}>
              <div style={{ textAlign: 'center', padding: '8px 0 0' }}>
                <div style={{
                  width: 80, height: 80, borderRadius: 99,
                  background: t.accent + '20', color: t.accent,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px',
                }}><Icon.Trophy size={36}/></div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 36, lineHeight: 1, letterSpacing: '-0.02em' }}>NOVO PR!</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 72, color: t.accent, lineHeight: 1, letterSpacing: '-0.03em', marginTop: 8 }}>80<span style={{ fontSize: 24 }}>kg</span></div>
                <div style={{ fontSize: 13, color: t.ink2, marginTop: 6 }}>Supino reto · Carla Mendes · +5kg</div>
                <Button theme={t} variant="primary" size="lg" block style={{ marginTop: 18 }} iconRight={<Icon.Sparkle size={14}/>}>Compartilhar conquista</Button>
              </div>
            </Modal>
          </div>
        </div>

        {/* Drawer */}
        <div style={{ gridColumn: 'span 2' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>DRAWER · DIREITO · FILTROS</div>
          <div style={{ position: 'relative', height: 420, borderRadius: t.r['2xl'], background: t.surface2, border: `1px solid ${t.line}`, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }}/>
            <div style={{
              position: 'absolute', right: 0, top: 0, bottom: 0, width: 360,
              background: t.surface, padding: 20, display: 'flex', flexDirection: 'column', gap: 16,
              boxShadow: '-20px 0 60px -20px rgba(0,0,0,0.3)',
              borderLeft: `1px solid ${t.line}`,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'var(--display)', fontSize: 22, letterSpacing: '-0.01em' }}>FILTROS</div>
                  <div style={{ fontSize: 11, color: t.ink3 }}>3 ativos</div>
                </div>
                <IconButton theme={t} icon={<Icon.X size={16}/>} variant="ghost"/>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>STATUS</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {['Ativo','Em risco','Novo','Pausado'].map((s, i) => <Checkbox key={s} theme={t} checked={i < 2} label={s}/>)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>OBJETIVO</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {['Hipertrofia','Emagrecimento','Performance','Saúde','Reab.'].map((o, i) => <Chip key={o} theme={t} active={i < 2}>{o}</Chip>)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: t.ink3, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>ADERÊNCIA MÍN.</div>
                <Progress theme={t} value={60} height={10}/>
                <div style={{ fontSize: 11, color: t.ink3, marginTop: 4, fontFamily: TOKENS.font.mono }}>60% – 100%</div>
              </div>
              <div style={{ marginTop: 'auto', display: 'flex', gap: 8 }}>
                <Button theme={t} variant="outline" size="md" block>Limpar</Button>
                <Button theme={t} variant="primary" size="md" block>Aplicar · 12</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LibFrame>
  );
}

// ─── 06 · States · Empty · Loading · Erro ────────────────────────────────
function LibStates({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 06" title="Estados · Vazios · Loading · Erro">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>EMPTY · GENÉRICO</div>
          <EmptyState theme={t}
            icon={<Icon.Users size={22}/>}
            title="Nenhum aluno por aqui"
            body="Importe seus alunos por CSV ou adicione um por um pra começar."
            action={<Button theme={t} variant="primary" size="md" icon={<Icon.Plus size={14}/>}>Novo aluno</Button>}/>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>EMPTY · CHAT</div>
          <EmptyState theme={t}
            icon={<Icon.Chat size={22}/>}
            title="Selecione uma conversa"
            body="Suas mensagens vão aparecer aqui. Você está em dia ✅"/>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>EMPTY · TREINOS</div>
          <EmptyState theme={t}
            icon={<Icon.Dumbbell size={22}/>}
            title="Bora prescrever?"
            body="Carla ainda não tem treino. Use a biblioteca ou duplique de outro aluno."
            action={<Button theme={t} variant="primary" size="md">Criar treino</Button>}/>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>LOADING · SKELETON CARD</div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Skeleton theme={t} h={28} w="55%"/>
            <Skeleton theme={t} h={12} w="80%"/>
            <Skeleton theme={t} h={12} w="65%"/>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              <Skeleton theme={t} h={44} w={44} r={22}/>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'center' }}>
                <Skeleton theme={t} h={10} w="60%"/>
                <Skeleton theme={t} h={10} w="40%"/>
              </div>
            </div>
          </div>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>LOADING · SPINNER</div>
          <div style={{ padding: 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <Spinner size={32} color={t.accent}/>
            <div style={{ fontSize: 13, color: t.ink3 }}>Carregando seus alunos…</div>
          </div>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>ERRO · INESPERADO</div>
          <EmptyState theme={t}
            icon={<Icon.Alert size={22}/>}
            title="Algo travou aqui"
            body="Tentamos carregar e não rolou. Nossa equipe já foi notificada."
            action={<Button theme={t} variant="outline" size="md" icon={<Icon.Refresh size={14}/>}>Tentar de novo</Button>}/>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>ERRO · 404</div>
          <div style={{ padding: 40, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--display)', fontSize: 80, color: t.accent, lineHeight: 1, letterSpacing: '-0.03em' }}>404</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 24, marginTop: 6, letterSpacing: '-0.01em' }}>NÃO ENCONTRAMOS.</div>
            <div style={{ fontSize: 13, color: t.ink3, marginTop: 6 }}>Essa página sumiu — ou nunca existiu.</div>
            <Button theme={t} variant="primary" size="md" style={{ marginTop: 14 }} iconRight={<Icon.ArrowRight size={14}/>}>Voltar ao início</Button>
          </div>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>ERRO · OFFLINE</div>
          <EmptyState theme={t}
            icon={<Icon.Globe size={22}/>}
            title="Sem internet"
            body="Vamos sincronizar tudo assim que voltar a conexão."/>
        </Card>

        <Card theme={t} p={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: '8px 16px', background: t.surface2, borderBottom: `1px solid ${t.line}`, fontSize: 10, color: t.ink3, fontWeight: 700, letterSpacing: '0.08em' }}>SUCESSO</div>
          <EmptyState theme={t}
            icon={<Icon.Check2 size={22}/>}
            title="Tudo em ordem por aqui"
            body="Você está em dia com 23 alunos. Nada pendente."/>
        </Card>
      </div>
    </LibFrame>
  );
}

// ─── 07 · Toasts + Notificações ──────────────────────────────────────────
function LibToasts({ theme }) {
  const t = theme;
  return (
    <LibFrame theme={t} sub="DESIGN SYSTEM · 07" title="Toasts · Notificações">
      <LibGroup theme={t} title="TOASTS · 4 TONS">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Toast theme={t} tone="success" title="Treino enviado para Carla" body="Ela recebe a notificação agora"/>
            <Toast theme={t} tone="error"   title="Falha ao processar pagamento" body="Stripe retornou card_declined"/>
            <Toast theme={t} tone="info"    title="Sync com Stripe concluído" body="487 contas atualizadas"/>
            <Toast theme={t} tone="warn"    title="Trial do Tatiana expira em 2 dias" body="Avise a aluna ou estenda"/>
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="NOTIFICAÇÕES · COMPACTAS">
        <Card theme={t} p={24}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { i: 'Trophy', c: 'accent',  t: 'Novo recorde de Carla', d: 'Supino reto 80kg · +5kg', time: 'agora', unread: true },
              { i: 'Chat',   c: 'info',    t: 'Mensagem de Mariana',   d: '"Vou viajar semana que vem…"', time: '12 min', unread: true },
              { i: 'Money',  c: 'success', t: 'Lucas pagou a anuidade', d: 'R$ 3.200,00 · Stripe', time: '1h', unread: true },
              { i: 'Alert',  c: 'danger',  t: 'João Pedro 5 dias atrasado', d: 'R$ 540,00 · enviar lembrete', time: '2h', unread: false },
            ].map((n, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12,
                background: n.unread ? t.surface : 'transparent',
                border: `1px solid ${n.unread ? t.line : 'transparent'}`,
                borderRadius: t.r.lg, padding: 12,
              }}>
                <span style={{ width: 36, height: 36, borderRadius: 99, background: t[n.c] + '20', color: t[n.c], display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{React.createElement(Icon[n.i], { size: 18 })}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{n.t}</span>
                    <span style={{ fontSize: 11, color: t.ink3 }}>{n.time}</span>
                  </div>
                  <div style={{ fontSize: 12, color: t.ink3, marginTop: 2 }}>{n.d}</div>
                </div>
                {n.unread && <span style={{ width: 8, height: 8, borderRadius: 99, background: t.accent, marginTop: 14, flexShrink: 0 }}/>}
              </div>
            ))}
          </div>
        </Card>
      </LibGroup>

      <LibGroup theme={t} title="BANNER · IN-APP">
        <Card theme={t} p={0}>
          <div style={{
            display: 'flex', gap: 14, alignItems: 'center',
            padding: '14px 20px',
            background: t.accent + '14',
            borderLeft: `4px solid ${t.accent}`,
            borderTopLeftRadius: t.r['2xl'], borderTopRightRadius: t.r['2xl'],
          }}>
            <Icon.Sparkle size={20} style={{ color: t.accent }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Cobrança via Pix recorrente liberada!</div>
              <div style={{ fontSize: 12, color: t.ink2, marginTop: 2 }}>Agora você pode cobrar seus alunos automaticamente todo mês — sem cartão.</div>
            </div>
            <Button theme={t} variant="primary" size="sm" iconRight={<Icon.ArrowRight size={12}/>}>Configurar</Button>
            <IconButton theme={t} icon={<Icon.X size={14}/>} variant="ghost" size={28}/>
          </div>

          <div style={{
            display: 'flex', gap: 14, alignItems: 'center',
            padding: '14px 20px',
            background: t.warn + '14',
            borderLeft: `4px solid ${t.warn}`,
            borderTop: `1px solid ${t.line}`,
          }}>
            <Icon.Alert size={20} style={{ color: t.warn }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Seu trial acaba em 5 dias</div>
              <div style={{ fontSize: 12, color: t.ink2, marginTop: 2 }}>Escolha um plano para continuar usando sem interrupção.</div>
            </div>
            <Button theme={t} variant="primary" size="sm">Ver planos</Button>
          </div>

          <div style={{
            display: 'flex', gap: 14, alignItems: 'center',
            padding: '14px 20px',
            background: t.danger + '14',
            borderLeft: `4px solid ${t.danger}`,
            borderTop: `1px solid ${t.line}`,
            borderBottomLeftRadius: t.r['2xl'], borderBottomRightRadius: t.r['2xl'],
          }}>
            <Icon.Alert size={20} style={{ color: t.danger }}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.ink }}>Falha no pagamento</div>
              <div style={{ fontSize: 12, color: t.ink2, marginTop: 2 }}>Não conseguimos cobrar seu cartão. Atualize antes de 14/mai pra não suspender.</div>
            </div>
            <Button theme={t} variant="danger" size="sm">Atualizar cartão</Button>
          </div>
        </Card>
      </LibGroup>
    </LibFrame>
  );
}

Object.assign(window, {
  LibFrame, LibGroup, LibTokens, LibButtons, LibCards, LibTabela, LibModais, LibStates, LibToasts,
});
