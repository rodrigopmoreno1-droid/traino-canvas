// Traino — Authentication screens (Login pro/aluno/admin, Cadastro, Recover, Confirm, Convite, First access)

function AuthShell({ theme, children, role = 'professor', subtitle, hero }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink,
      fontFamily: TOKENS.font.body,
      display: 'flex', flexDirection: 'column',
      padding: '32px 24px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Top */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TrainoLogo theme={t} size={20}/>
        <Badge theme={t} tone="solid" size="md">{role.toUpperCase()}</Badge>
      </div>

      {/* Hero */}
      {hero && (
        <div style={{ marginTop: 24, marginBottom: 8 }}>
          {hero}
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 6 }}>
        {children}
      </div>

      {subtitle && (
        <div style={{ textAlign: 'center', fontSize: 12, color: t.ink3, marginTop: 'auto', paddingTop: 16 }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

function AuthLoginPro({ theme }) {
  const t = theme;
  return (
    <AuthShell theme={t} role="professor"
      subtitle={<span>É aluno? <a style={{ color: t.accent, fontWeight: 600 }}>Acesse pelo app</a></span>}>
      <h1 style={{
        margin: '0 0 8px', fontFamily: 'var(--display)',
        fontSize: 56, lineHeight: 0.92, letterSpacing: '-0.03em', textTransform: 'uppercase',
      }}>Bem-vindo de volta, <span style={{ color: t.accent }}>coach.</span></h1>
      <p style={{ margin: '0 0 28px', fontSize: 14, color: t.ink3 }}>Entre para acessar sua carteira e operar o dia.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input theme={t} label="E-mail" placeholder="você@traino.com" icon={<Icon.Mail size={16}/>} value="renata.lacerda@traino.com" size="lg"/>
        <Input theme={t} label="Senha" type="password" placeholder="••••••••" icon={<Icon.Lock size={16}/>} iconRight={<Icon.Eye size={16}/>} value="••••••••" size="lg"/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
          <Checkbox theme={t} checked label="Manter conectado"/>
          <a style={{ fontSize: 13, color: t.accent, fontWeight: 600 }}>Esqueci a senha</a>
        </div>
        <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Entrar</Button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '28px 0 16px' }}>
        <Divider theme={t} style={{ flex: 1 }}/>
        <span style={{ fontSize: 11, color: t.ink3, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>ou continue com</span>
        <Divider theme={t} style={{ flex: 1 }}/>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <Button theme={t} variant="outline" size="md">Google</Button>
        <Button theme={t} variant="outline" size="md">Apple</Button>
      </div>

      <p style={{ marginTop: 24, fontSize: 13, color: t.ink3, textAlign: 'center' }}>
        Novo na Traino? <a style={{ color: t.accent, fontWeight: 600 }}>Crie sua conta</a>
      </p>
    </AuthShell>
  );
}

function AuthLoginAluno({ theme }) {
  const t = theme;
  // dark aesthetic, more energetic for athlete-side
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink,
      fontFamily: TOKENS.font.body,
      display: 'flex', flexDirection: 'column',
      padding: '32px 24px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* athletic shape */}
      <div style={{
        position: 'absolute', top: -100, right: -120,
        width: 360, height: 360, borderRadius: 999,
        background: t.accent, opacity: 0.18, filter: 'blur(40px)',
      }}/>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TrainoLogo theme={t} size={20}/>
        <Badge theme={t} tone="accent" size="md">ALUNO</Badge>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div style={{
          fontFamily: 'var(--display)', fontSize: 14, color: t.accent,
          letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12,
        }}>Hoje é dia de treino.</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 72, lineHeight: 0.88, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
          Bora<br/>treinar.
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 36 }}>
          <Input theme={t} label="E-mail ou telefone" placeholder="seu@email.com" icon={<Icon.Mail size={16}/>} value="carla.mendes@gmail.com" size="lg"/>
          <Input theme={t} label="Senha" type="password" placeholder="••••••••" icon={<Icon.Lock size={16}/>} iconRight={<Icon.Eye size={16}/>} value="••••••" size="lg"/>
          <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>} style={{ marginTop: 8 }}>Entrar e treinar</Button>
          <a style={{ fontSize: 13, color: t.ink3, textAlign: 'center', marginTop: 4 }}>Esqueci a senha</a>
        </div>
      </div>

      <div style={{ textAlign: 'center', fontSize: 12, color: t.ink3, paddingTop: 16 }}>
        Recebeu um convite do seu personal? <a style={{ color: t.accent, fontWeight: 600 }}>Abrir convite</a>
      </div>
    </div>
  );
}

