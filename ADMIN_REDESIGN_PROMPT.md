# Prompt completo — Redesenho do Painel Admin Trae/Trinum

> Este prompt é o briefing oficial pra redesenhar **todo o painel admin** da Trae/Trinum. Foi derivado da auditoria em `ADMIN_AUDIT_REPORT.md` (2026-05-21) e cobre 100% das telas existentes + as que estão faltando + identidade visual + estados + regras de produto.
>
> Use este documento como entrada única pra um design agent (Cloud Design, Claude em modo design, Figma Make, etc). Cada seção é auto-contida; pode ser usado como referência durante todo o redesign.

---

## 0. TL;DR pra quem só tem 30 segundos

- **O quê**: redesenhar todo o painel admin da Trae/Trinum (`/admin/dashboard/*`).
- **Por quê**: cobertura operacional ampla mas (1) financeiro fragmentado, (2) sem fluxo de revisão bancária, (3) inconsistência visual (3 padrões coexistindo), (4) admin é dark-only, (5) navegação tem itens fora do menu e redirects sem contexto.
- **Resultado esperado**: identidade visual única (light + dark), navegação coerente, **central financeira completa** professor↔aluno, fila de **revisão de conta bancária**, **logs centralizados**, **planos com features granulares** e **notificações** com status real por canal (push/email/WhatsApp).
- **Tela de meta**: 27 telas (12 existentes redesenhadas + 15 novas), todas responsivas, todas com dark/light.

---

## 1. Contexto do produto

A Trae/Trinum é um marketplace SaaS entre **personal trainers** (vendedores) e **alunos** (compradores). O painel admin atende **3 papéis internos**:

| Papel | O que faz |
|---|---|
| **Admin Geral** | Tudo: financeiro, planos, suporte, usuários, QA, auditoria |
| **Suporte** | Tickets, alunos, professores (sem mexer em billing/plans/QA) |
| **Financeiro** | Cobranças, pagamentos, repasses, revisão bancária, planos (não mexe em conteúdo/suporte) |

Stack atual: Next.js App Router · tRPC · Prisma · Stripe Connect Express · APNs push · webhooks Stripe. O design vai ser implementado em cima da stack existente.

---

## 2. Identidade visual (canônica)

Toda tela admin deve usar **os mesmos tokens**. Hoje há 3 padrões coexistindo no código (`/admin` legado, dashboard novo com hardcodes antigos, e dashboard novo com tokens corretos). O redesign deve **forçar 1 único padrão** e eliminar hardcodes.

### 2.1 Paleta — tema escuro (default)

```
--bg              #0e0d0a   /* fundo principal */
--bg-elev         #17150f   /* cards, painéis */
--bg-sunken       #08070504 /* recuado, headers de tabela */
--surface         #1f1c14   /* superfície elevada (modais, popovers) */
--surface-hover   #2a2619

--ink             #fdfaf1   /* texto principal */
--ink-2           #dcd5c2   /* texto secundário */
--ink-3           #a39880   /* texto terciário, labels */
--ink-4           #6f6750   /* placeholder, disabled */
--line            #2f2b1f   /* divisores, bordas */
--line-strong     #403a29

--accent          #E11D48   /* vermelho Trae — ações primárias */
--accent-deep     #9F1239
--accent-soft     rgba(225,29,72,0.12)

--success         #3ECF8E
--warn            #F59E0B
--danger          #F87171
--info            #60A5FA
```

### 2.2 Paleta — tema claro (NOVO, é requisito do redesign)

```
--bg              #f4f0e8   /* fundo principal — bege quente, mesma família */
--bg-elev         #ffffff
--bg-sunken       #ece6d7
--surface         #faf6ee

--ink             #15140f
--ink-2           #3a3528
--ink-3           #7a715f
--ink-4           #a39880
--line            #e0d9c8
--line-strong     #cdc4ae

--accent          #E11D48   /* mesma cor; alguns hovers escurecem pra acent-deep */
--accent-soft     rgba(225,29,72,0.08)

--success         #0E8A5A
--warn            #D97706
--danger          #B91C1C
--info            #1E40AF
```

> **Regra**: nunca usar `#0D0D0F`, `#F2F2F2`, `#E01936`, `#141417` (todos hardcodes legados que devem ser eliminados durante o redesign).

### 2.3 Tipografia

- **Display**: `Anton` — só em hero titles e KPIs gigantes
- **Body / UI**: `Inter Tight` — tudo o que é interface
- **Mono / Caption**: `JetBrains Mono` — labels eyebrow, valores monetários, IDs, timestamps

Escala (sempre usar tabular numerals em números financeiros):

| Token | Tamanho | Uso |
|---|---|---|
| `display-xl` | 56px Anton | KPIs hero (Receita do mês) |
| `display-lg` | 40px Anton | Page titles, KPIs de card |
| `display-md` | 28px Anton | Section heroes |
| `text-xl` | 18px Inter 600 | Card titles |
| `text-lg` | 16px Inter 500 | Body large |
| `text-md` | 14px Inter 400 | Body padrão |
| `text-sm` | 13px Inter 500 | Tabelas, inputs |
| `text-xs` | 12px Inter 500 | Help text |
| `mono-md` | 12px JBM 500 | Valores R$, IDs |
| `mono-sm` | 11px JBM 700 letter-spacing 0.08em uppercase | Eyebrows, labels de tabela |

