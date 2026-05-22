# Auditoria do Painel Admin Trae/Trinum

Data da auditoria: 2026-05-21
Workspace: `/Users/teste/Code/Lift-Personal-App`

## Resumo executivo

O painel admin principal existe em `/admin/dashboard/*` e usa um shell próprio com tema escuro forçado via `body.admin-olist`. A cobertura operacional é ampla para professores, alunos, planos, billing de assinatura, leads, marketing, notificações, suporte, exercícios e XP.

Os maiores gaps estão no financeiro professor-aluno e no fluxo de conta bancária/gateway: há backend real para Stripe Connect, cobranças, transações, repasses, webhooks e eventos financeiros, mas o admin não tem uma central financeira completa para revisar contas, aprovar/reprovar dados bancários, visualizar cobranças de alunos, transações, repasses, webhooks ou régua de cobrança. O que existe no admin como "Billing" cobre principalmente invoices de assinatura do professor, não o fluxo de cobranças dos alunos.

Também há inconsistência visual: o admin novo usa uma identidade escura própria, a rota antiga `/admin` usa outro padrão visual, algumas páginas misturam tokens novos com cores antigas hardcoded, e não existe alternância claro/escuro no admin.

## Rotas e páginas encontradas

| Rota | Arquivo | Status | Observações |
|---|---|---:|---|
| `/admin/login` | `src/app/(admin)/admin/login/page.tsx` | Ativa, com bug de lint | Login escuro customizado. Contém texto técnico `// admin.traino.internal` renderizado como texto JSX, causando erro `react/jsx-no-comment-textnodes`. |
| `/admin` | `src/app/(app)/admin/page.tsx` | Legada/inconsistente | Dashboard antigo de usuários e roles, fora do shell `admin-olist`, com cards shadcn no tema normal do app. Deve ser tratado como legado ou redirecionado. |
| `/admin/dashboard` | `src/app/(admin)/admin/dashboard/page.tsx` | Ativa | KPIs de receita, assinaturas, base de usuários e ações recomendadas. Usa `admin-kpi-card` diretamente. |
| `/admin/dashboard/coaches` | `src/app/(admin)/admin/dashboard/coaches/page.tsx` | Ativa e complexa | Lista rica de professores, filtros, quick filters, drawer de detalhe, ações de assinatura/trial/grace e painel de gateway somente leitura. |
| `/admin/dashboard/students` | `src/app/(admin)/admin/dashboard/students/page.tsx` | Ativa | Lista alunos, filtros, edição, ativar/desativar, iniciar/forçar transferência. |
| `/admin/dashboard/plans` | `src/app/(admin)/admin/dashboard/plans/page.tsx` | Ativa | CRUD de planos, features, limites e status ativo/destaque. Deve confirmar exposição de `stripePriceId` no formulário antes de depender do painel. |
| `/admin/dashboard/billing` | `src/app/(admin)/admin/dashboard/billing/page.tsx` | Ativa parcial | Lista invoices de assinatura do professor, resumo financeiro e ações manuais de status/assinatura. Não lista cobranças professor-aluno, transações ou repasses. |
| `/admin/dashboard/subscriptions` | `src/app/(admin)/admin/dashboard/subscriptions/page.tsx` | Redirect | Redireciona para `/admin/dashboard/coaches`. Não há tela própria de assinaturas. |
| `/admin/dashboard/trials` | `src/app/(admin)/admin/dashboard/trials/page.tsx` | Redirect | Redireciona para `/admin/dashboard/coaches`. Não há tela própria de trials. |
| `/admin/dashboard/exercises` | `src/app/(admin)/admin/dashboard/exercises/page.tsx` | Ativa | CRUD de exercícios base, filtros, biblioteca de vídeos e upload. |
| `/admin/dashboard/xp` | `src/app/(admin)/admin/dashboard/xp/page.tsx` | Ativa | Regras de XP, streak config, níveis e alunos. |
| `/admin/dashboard/leads` | `src/app/(admin)/admin/dashboard/leads/page.tsx` | Ativa | Pipeline/lista/insights de leads com filtros, status, notas e detalhe em modal. |
| `/admin/dashboard/marketing` | `src/app/(admin)/admin/dashboard/marketing/page.tsx` | Ativa | Central com tabs: push imediato, eventos automáticos e banners. |
| `/admin/dashboard/notifications` | `src/app/(admin)/admin/dashboard/notifications/page.tsx` | Ativa, fora do menu | CRUD de regras, analytics, histórico, teste de token, simulação e envio customizado. A rota existe, mas não aparece no menu lateral. |
| `/admin/dashboard/banners` | `src/app/(admin)/admin/dashboard/banners/page.tsx` | Redirect | Redireciona para `/admin/dashboard/marketing?tab=banners`. |
| `/admin/dashboard/events` | `src/app/(admin)/admin/dashboard/events/page.tsx` | Redirect | Redireciona para `/admin/dashboard/marketing?tab=events`. |
| `/admin/dashboard/support` | `src/app/(admin)/admin/dashboard/support/page.tsx` | Ativa | Inbox de suporte com filtros, conversa, resposta, status e painel contextual. |
| `/admin/dashboard/users` | `src/app/(admin)/admin/dashboard/users/page.tsx` | Ativa com regra limitada | Lista usuários, filtra por role, altera role para user/coach/student. Admin aparece no filtro, mas não pode ser atribuído pelo seletor. |