function AuthLoginAdmin({ theme }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink,
      fontFamily: TOKENS.font.mono,
      display: 'flex', flexDirection: 'column',
      padding: '32px 24px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <TrainoLogo theme={t} size={20}/>
        <Badge theme={t} tone="danger" size="md">RESTRITO · ADMIN</Badge>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4 }}>
        <div style={{ fontFamily: TOKENS.font.mono, fontSize: 11, color: t.danger, marginBottom: 12 }}>// admin.traino.internal</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.9, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
          Acesso<br/>restrito.
        </h1>
        <p style={{ margin: '12px 0 28px', fontSize: 13, color: t.ink3 }}>Suas ações ficarão registradas em auditoria com IP, dispositivo e janela.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input theme={t} label="E-mail corporativo" placeholder="@traino.com.br" icon={<Icon.Mail size={16}/>} value="admin@traino.com.br" size="lg"/>
          <Input theme={t} label="Senha" type="password" icon={<Icon.Lock size={16}/>} iconRight={<Icon.Eye size={16}/>} value="••••••••••" size="lg"/>
          <Input theme={t} label="Código MFA (Authy)" placeholder="6 dígitos" icon={<Icon.Shield size={16}/>} value="847 213" size="lg"/>
          <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Autenticar</Button>
        </div>

        <div style={{ marginTop: 24, padding: 14, background: t.surface2, borderRadius: t.r.lg, border: `1px solid ${t.line}`, fontSize: 12, color: t.ink3, lineHeight: 1.5 }}>
          <Icon.Alert size={14} style={{ color: t.warn, marginRight: 6, verticalAlign: 'middle' }}/>
          Tentativas de acesso indevido são bloqueadas após 3 falhas e notificadas ao time de segurança.
        </div>
      </div>
    </div>
  );
}

function AuthCadastro({ theme }) {
  const t = theme;
  return (
    <AuthShell theme={t} role="cadastro"
      subtitle={<span>Já tem conta? <a style={{ color: t.accent, fontWeight: 600 }}>Entrar</a></span>}>
      <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.92, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
        Crie sua conta<br/>e teste por <span style={{ color: t.accent }}>14 dias.</span>
      </h1>
      <p style={{ margin: '0 0 28px', fontSize: 14, color: t.ink3 }}>Sem cartão. Setup em 5 minutos.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Input theme={t} label="Nome completo" placeholder="Como aparece no CREF" value="Renata Lacerda" size="lg"/>
        <Input theme={t} label="E-mail" type="email" placeholder="você@email.com" icon={<Icon.Mail size={16}/>} value="renata@email.com" size="lg"/>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 10 }}>
          <Input theme={t} label="CREF" placeholder="012345-G/SP" value="012345-G/SP" size="lg"/>
          <Input theme={t} label="Celular" placeholder="(11) 9 0000-0000" value="(11) 9 8888-7777" size="lg"/>
        </div>
        <Input theme={t} label="Senha" type="password" placeholder="Mín. 8 caracteres" icon={<Icon.Lock size={16}/>} value="•••••••••" size="lg"/>
        <Checkbox theme={t} checked label="Aceito os termos e a política de privacidade"/>
        <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>} style={{ marginTop: 6 }}>Começar trial grátis</Button>
      </div>
    </AuthShell>
  );
}