### 2.4 Raios + espaçamento

- Raios: `sm=8`, `md=12`, `lg=16`, `xl=20`, `2xl=28`, `full=999`
- Espaçamento (px): `4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 96`
- Botões: altura `32 / 40 / 48 / 56` (xs/sm/md/lg)
- Touch targets ≥ 44px em mobile

### 2.5 Sombras

```
--shadow-card     0 8px 24px -8px rgba(0,0,0,0.18)
--shadow-modal    0 30px 80px -20px rgba(0,0,0,0.35)
--shadow-accent   0 18px 40px -18px rgba(225,29,72,0.5)
```

No tema claro, reduzir alpha pra 60% dos valores.

### 2.6 Iconografia

Set único, baseado no que já existe em `traino/icons.jsx`. Stroke 1.7, round caps, 24×24 viewport, `currentColor`. Quando precisar de ícones novos (ex: gateway, webhook, refund), criar **dentro do mesmo set** — nunca importar de outra biblioteca.

---

## 3. Navegação consolidada

A sidebar atual tem itens fora do menu, redirects sem contexto, e mistura PT/EN ("Billing"). O redesign deve **resolver isso** com a estrutura abaixo.

### 3.1 Sidebar (desktop ≥ 1024px) — 240px fixa

Agrupada por domínio. Cada item mostra ícone + label + badge opcional. Item ativo: fundo `--surface`, borda esquerda 2px `--accent`, label `--ink` 600.

```
TRAE                                    [admin]
─────────────────────────────────────
VISÃO GERAL
  ● Painel                          (Home icon)
  ● Atividade · ao vivo             (Activity icon — substitui o "Atividade em tempo real")

OPERAÇÃO
  ● Professores                     (Users)         [487]
  ● Alunos                          (User)
  ● Leads                           (Target)
  ● Suporte                         (Chat)          [12]

FINANCEIRO                          ◀ NOVA SEÇÃO INTEIRA
  ● Visão financeira                (Money)
  ● Cobranças                       (Doc)
  ● Pagamentos                      (Card)
  ● Transações                      (Refresh)
  ● Repasses                        (Bolt)
  ● Inadimplentes                   (Alert)         [6]
  ● Contas bancárias                (Bank)          [3]   ◀ fila de revisão
  ● Assinaturas Trae                (Tag)                 ◀ ex-"Billing" (assinatura do prof)
  ● Webhooks & Gateway              (Stripe)              ◀ status + logs

PRODUTO
  ● Exercícios                      (Dumbbell)
  ● XP & Streak                     (Bolt)
  ● Planos & Features               (Pin)                 ◀ planos + permissões granulares

CRESCIMENTO
  ● Marketing                       (Megaphone)
  ● Banners                         (Image)
  ● Eventos automáticos             (Sparkle)

COMUNICAÇÃO
  ● Notificações                    (Bell)                ◀ TIRAR de fora do menu
  ● Logs de envio                   (Doc)                 ◀ histórico push/email/WhatsApp
  ● Canais & WhatsApp               (Whatsapp)            ◀ status conectado/desconectado

SISTEMA
  ● Usuários & Permissões           (Shield)
  ● Auditoria                       (Audit)
  ● Logs do sistema                 (Activity)            ◀ logs financeiros + erros
  ● QA & Utilitários                (Tool)
  ● Configurações                   (Settings)            ◀ NOVA
─────────────────────────────────────
Carla D.                            [admin ▾]
```

### 3.2 Topbar (62px)

```
[≡] [breadcrumbs · Operação / Professores / Lucas Hadad]    [⌘K search] [🔔 7] [Avatar ▾]
```

- Breadcrumbs sempre presentes (substitui a saudação "Bom dia").
- `⌘K` abre command palette global (jump to coach, charge, payout, etc).
- Badge no sino com **3 categorias**: alertas críticos (vermelho), pendências admin (amarelo), info (azul).
- Avatar dropdown: "Trocar para suporte/financeiro" (RBAC switcher), "Toggle tema", "Sair".

### 3.3 Bottom nav (mobile < 768px)

Apenas 5 itens fixos: **Painel · Operação · Financeiro · Comunicação · Mais**. O "Mais" abre drawer com tudo o resto. Bottom nav usa ícones `currentColor`, sem label exceto no item ativo.

### 3.4 Tablet (768-1023px)

Sidebar colapsa pra rail de 64px (só ícones + tooltip). Conteúdo ganha 176px.

### 3.5 Decisões sobre rotas redundantes