Rotas solicitadas que não existem como página admin própria:

- Configurações: não encontrada.
- Financeiro: não encontrada como central admin.
- Pagamentos: não encontrada como central admin.
- Cobranças: não encontrada como central admin.
- Logs: não encontrada como página dedicada; há logs dentro de notificações e auditoria no detalhe do professor.

## Estrutura do shell admin

Arquivo principal: `src/app/(admin)/admin/dashboard/layout.tsx`.

- Proteção: usa `useSession`; se o usuário não for `admin`, redireciona para `/admin/login`.
- Provider: envolve o painel com `TRPCProvider`.
- Tema: injeta `AdminThemeScope`, que liga a classe `admin-olist` no `body`.
- Menu desktop: sidebar fixa com seções Visão geral, Operação, Produto, Receita, Crescimento e Sistema.
- Menu mobile: header fixo e bottom nav horizontal com todos os itens do menu.
- Gaps de navegação: `notifications`, `subscriptions`, `trials`, `events` e `banners` existem como rotas, mas não aparecem como destinos diretos no sidebar. `subscriptions`, `trials`, `events` e `banners` são redirects.

## Componentes e padrões usados

Componentes admin próprios:

- `AdminPageHeader`: cabeçalho com eyebrow, título, descrição e ações.
- `AdminKpiCard`: card de KPI com variações de tom.
- `AdminMetricCard`: alias/backcompat para métricas com ícone.
- `AdminPanel`: painel com header, descrição, ação e body.
- Classes globais `admin-*`: sidebar, nav link, page shell, KPI card, panel, list row, soft box, chip button, info card, table, badges, inputs, dialogs e tabs.

Componentes de UI usados no admin:

- Cards: `admin-kpi-card`, `AdminMetricCard`, `AdminPanel`, `admin-soft-box`, cards locais em professores/leads/suporte.
- Tabelas: billing e leads usam tabela HTML; também existe `.admin-list-table` global.
- Formulários: inputs, selects, textareas, switches/toggles, uploads de vídeo e imagem.
- Modais: Radix Dialog em professores, alunos, exercícios, leads, billing, notificações e marketing.
- Botões: mistura de `Button` shadcn com botões manuais via Tailwind/style inline.
- Filtros: busca textual, selects, datas, quick filters, tabs.
- Badges: shadcn `Badge`, badges locais e classes globais `badge-*`.
- Gráficos: não foi encontrado gráfico real com biblioteca. Há KPIs, barras/listas e insights, mas não charts completos.
- Side menu/top bar: sidebar desktop, header mobile e bottom nav mobile.
- Estados vazios: existem em listas principais, mas variam de estilo e densidade.
- Alertas: toasts com `sonner`, caixas de aviso no detalhe do professor, mensagens de erro em login/notificações.

## Identidade visual

Padrão principal do admin novo:

- Fundo: `#0e0d0a` / `#0a0908`.
- Superfícies: `#17150f` / `#1f1c14`.
- Texto: `#fdfaf1`.
- Acento: `#E11D48`.
- Fonte de título: `Anton`.
- Fonte mono: `JetBrains Mono`.
- Cards/painéis com bordas suaves, radius 12 a 18.

Pontos fora ou inconsistentes:

- `src/app/(app)/admin/page.tsx` está totalmente fora do shell visual do admin novo.
- O layout do dashboard ainda usa hardcoded `#0D0D0F`, `#F2F2F2` e `#E01936`, enquanto o CSS global atual usa `#0e0d0a`, `#fdfaf1` e `#E11D48`.
- Páginas como billing, coaches, leads e dialogs usam muitas cores inline antigas (`#141417`, `#F2F2F2`, `#E01936`), gerando variação visual sutil mas constante.
- O admin é dark-only. Não há funcionamento real de tema claro/escuro no painel admin.
- A rota `/admin/login` tem um texto técnico estilo comentário aparecendo para o usuário.
- Textos misturam português e inglês: exemplo claro é o item de menu "Billing".
- Responsividade existe no shell, mas várias telas dependem de overflow horizontal e modais grandes. Em telas pequenas, coaches, billing, leads e notificações tendem a ficar densos.

## Área financeira no admin

O que existe hoje:

- KPIs de receita no dashboard: faturado hoje, faturado no mês, pagamentos com falha, expira em 7 dias.
- Billing admin: lista de invoices de assinatura do professor via `trpc.invoices.adminListInvoices`.
- Resumo de invoices: hoje, mês, aprovados, pendentes, falhos, reembolsados.
- Alteração manual de status da invoice.
- Ações manuais no coach: ativar assinatura, grace, remover grace, desativar, reset de billing.
- Professores: lista traz último pagamento, status da assinatura, dados resumidos de conta gateway.
- Detalhe do professor: painel "Conta de Recebimentos (Gateway)" mostra status, cobranças habilitadas, repasses habilitados, ID da conta e data de onboarding.

O que existe no backend, mas não como tela admin completa:

- `charges`: cobranças professor-aluno.
- `transactions`: transações financeiras de cobranças pagas.
- `payouts`: repasses para professor.
- `financialEvents`: eventos financeiros.
- `webhookEvents`: log/idempotência de webhooks Stripe.
- Cron `/api/cron/mark-overdue-charges`: marca cobranças vencidas.
- Cron `/api/cron/dunning`: régua D+1, D+3, D+7, D+15 para aluno.

Gaps financeiros no admin:

- Não há tela admin de cobranças professor-aluno.
- Não há tela admin de pagamentos aprovados/pendentes/atrasados de alunos.
- Não há tela admin de transações com bruto, taxa, líquido e provider fee.
- Não há tela admin de repasses/payouts por professor.
- Não há tela admin de volume transacionado pelo gateway de alunos.
- Não há tela admin de automação de cobrança e dunning.
- Não há tela admin para WhatsApp conectado/desconectado.
- Não há logs financeiros visíveis para operação, apesar de `financialEvents` existir.
- Billing atual pode passar a impressão de cobrir todo financeiro, mas cobre principalmente assinatura/invoice do professor.

## Conta bancária, Stripe e gateway

Fluxos encontrados:

1. Formulário interno de conta bancária:
   - Router: `src/server/trpc/routers/stripe-connect.ts`.
   - Procedure: `savePaymentAccountInfo`.
   - Salva dados bancários serializados em `coach_payment_accounts.requirements_due`.
   - Cria `stripeAccountId` local no formato `local_{coachId}_{Date.now()}`.
   - Marca `accountStatus` como `pending_verification`.
   - Não chama Stripe.

2. Onboarding Stripe Connect Express:
   - Procedure: `createOnboardingLink`.
   - Cria conta Express real no Stripe quando não existe conta.
   - Salva `stripeAccountId` real.
   - Gera AccountLink para onboarding.

3. Atualização de status:
   - Procedure: `refreshAccountStatus`.
   - Webhook `account.updated`.
   - Atualizam `accountStatus`, `chargesEnabled`, `payoutsEnabled`, `requirementsDue` e `onboardedAt`.

4. Checkout aluno:
   - Router: `finance-checkout`.
   - Cria PaymentIntent com `application_fee_amount` e `transfer_data.destination` para a conta do professor.
   - Exige `paymentAccount.chargesEnabled`.