function AuthRecover({ theme }) {
  const t = theme;
  return (
    <AuthShell theme={t} role="recuperação"
      subtitle={<a style={{ color: t.accent, fontWeight: 600 }}>← Voltar para o login</a>}>
      <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--display)', fontSize: 56, lineHeight: 0.92, letterSpacing: '-0.03em', textTransform: 'uppercase' }}>
        Esqueceu<br/>a senha?
      </h1>
      <p style={{ margin: '0 0 28px', fontSize: 14, color: t.ink3, lineHeight: 1.5 }}>
        Digite o e-mail da sua conta. Vamos enviar um link seguro pra você criar uma nova senha. O link expira em 30 minutos.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Input theme={t} label="E-mail da conta" type="email" placeholder="você@email.com" icon={<Icon.Mail size={16}/>} size="lg"/>
        <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Enviar link</Button>
      </div>
      <div style={{
        marginTop: 28, padding: 16,
        background: t.surface2, borderRadius: t.r.lg,
        border: `1px solid ${t.line}`,
        display: 'flex', gap: 12, alignItems: 'start',
      }}>
        <Icon.Info size={18} style={{ color: t.info, flexShrink: 0, marginTop: 2 }}/>
        <div style={{ fontSize: 13, color: t.ink3, lineHeight: 1.5 }}>
          <div style={{ color: t.ink, fontWeight: 600, fontSize: 13 }}>Não está recebendo?</div>
          Confira a pasta de spam, ou <a style={{ color: t.accent, fontWeight: 600 }}>fale com o suporte</a>.
        </div>
      </div>
    </AuthShell>
  );
}

function AuthConfirm({ theme }) {
  const t = theme;
  return (
    <AuthShell theme={t} role="confirmar e-mail"
      subtitle={<a style={{ color: t.accent, fontWeight: 600 }}>Reenviar código</a>}>
      <div style={{ textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 99,
          background: t.accent + '20', color: t.accent,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 24,
        }}>
          <Icon.Mail size={36}/>
        </div>
        <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--display)', fontSize: 44, lineHeight: 0.95, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Confira seu e-mail.
        </h1>
        <p style={{ margin: '0 0 28px', fontSize: 14, color: t.ink3, lineHeight: 1.5 }}>
          Mandamos um código de 6 dígitos para<br/>
          <strong style={{ color: t.ink }}>renata@email.com</strong>
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 28 }}>
          {['4','7','2','9','1','5'].map((d, i) => (
            <span key={i} style={{
              width: 44, height: 56,
              background: t.surface, border: `1px solid ${i < 5 ? t.line2 : t.accent}`,
              borderRadius: t.r.md,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--display)', fontSize: 28, color: t.ink,
            }}>{i < 5 ? d : ''}</span>
          ))}
        </div>
        <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Confirmar</Button>
        <div style={{ marginTop: 14, fontSize: 12, color: t.ink3 }}>Reenviar em <span style={{ fontFamily: TOKENS.font.mono }}>00:45</span></div>
      </div>
    </AuthShell>
  );
}