| Rota atual | Decisão |
|---|---|
| `/admin` (legado) | **Remover** — redirect 301 pra `/admin/dashboard` |
| `/admin/dashboard/subscriptions` | Vira tab dentro de **Professores** ("Assinatura") |
| `/admin/dashboard/trials` | Vira tab dentro de **Professores** ("Trial & tolerância") |
| `/admin/dashboard/banners` | Vira tab dentro de **Marketing** |
| `/admin/dashboard/events` | Vira tab dentro de **Marketing** |
| `/admin/dashboard/billing` | Vira **Financeiro · Assinaturas Trae** (deixa claro: invoice da assinatura do PROFESSOR à Trae) |

---

## 4. Mapa completo de telas

Total: **27 telas** (12 existentes redesenhadas + 15 novas). Cada uma deve ter: dark + light + responsivo + estados (vazio, loading, erro, sem permissão).

### 4.1 Visão Geral

#### 🔄 4.1.1 Painel (redesenho)
Rota: `/admin/dashboard`
**Hero**: 4 KPIs grandes — Receita do mês · Pagamentos hoje · Pendentes · Pagamentos com falha 24h.
**Linhas abaixo**:
- 2 cards lado a lado: gráfico de receita (90 dias, com 2 séries: assinatura Trae + gateway aluno) + cards de "Ações recomendadas" (X cobranças pra revisar, Y contas pendentes, Z webhooks com falha).
- Tabela compacta: **Últimas atividades** (cobrança paga, payout em trânsito, conta aprovada, webhook reprocessado).
- Cards de saúde: **MRR** (assinatura) · **GMV** (gateway aluno) · **Churn 30d** · **Inadimplência %**.

**Nota produto**: o admin atual mistura "receita" sem separar **MRR da plataforma** (assinatura do coach) de **GMV** (volume bruto transacionado entre coach e aluno). Separar é prioridade.

#### 🆕 4.1.2 Atividade · ao vivo (nova)
Rota: `/admin/dashboard/activity`
Stream em tempo real (SSE ou polling 5s) de eventos: novos cadastros, pagamentos, falhas, novos leads, contas aprovadas. Filtros: por tipo + por papel emissor. Útil pro time de ops.

---

### 4.2 Operação

#### 🔄 4.2.1 Professores (redesenho)
Rota: `/admin/dashboard/coaches`
A tela atual já é complexa e robusta. Redesenho mantém estrutura mas:
- Move filtros "quick" pra chips no topo (Em trial · Inadimplentes · Em risco · Novos 30d · Gateway com erro).
- Drawer de detalhe vira **página com tabs** (URL própria): `Visão · Assinatura · Trial · Alunos · Pagamentos · Repasses · Conta bancária · Logs · Suporte · Ações críticas`.
- Painel "Conta de recebimentos" sai do drawer e vira tab **Conta bancária** com TODO o detalhe (status, dados mascarados, histórico, ações aprovar/reprovar).
- Coluna "Status gateway" na lista: `Ativa / Pendente review / Pendente Stripe / Restrito / Erro`.

#### 🔄 4.2.2 Alunos (redesenho)
Rota: `/admin/dashboard/students`
- Lista mais densa, com coluna "Inadimplente" (derivada de `charges.status=overdue`).
- Drawer de detalhe vira página com tabs: `Visão · Cobranças · Pagamentos · Atividade · Suporte`.
- Filtros: `Todos · Ativos · Inadimplentes · Em transferência · Sem coach · Suspensos`.

#### 🔄 4.2.3 Leads (redesenho)
Rota: `/admin/dashboard/leads`
- Mantém pipeline + lista + insights, mas unifica visual (modal de detalhe vira side-drawer).
- Adicionar **kanban view** (3 colunas: Novo · Em conversa · Convertido/Perdido).
- Filtros: origem (landing/marketing/indicação) · status · valor potencial.

#### 🔄 4.2.4 Suporte (redesenho)
Rota: `/admin/dashboard/support`
Inbox de tickets. Mantém 3 colunas (lista, conversa, contexto) mas:
- Coluna direita ganha **dados financeiros do usuário** (última cobrança, plano, inadimplência) — útil pro time pra dar contexto sem trocar de aba.
- Tags coloridas: `Pagamento` `Conta bancária` `Bug` `Conteúdo` `Recurso`.
- "Atribuir a" + SLA visível.

---

### 4.3 Financeiro (NOVA SEÇÃO COMPLETA — 9 telas)

Hoje há **backend pra tudo** (charges, transactions, payouts, financial_events, webhooks) mas **zero tela admin** consolidada. Esta seção é o coração do redesign.

#### 🆕 4.3.1 Visão financeira
Rota: `/admin/dashboard/finance`
Dashboard financeiro consolidado. **Não confundir com Painel geral.**
- 6 KPIs hero: **MRR · GMV (cobranças alunos) · Taxa recebida pela Trae · Próximos payouts · Inadimplência % · Saldo de provisão**.
- Gráfico 12 meses com toggle MRR/GMV/Net.
- Tabela: top 10 coaches por GMV.
- Card: "Alertas críticos" (webhooks com falha > 1h, payouts failed, contas em erro).

#### 🆕 4.3.2 Cobranças
Rota: `/admin/dashboard/finance/charges`
Tabela todas as cobranças professor→aluno (`charges`). Colunas: Coach · Aluno · Valor · Vencimento · Método · Status · Recibo. Filtros: status, coach, aluno (autocomplete), período. **Ações admin**: cancelar cobrança, marcar como paga manualmente (com motivo obrigatório, vai pra auditoria), reembolsar.