5. Webhook Stripe:
   - Trata assinaturas do professor: `checkout.session.completed`, `invoice.payment_succeeded`, `invoice.payment_failed`, `customer.subscription.deleted`, `charge.refunded`.
   - Trata gateway aluno: `payment_intent.succeeded`, `payment_intent.payment_failed`, `payment_intent.processing`, `payout.created`, `payout.paid`, `payout.failed`, `account.updated`, `account.application.deauthorized`.
   - Usa `webhookEvents` para idempotência.

Respostas às perguntas do fluxo:

- Quando o professor cadastra conta bancária, onde salva? Em `coach_payment_accounts`, com dados bancários dentro de `requirementsDue` como JSON no fluxo interno.
- Existe status de aprovação? Existe status técnico `pending_verification`, `active`, `restricted`, mas não há status formal de aprovação manual como `pending_review`, `approved`, `rejected`.
- Existe fila para admin revisar? Não foi encontrada.
- Isso cria algo automaticamente no Stripe? Só no fluxo `createOnboardingLink`. O fluxo `savePaymentAccountInfo` não cria nada no Stripe.
- Existe integração real com Stripe Connect? Sim, para onboarding Express, PaymentIntent com destination, webhooks de account e payouts.
- Existe mock? O `stripeAccountId` `local_*` funciona como placeholder interno sem Stripe.
- Existe webhook? Sim, em `src/app/api/webhooks/stripe/route.ts`.
- Existe retorno de erro tratado? Sim, há mensagens amigáveis em Stripe Connect e erros TRPC no checkout. O webhook captura erro interno e responde HTTP 200 com `{ ok: false }`, o que pode impedir retry automático do Stripe.
- Existe fluxo de aprovação manual? O texto da UI diz que aguarda revisão manual, mas não existe action/tela admin para aprovar ou reprovar.
- Existe tela admin para aprovar/reprovar? Não encontrada.

Bug/regra crítica:

- `finance-charges.createCharge` permite criar cobrança com conta em `pending_verification`, mas `finance-checkout.initiatePayment` exige `chargesEnabled`. Resultado: o professor consegue criar uma cobrança que o aluno não consegue pagar se a conta ainda não estiver ativa.

## Notificações

O que existe:

- Admin de notificações em `/admin/dashboard/notifications`.
- Marketing com push imediato, eventos automáticos e banners.
- Regras de notificação (`notificationRules`) com canal local/push/both, audiência e recorrência.
- Logs (`notificationLogs`) com status, plataforma, datas e analytics.
- Push APNs real via `push-service`.
- Teste de token por usuário.
- Envio customizado por usuário.
- Simulação de eventos.
- Cron de regras em `/api/cron/notification-rules`.
- Notificação para aluno quando cobrança é criada: push e e-mail.
- Notificação para aluno quando cobrança vence: cron `mark-overdue-charges`.
- Régua de cobrança para aluno em atraso: cron `dunning`.

Gaps por evento solicitado:

- Admin quando professor cadastra conta: não encontrado.
- Professor quando conta é aprovada/reprovada: não encontrado.
- Aluno quando cobrança vence: existe via push no cron de vencidos.
- Professor quando aluno paga: não encontrado como notificação. O webhook cria `financialEvent`, mas não envia push/in-app para o professor.
- Professor quando pagamento falha: não encontrado como notificação. O webhook registra transaction failed best-effort, mas não notifica o professor.
- Logs de notificações: existem e há tela admin.
- Fallback caso WhatsApp falhe: não existe integração WhatsApp real. Há apenas geração de link `wa.me` no financeiro do coach, sem status conectado/desconectado e sem log/fallback.

## Bugs e riscos encontrados

### Bloqueantes ou críticos

- `pnpm lint` falha. Erro admin direto: `src/app/(admin)/admin/login/page.tsx:123` por comentário textual JSX.
- `src/app/(app)/admin/page.tsx` é uma experiência admin legada acessível em `/admin`, fora da identidade do painel atual.
- Conta bancária interna fica em `pending_verification` com dados em `requirementsDue`, mas não há fila/revisão/aprovação/reprovação no admin.
- Cobrança pode ser criada com conta ainda não habilitada para cobrança, mas checkout bloqueia pagamento se `chargesEnabled` for falso.
- Admin billing não cobre cobranças/transações/repasses de alunos, apesar do produto ter esse backend.

### Funcionais