function AuthConvite({ theme }) {
  const t = theme;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: t.bg, color: t.ink, fontFamily: TOKENS.font.body,
      display: 'flex', flexDirection: 'column', padding: '32px 24px',
    }}>
      <TrainoLogo theme={t} size={20}/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Coach card */}
        <div style={{
          background: t.chipBg, color: t.chipInk, borderRadius: t.r['2xl'],
          padding: 24, display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24,
        }}>
          <Avatar name="Renata Lacerda" size={64} ring="#ffffff20"/>
          <div>
            <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>SEU NOVO PERSONAL</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em', marginTop: 4 }}>RENATA LACERDA</div>
            <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>CREF 012345-G/SP · São Paulo</div>
          </div>
        </div>

        <h1 style={{ margin: '0 0 8px', fontFamily: 'var(--display)', fontSize: 44, lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Você foi convidado.<br/>Crie seu acesso.
        </h1>
        <p style={{ margin: '0 0 24px', fontSize: 14, color: t.ink3, lineHeight: 1.5 }}>
          Carla, sua conta no app do aluno vai ficar conectada com a Renata.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input theme={t} label="Seu e-mail" value="carla.mendes@gmail.com" icon={<Icon.Mail size={16}/>} size="lg"/>
          <Input theme={t} label="Crie uma senha" type="password" icon={<Icon.Lock size={16}/>} placeholder="Mín. 8 caracteres" size="lg"/>
          <Checkbox theme={t} checked label="Aceito os termos do aluno"/>
          <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>} style={{ marginTop: 8 }}>Aceitar e treinar</Button>
        </div>
      </div>
    </div>
  );
}

function AuthFirst({ theme }) {
  const t = theme;
  const [step] = [2];
  return (
    <div style={{
      width: '100%', height: '100%', background: t.bg, color: t.ink, fontFamily: TOKENS.font.body,
      display: 'flex', flexDirection: 'column', padding: '32px 24px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a style={{ color: t.ink3, fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Icon.ChevronLeft size={14}/> Voltar
        </a>
        <span style={{ fontSize: 12, color: t.ink3, fontFamily: TOKENS.font.mono }}>2 / 4</span>
      </div>
      <div style={{ marginTop: 16, height: 4, background: t.surface3, borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: '50%', height: '100%', background: t.accent, borderRadius: 99 }}/>
      </div>

      <div style={{ flex: 1, marginTop: 32 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: t.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>PRIMEIRO ACESSO</div>
        <h1 style={{ margin: 0, fontFamily: 'var(--display)', fontSize: 48, lineHeight: 0.92, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          Qual o seu foco<br/>nos próximos 3 meses?
        </h1>
        <p style={{ margin: '12px 0 24px', fontSize: 13.5, color: t.ink3, lineHeight: 1.5 }}>Sua coach Renata vai usar isso pra montar o melhor plano pra você. Pode mudar depois.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { i: 'Trend', t: 'Hipertrofia', d: 'Ganhar massa muscular', selected: true },
            { i: 'Fire', t: 'Emagrecimento', d: 'Reduzir % de gordura', selected: false },
            { i: 'Bolt', t: 'Performance', d: 'Atlético, condicionamento', selected: false },
            { i: 'Heart', t: 'Saúde', d: 'Qualidade de vida, bem-estar', selected: false },
            { i: 'Target', t: 'Reabilitação', d: 'Pós-cirurgia ou lesão', selected: false },
          ].map(opt => (
            <button key={opt.t} style={{
              background: opt.selected ? t.chipBg : t.surface,
              color: opt.selected ? t.chipInk : t.ink,
              border: `1px solid ${opt.selected ? 'transparent' : t.line}`,
              borderRadius: t.r.xl, padding: '14px 16px',
              display: 'flex', alignItems: 'center', gap: 14,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <span style={{
                width: 40, height: 40, borderRadius: t.r.full,
                background: opt.selected ? t.accent : t.surface2,
                color: opt.selected ? t.accentInk : t.ink3,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{React.createElement(Icon[opt.i], { size: 18 })}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{opt.t}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>{opt.d}</div>
              </div>
              {opt.selected && <Icon.Check size={18} style={{ color: t.accent }}/>}
            </button>
          ))}
        </div>
      </div>

      <Button theme={t} variant="primary" size="lg" block iconRight={<Icon.ArrowRight size={16}/>}>Continuar</Button>
    </div>
  );
}

Object.assign(window, {
  AuthShell, AuthLoginPro, AuthLoginAluno, AuthLoginAdmin,
  AuthCadastro, AuthRecover, AuthConfirm, AuthConvite, AuthFirst,
});