#### 🆕 4.3.3 Pagamentos
Rota: `/admin/dashboard/finance/payments`
Foco: **pagamentos efetuados** (cobranças `paid`). Mostra histórico + filtros agressivos: por método (Pix/cartão/débito), por status, por coach, por aluno, por valor. Exporta CSV.

#### 🆕 4.3.4 Transações
Rota: `/admin/dashboard/finance/transactions`
Foco financeiro técnico: cada transaction com **breakdown**: gross · platform_fee (Trae) · provider_fee (Stripe) · net (pro coach). Ações: reembolsar, ver no Stripe Dashboard, reprocessar webhook se inconsistente.

#### 🆕 4.3.5 Repasses
Rota: `/admin/dashboard/finance/payouts`
Lista `payouts` (Stripe → banco do coach). Colunas: Data prevista · Coach · Valor · Status · Banco destino · Stripe payout_id. Filtros: status, coach, período. **Ações**: investigar `failed` (mostra `failure_message`), reprocessar (botão direto pro Stripe).

#### 🆕 4.3.6 Inadimplentes
Rota: `/admin/dashboard/finance/overdue`
Lista alunos em atraso, agrupada por coach. Colunas: Aluno · Coach · Valor em atraso · Dias atrasado · Última cobrança enviada · Régua atual (D+1/D+3/D+7/D+15). **Ações**: forçar próximo passo da régua, enviar lembrete custom, marcar como perdoado, suspender acesso (futuro).

#### 🆕 4.3.7 Contas bancárias (FILA DE REVISÃO)
Rota: `/admin/dashboard/finance/bank-accounts`
**Esta é uma das telas mais críticas do redesign.** Hoje professores cadastram dados bancários e ficam em `pending_verification` para sempre — não há admin pra revisar.

**Layout**: 2 colunas.
- Esquerda: lista de contas a revisar com chips de filtro (`Pendente review · Em verificação Stripe · Aprovadas · Reprovadas · Com erro · Restritas`). Cada item: avatar coach, nome, status, há quanto tempo, valor potencial mensal estimado.
- Direita: painel de detalhe da conta selecionada.

**Painel de detalhe** mostra:
- Cabeçalho: nome + CREF + status atual + chips (Stripe id, criado em, última atualização).
- **Dados bancários (mascarados por default, com toggle "revelar" que vai pra auditoria):**
  - Titular, CPF/CNPJ, banco, agência, conta (mostrar last4 + opção revelar full).
  - Tipo de conta, business type.
- **Documentação Stripe**: cada documento com status (verified/pending/rejected/uploaded).
- **Histórico de alterações** (timeline): "Conta cadastrada", "Documento enviado", "Stripe rejeitou X", "Admin aprovou", etc.
- **Volume estimado**: GMV mensal projetado, número de alunos ativos.
- **Ações admin** (footer):
  - `Aprovar manualmente` — exige motivo curto + confirmação. Muda status pra `approved`, dispara notificação ao coach, gera auditoria.
  - `Reprovar` — exige motivo obrigatório (categorizado: Documento ilegível · CPF divergente · Conta de terceiro · Fraude suspeita · Outro). Notifica coach com motivo.
  - `Pedir mais documentos` — campo textarea, vira notificação ao coach.
  - `Forçar refresh do Stripe` (sincroniza status).

**Estados especiais**:
- Lista vazia: "Tudo em dia — nenhuma conta esperando revisão" + ilustração.
- Conta com status `error`: card vermelho no topo do detalhe explicando o erro do Stripe + ação "Recriar conta".

**Nota produto**: hoje o flow `savePaymentAccountInfo` salva dados em `requirementsDue` como JSON. Em paralelo ao redesign, **modelar tabela própria** (ver `FINANCE_BACKEND_TODO.md`). O design deve assumir já o shape novo.

#### 🔄 4.3.8 Assinaturas Trae (redesenho de Billing)
Rota: `/admin/dashboard/finance/subscriptions`
A "Billing" atual cobre só isso: faturas que a TRAE cobra dos PROFESSORES (assinatura do plano START/PRO/ELITE).
- Renomear pra "Assinaturas Trae" deixa claro que NÃO é o financeiro coach↔aluno.
- KPIs: MRR · Churn · Inadimplência (assinatura) · Próximas renovações 7d.
- Tabela invoices. Ações: marcar como paga, refund, reset billing, conceder grace.

#### 🆕 4.3.9 Webhooks & Gateway
Rota: `/admin/dashboard/finance/webhooks`
Tela de observabilidade do gateway. 2 abas:
- **Status**: Stripe conectado? Última webhook recebido? Taxa de falha 24h? `account.updated` chegando? Webhook secret rotacionado quando?
- **Logs** (tabela): cada `webhookEvents` com type, account, processed (✅/❌), payload (JSON expandível), tempo de processamento. **Ações**: reprocessar manualmente, marcar como ignorado, abrir no Stripe Dashboard.