- `/admin/dashboard/notifications` existe, mas não está no menu lateral.
- `/admin/dashboard/subscriptions` e `/admin/dashboard/trials` são redirects para professores, sem contexto visual de que são filtros/telas consolidadas.
- `/admin/dashboard/events` e `/admin/dashboard/banners` são redirects para marketing.
- Usuários: filtro permite `admin`, mas seletor de alteração não permite promover alguém para admin.
- Billing: usa `any` em modal state e vários imports não usados.
- Notifications: há warning de expressão sem efeito em `notifications/page.tsx:778`.
- Webhook Stripe retorna 200 em erro interno, reduzindo retry automático em falhas transitórias.
- `financialEvents` e `webhookEvents` não têm tela de operação no admin.

### Visuais

- Mistura de tokens novos e hardcodes antigos de cor.
- Tema claro não existe no admin.
- Cards, botões e dialogs variam entre componentes admin, shadcn e classes manuais.
- Labels e textos técnicos aparecem ao usuário, especialmente no login.
- Menu mistura português e inglês.
- Páginas densas como Professores, Leads, Billing e Notificações precisam revisão mobile depois de qualquer redesign.

### Observações fora do admin, mas relevantes

- `pnpm lint` também aponta erro em `src/app/(app)/student/profile/page.tsx:39` por `Date.now()` durante render. Isso pode ter relação com o problema relatado ao abrir o perfil do aluno, embora a auditoria atual seja do admin.
- Existem outros erros de lint fora do admin em setup, register, student checkout, student progress, PlatformContext e hooks nativos.

## Status por área solicitada

| Área | Status atual |
|---|---|
| Dashboard | Existe e ativo. |
| Professores | Existe, robusto, com ações operacionais e status gateway resumido. |
| Alunos | Existe, com edição e transferência. |
| Planos | Existe, com CRUD e features/limites. |
| Assinaturas | Sem tela própria, redireciona para Professores. |
| Financeiro | Parcial em Dashboard/Billing/Professores, sem central completa. |
| Pagamentos | Parcial para invoices de assinatura; ausente para pagamentos de alunos. |
| Cobranças | Backend existe; admin dedicado ausente. |
| Configurações | Admin ausente. |
| Notificações | Existe, mas fora do menu. |
| Logs | Parcial em notificações e auditoria de professor; sem central de logs. |
| Stripe/Gateway | Backend real existe; admin operacional incompleto. |
| WhatsApp | Sem integração real, sem status e sem logs. |

## Recomendações de próximas etapas

1. Consolidar navegação admin:
   - Redirecionar ou remover `/admin` legado.
   - Adicionar Notificações no menu.
   - Decidir se Subscriptions, Trials, Events e Banners continuam como redirects ou viram filtros/tabs explícitas.

2. Criar central financeira admin:
   - Abas para assinatura do professor, cobranças dos alunos, transações, repasses, webhooks e eventos financeiros.
   - Separar claramente "Billing de assinatura" de "Gateway professor-aluno".

3. Implementar revisão de conta bancária:
   - Criar status explícitos `pending_review`, `approved`, `rejected`.
   - Expor dados bancários em tela segura para admin.
   - Adicionar ações aprovar/reprovar com motivo.
   - Notificar professor em aprovação/reprovação.
   - Evitar usar `requirementsDue` como armazenamento de dados bancários.

4. Corrigir regra de criação/pagamento de cobranças:
   - Alinhar `createCharge` com `checkout`: ou bloquear criação até `chargesEnabled`, ou permitir rascunho sem link pagável com aviso claro.

5. Completar notificações financeiras:
   - Admin recebe aviso quando professor envia conta bancária.
   - Professor recebe aviso quando aluno paga.
   - Professor recebe aviso quando pagamento falha.
   - Logs financeiros aparecem no admin.
   - Se WhatsApp for requisito, criar integração real, status conectado/desconectado e fallback.

6. Normalizar identidade visual:
   - Trocar hardcodes antigos por tokens admin.
   - Definir se o admin será dark-only ou terá claro/escuro.
   - Unificar radius, botões, cards, tabelas, estados vazios e dialogs.
   - Renomear "Billing" para termo consistente em português.

7. Corrigir erros antes de redesign pesado:
   - Resolver erro de lint no login admin.
   - Resolver erros de lint de rotas críticas do app, especialmente perfil do aluno.
   - Validar com build/lint e teste visual responsivo antes de aplicar novo pacote UI/UX.