---

### 4.4 Produto

#### 🔄 4.4.1 Exercícios (redesenho leve)
Rota: `/admin/dashboard/exercises`
CRUD existente mantido. Pequenos ajustes: filtro por grupo muscular como sidebar esquerda, biblioteca de vídeos como grid de thumbs com preview hover.

#### 🔄 4.4.2 XP & Streak (redesenho leve)
Rota: `/admin/dashboard/xp`
Mantém regras + níveis. Adicionar **simulador**: "se aluno X fez Y treinos, ganha Z XP" — útil pra debug.

#### 🆕 4.4.3 Planos & Features (substitui /plans)
Rota: `/admin/dashboard/plans`
Reformula a tela de planos atual em algo bem mais poderoso. **Layout**: matriz.
- Linhas: features (Cobrança automática · WhatsApp · Financeiro avançado · Múltiplos coaches · API · Domínio próprio · ...).
- Colunas: planos (Start · Pro · Elite · Custom).
- Células: ✓ / × / "até N" / "ilimitado".
- Editável inline (admin clica em célula → muda).

**Painel lateral**: ao selecionar plano, mostra:
- Preço · Stripe price_id · ciclo · trial · status (ativo/oculto).
- **Limites**: max_alunos, max_invites, storage.
- **Toggles**:
  - `Cobrança automática habilitada`
  - `WhatsApp automático` (precisa canal conectado pro coach)
  - `Financeiro avançado` (gera extrato detalhado, projeções)
  - `Múltiplos professores na conta`

**NOVO subseção: Override por professor**
Lista de coaches com features liberadas manualmente além do plano deles. Útil pra dar feature pra parceiro / beta tester sem mudar de plano. Ações: liberar feature X pro coach Y por N dias, remover override.

---

### 4.5 Crescimento

#### 🔄 4.5.1 Marketing (redesenho)
Rota: `/admin/dashboard/marketing`
3 tabs: **Push imediato · Eventos automáticos · Banners**. Mantém estrutura atual, normaliza visual, adiciona preview ao vivo do push/banner no painel lateral.

---

### 4.6 Comunicação (NOVA SEÇÃO)

#### 🔄 4.6.1 Notificações (vem de fora pra dentro do menu)
Rota: `/admin/dashboard/notifications`
**Hoje existe mas está fora do menu — primeira correção é colocar no menu.**

Tela: 4 sub-tabs.
- **Regras**: regras de notificação existentes (`notificationRules`), CRUD inline.
- **Histórico**: timeline de notificações disparadas, com filtros (canal, status, audiência, regra).
- **Analytics**: taxa de entrega, abertura, conversão por regra.
- **Envio manual / Teste**: enviar push pra um usuário/grupo, testar token.

#### 🆕 4.6.2 Logs de envio (push · email · WhatsApp)
Rota: `/admin/dashboard/communications/logs`
Tabela unificada de envios. Colunas: data · canal · destinatário · regra · status (`enviado · entregue · aberto · falhou · descartado`) · plataforma (iOS/Android/email/WA). Filtros agressivos. **Ações**: reenviar manualmente, ver payload completo, abrir no provider.

#### 🆕 4.6.3 Canais & WhatsApp
Rota: `/admin/dashboard/communications/channels`
Tela de status dos canais de envio.
- **Push (APNs/FCM)**: status, certificado expira em, tokens registrados (count).
- **Email (Resend/SES)**: status, domínio verificado, bounces 24h.
- **WhatsApp (a implementar)**: status conectado/desconectado, número, qualidade da conexão, mensagens enviadas hoje, mensagens falhadas. Botão "Conectar" / "Reconectar".

**Por canal**: log das últimas 50 mensagens + taxa de falha 24h + ação "Reenviar lote falhado".

**Nota produto**: WhatsApp **não existe** hoje (auditoria confirma). O design deve assumir que vai existir e desenhar como se já existisse — backend faz depois.

---

### 4.7 Sistema

#### 🔄 4.7.1 Usuários & Permissões (redesenho)
Rota: `/admin/dashboard/users`
- Lista existente mantida.
- **Corrigir bug atual**: o seletor não permite promover ninguém pra admin. Redesign deixa isso explícito com confirmação dupla + auditoria.
- Adicionar **matriz de permissões por papel** (admin/suporte/financeiro): quem vê o quê, quem faz o quê. Editável.

#### 🔄 4.7.2 Auditoria (redesenho)
Rota: `/admin/dashboard/audit`
Já existe parcial no detalhe do professor. Vira tela própria centralizada. Colunas: actor · papel · ação · objeto · diff (antes/depois) · motivo · IP. Filtros: actor, tipo de ação, período. Categorias de impacto: `financeiro · usuários · configurações · conteúdo · destrutivo`. Pesquisa full-text no diff.

#### 🆕 4.7.3 Logs do sistema
Rota: `/admin/dashboard/logs`
Logs operacionais centralizados. Aba: `financialEvents · webhookEvents · erros de cron · falhas de auth · erros 5xx`. Cada log expansível com JSON completo.

#### 🔄 4.7.4 QA & Utilitários
Rota: `/admin/dashboard/qa`
Mantém ferramentas de QA: simular pagamento, simular evento, resetar dados de teste, gerar dados sintéticos. **Sempre** em ambiente staging, com banner enorme vermelho se chamado em prod.

#### 🆕 4.7.5 Configurações
Rota: `/admin/dashboard/settings`
Antes inexistente. Tabs:
- **Geral**: nome da plataforma, logo, URLs, fuso, idioma default.
- **Taxas**: configuração de fees (Pix · cartão · débito) — hoje hardcoded, deve ser editável.
- **Régua de cobrança**: dias da régua (D+1, D+3, D+7, D+15) configuráveis.
- **Cron jobs**: status dos crons (último run, próximo, falhas).
- **Secrets**: rotação de webhook secret, ID de Stripe (read-only).
- **Domínio & SMTP** (futuro).

---

## 5. Fluxos críticos detalhados

### 5.1 Revisão e aprovação de conta bancária

```
Professor cadastra dados na UI dele
  → savePaymentAccountInfo cria/atualiza coach_payment_accounts (status: pending_review)
  → gera financial_event "bank_account.submitted" para admin
  → notificação chega no sino do admin (Comunicação)
  → admin abre Financeiro · Contas bancárias
  → fila mostra a nova conta no topo
  → admin clica → detalhe abre à direita
  → admin clica em "Revelar dados" (auditado: actor + timestamp)
  → admin decide:
      Aprovar  → status: approved → notifica coach → tenta criar conta Stripe Connect Express
      Reprovar → status: rejected → motivo obrigatório → notifica coach com motivo
      Pedir docs → status: pending_docs → mensagem ao coach
```

**Telas envolvidas**: 4.3.7 Contas bancárias + 4.6.1 Notificações (envio) + 4.7.2 Auditoria (log).

### 5.2 Régua de cobrança

```
Cron mark-overdue-charges 03:00 → charges com due_date < hoje viram overdue
  → dunning 09:00 → para cada overdue:
       D+1  → push aluno + email "Sua mensalidade venceu"
       D+3  → push + email reforço + notifica coach
       D+7  → último aviso + WhatsApp (se conectado)
       D+15 → marca como crítico, financial_event "charge.critical_overdue"

Admin vê em:
  - Financeiro · Inadimplentes (lista global)
  - Sistema · Logs (cada disparo)
  - Comunicação · Logs (cada notificação enviada)
```

### 5.3 Pagamento aluno (webhook flow)

```
Aluno paga → Stripe envia payment_intent.succeeded
  → webhook endpoint valida assinatura
  → idempotência via webhookEvents.id
  → cria transactions com breakdown (gross/trae/provider/net)
  → marca charges.status = paid
  → gera financial_event "charge.paid"
  → notifica coach (push + email)

Admin vê em:
  - Financeiro · Pagamentos (linha nova)
  - Financeiro · Transações (com breakdown)
  - Sistema · Logs (webhookEvents row)
  - Painel · Atividade ao vivo
```

### 5.4 Falha de webhook

```
Webhook chega → backend dá erro 500 internamente
  → backend retorna 200 com {ok:false} (problema atual — impede retry Stripe)
  → webhookEvents.processed = false, error preenchido
  → financial_event "webhook.failed"
  → alerta vermelho aparece no Painel ("X webhooks com falha")
  → admin abre Financeiro · Webhooks
  → filtra por processed=false
  → reprocessa manualmente OU marca como ignorado
```

**Decisão de produto**: na correção, mudar o retorno pra **5xx em falha real**, mas **só** após implementar fila de retry no admin pra evitar perda.

---

## 6. Componentes (reutilizáveis)

Já existem `AdminPageHeader`, `AdminKpiCard`, `AdminMetricCard`, `AdminPanel`. Redesign **mantém os nomes** e adiciona/normaliza:

### 6.1 Componentes que devem existir

| Componente | Uso |
|---|---|
| `AdminShell` | wrapper: sidebar + topbar + main |
| `AdminPageHeader` | eyebrow + título + descrição + actions |
| `AdminKpiCard` | KPI card com value, delta, sub, ícone, tons (neutral/accent/success/warn/danger/invert) |
| `AdminStatCard` | métrica menor que KPI, com sparkline opcional |
| `AdminPanel` | container com header + body |
| `AdminTable` | tabela com sort, dense mode, row action, sticky header |
| `AdminFilterBar` | search + chips + período + exportar |
| `AdminDrawer` | side drawer para detalhe (não usar mais modais grandes) |
| `AdminDialog` | modal de confirmação (sm) ou form (md/lg) |
| `AdminDangerDialog` | modal destrutivo: requer digitar nome + motivo |
| `AdminBadge` | tons: neutral/success/warn/danger/info/accent/solid |
| `AdminChip` | filtros toggleáveis |
| `AdminTabs` | underline (default) ou pill |
| `AdminEmptyState` | ícone + título + body + ação |
| `AdminToast` | notificação flutuante (success/error/info/warn) |
| `AdminTimeline` | passos verticais com ícone, título, descrição (para auditoria + status conta bancária) |
| `AdminCodeBlock` | bloco JSON expandível (webhooks, logs) |
| `AdminMaskedField` | campo com dados sensíveis + botão "revelar" (auditado) |
| `AdminMoneyValue` | exibe BRL com tabular numerals + opção show breakdown ao hover |
| `AdminFeeBreakdown` | gross / trae fee / provider fee / net (usado em transactions) |
| `AdminCommandPalette` | ⌘K — busca global |
| `AdminUserCell` | avatar + nome + papel + email (linha de tabela padrão) |

### 6.2 Estados que TODA tabela deve ter

1. **Loading**: skeleton rows (5 rows)
2. **Vazio (sem filtro)**: empty state explicando
3. **Vazio (com filtro)**: "Nenhum resultado para os filtros aplicados" + botão "Limpar filtros"
4. **Erro de carregamento**: card vermelho + "Tentar novamente"
5. **Sem permissão**: ícone shield + "Você não tem acesso a esta visualização"

### 6.3 Padrão pra ação destrutiva

Toda ação destrutiva (cancelar cobrança, reembolsar, desativar coach, resetar billing, reprovar conta) usa `AdminDangerDialog` com:
- Título vermelho.
- Resumo do impacto: "Isso vai..." com bullets.
- Campo de motivo (obrigatório, vai pra auditoria).
- Type-to-confirm: usuário digita nome do objeto pra liberar botão (ex: "REEMBOLSAR R$ 380,00").
- Botão primário vermelho `--accent` à direita, "Cancelar" ghost à esquerda.

---

## 7. Estados (cobrir em TODA tela)

| Estado | Quando aparece | Como mostrar |
|---|---|---|
| Loading inicial | Antes do primeiro fetch | Skeleton dos componentes principais (não spinner full-screen) |
| Loading parcial | Refetch / paginação | Spinner inline na seção que recarrega |
| Vazio sem filtro | API retornou `[]` | `AdminEmptyState` com ilustração + CTA primário |
| Vazio com filtro | Filtros geram `[]` | "Nada por aqui" + botão "Limpar filtros" |
| Erro de rede | Fetch falhou | Card vermelho + retry |
| Erro de permissão | RBAC bloqueou | Ícone shield + texto + link "voltar" |
| Sucesso de ação | POST/mutation OK | Toast verde top-right |
| Erro de ação | POST/mutation falhou | Toast vermelho com mensagem + log no console |
| Modo somente-leitura | Suporte vendo área financeira (ex) | Badge "Somente leitura" no header + inputs/buttons desabilitados |
| Modo perigo | Ambiente staging / dev / admin tools | Banner full-width vermelho no topo da tela |
| Sem dados ainda | Ex: primeiro mês sem cobranças | Empty motivacional, não erro |

---

## 8. Tema claro x escuro

**Requisito**: TODAS as telas funcionam em ambos os temas. Sem exceção.

### 8.1 Toggle
- Avatar dropdown na topbar → "Tema: 🌙 Escuro / ☀️ Claro / 🖥 Sistema".
- Persiste em `localStorage.adminTheme`.
- Default: **sistema** (respeitar `prefers-color-scheme`).

### 8.2 Implementação técnica
- Tokens em CSS variables no `:root` (claro) e `:root.dark` (escuro).
- Componentes leem apenas via `var(--token)` — nunca cores hardcoded.
- Sombras com alpha mais baixo no claro (ver §2.5).
- Imagens / ilustrações em SVG com `currentColor` quando possível.

### 8.3 Regras
- **Vermelho é o mesmo** nos dois temas (`#E11D48`). Só o `accent-soft` muda alpha.
- Logo: vetor com `currentColor`.
- Charts: usar `var(--accent)` + `var(--ink-3)` pra eixos.

---

## 9. Responsividade

### 9.1 Breakpoints
- `sm` < 640px (mobile)
- `md` 640-1023px (tablet)
- `lg` ≥ 1024px (desktop — alvo principal)

### 9.2 Regras
- Desktop **é o alvo principal** (admin web only, conforme decisão de produto).
- Tablet deve ser **utilizável** (não bonito) — rail sidebar 64px + conteúdo single-column quando precisar.
- Mobile: **funcional** pra emergências (admin precisa aprovar conta bancária no ônibus). Top 5 telas críticas devem ter UX nativo mobile:
  1. Painel
  2. Atividade ao vivo
  3. Financeiro · Contas bancárias (revisão)
  4. Suporte
  5. Notificações

### 9.3 Tabelas em mobile
Tabelas viram **cards verticais** com label + valor empilhados. Action menu vira sheet.

---

## 10. Regras visuais (resumo executável)

1. **Uma família tipográfica por papel**: Anton (display), Inter Tight (UI), JetBrains Mono (números/IDs/labels).
2. **Cantos arredondados consistentes**: cards `lg` (16), modais `2xl` (28), inputs `md` (12), botões `lg` (16), pills `full`.
3. **Densidade**: tabelas dense (padding 10x14), cards padrão (padding 20).
4. **Acento usado com parcimônia**: `--accent` só em CTA primário + estado ativo. Tudo o mais é grayscale.
5. **Texto eyebrow sempre uppercase + JBM 700 + letter-spacing 0.08em + tamanho 11px**.
6. **Valores monetários sempre com tabular numerals** + 2 casas decimais + prefix R$.
7. **Estados destrutivos sempre exigem confirmação dupla com motivo**.
8. **Nunca mostrar IDs Stripe/UUID brutos sem contexto**: prefixar com ícone + monospace.
9. **Datas em pt-BR**: "18 mai 2026" em listas; "18 de maio de 2026 às 14:32" em detalhes.
10. **Vazio nunca é erro**: empty states devem ser amistosos e propor próximo passo.

---

## 11. Observações de produto (gotchas da auditoria)

Pontos não óbvios que o designer DEVE saber:

1. **Há 2 financeiros distintos**:
   - **Assinatura Trae** (Trae cobra o coach: START/PRO/ELITE) → telas "Assinaturas Trae"
   - **Gateway coach↔aluno** (coach cobra aluno via Stripe Connect) → telas "Cobranças / Pagamentos / Transações / Repasses"
   - **Não confundir.** Vocabulário precisa deixar claro.

2. **Conta bancária tem 2 caminhos hoje**:
   - `savePaymentAccountInfo` (interno, salva como JSON em `requirementsDue`) — placeholder
   - `createOnboardingLink` (real, cria conta Stripe Connect)
   - O redesign assume que o fluxo final é Stripe Connect Express com **revisão admin antes** de habilitar.

3. **Cobrança pode ser criada com conta `pending_verification`** mas o aluno não consegue pagar (`chargesEnabled=false`). Bug. O redesign deve:
   - Mostrar warning no criar-cobrança se conta não estiver `active`.
   - OU bloquear até estar `active`, OU permitir como "rascunho" sem link pagável.

4. **`stripeAccountId` `local_*`** é um placeholder. Telas devem mostrar isso como "Conta interna · aguarda migração Stripe" se prefixo for `local_`.

5. **Webhook retorna 200 em erro interno**. Tela Webhooks deve destacar isso e oferecer reprocessar.

6. **Vários itens fora do menu** (notifications, banners, events, subscriptions, trials) — redesign **consolida** todos no menu novo.

7. **`/admin` legado** (`src/app/(app)/admin/page.tsx`) existe e está fora da identidade. Decisão: **remover e redirecionar**.

8. **Lint do login admin quebra** (`react/jsx-no-comment-textnodes`). Texto técnico vazando como JSX. Limpar no redesign.

9. **WhatsApp não existe** — desenhar como se fosse existir, deixando claro que é placeholder visual até backend ser feito.

10. **Promover usuário pra admin** está bloqueado por bug. Redesign explicita o caminho com double-confirm + auditoria.

11. **Linguagem**: tudo em **português**. "Billing" → "Assinaturas Trae". "Trial" → "Período de teste". "Payout" → "Repasse". "Gateway" → "Gateway de pagamentos" (manter porque é termo técnico admin).

12. **RBAC ao vivo**: trocar de papel no avatar dropdown **mostra a interface que aquele papel veria**. Útil pra debugar.

13. **Auditoria deve registrar absolutamente tudo** que mexe em dinheiro ou status: cada aprovação, reprovação, refund, reset, cancel. `actor + ação + diff + motivo + IP + timestamp`.

---

## 12. Entregáveis esperados do design

Pra cada uma das 27 telas (12 redesenhadas + 15 novas):

- [ ] **2 mocks**: tema claro + tema escuro (desktop 1440×900).
- [ ] **1 mock mobile** (se entrar nas 5 críticas).
- [ ] **Estados**: vazio (com e sem filtro), loading, erro, sem permissão.
- [ ] **Variações relevantes**: ex. Contas bancárias com 0 / com fila / com conta em erro selecionada.

Plus:

- [ ] **Sidebar/topbar/bottom-nav** finalizadas (1 mock cada).
- [ ] **Biblioteca de componentes** (1 página listando todos os componentes do §6 com estados).
- [ ] **Tokens** (1 página) mostrando paletas, type scale, spacing, shadows.
- [ ] **Mapa de navegação** (1 diagrama mostrando hierarquia das 27 telas).

---

## 13. Como usar este prompt

1. **Cole tudo** num design agent (Claude em modo design, Figma Make, Cloud Design, etc).
2. Adicione **referência visual**: pasta `traino/` do projeto Trae (já tem tokens, ícones e componentes que devem ser respeitados).
3. Peça pra começar pela **biblioteca de componentes** + **tokens** — base de tudo o mais.
4. Em seguida, peça **sidebar + topbar + 1 tela complexa (Contas bancárias)** como prova de conceito.
5. Só então peça as outras 26 telas em paralelo.
6. Use o `ADMIN_AUDIT_REPORT.md` como referência cruzada — toda decisão deve resolver um gap apontado lá.

---

**Fim do briefing.** Qualquer dúvida do designer → cobrir via comentário em mock; não fazer suposição sobre regra de negócio sem confirmar com o time de produto da Trae.
