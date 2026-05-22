# Traino · Handoff Financeiro

Pacote completo do módulo financeiro da Traino, pronto pra Claude Code implementar.

## O que tem aqui

```
.
├── Traino Plataforma.html        ← abra no navegador (canvas com TODAS as telas)
├── FINANCE_BACKEND_TODO.md       ← especificação técnica do backend (Stripe Connect)
├── README.md                     ← este arquivo
└── traino/
    ├── tokens.jsx                ← cores, fontes, raios, paletas (light/dark)
    ├── icons.jsx                 ← biblioteca de ícones
    ├── ui.jsx                    ← primitives genéricos (Button, Card, Table, etc.)
    ├── data.jsx                  ← mock data geral (alunos, treinos, etc.)
    │
    ├── finance-data.jsx          ⭐ mocks financeiros + config de taxas + helpers
    ├── finance-ui.jsx            ⭐ componentes reutilizáveis (badges, kpi, modal)
    ├── finance-coach.jsx         ⭐ 4 rotas desktop do coach (dashboard, cobranças, repasses, settings)
    ├── finance-coach-mobile.jsx  ⭐ 4 rotas mobile do coach
    ├── finance-aluno.jsx         ⭐ 2 rotas do aluno (billing + checkout com 6 estados)
    │
    ├── landing.jsx, auth.jsx, pro-desktop.jsx, pro-mobile.jsx,
    ├── aluno.jsx, admin.jsx, library.jsx, design-canvas.jsx, tweaks-panel.jsx
    └── (telas anteriores — mantidas como contexto da plataforma inteira)
```

⭐ = arquivos do módulo financeiro novo. **Comece por eles.**

---

## Como abrir / visualizar

1. Sirva esta pasta com qualquer static server:
   ```bash
   cd este-pacote
   npx serve .
   # ou: python3 -m http.server 8000
   ```
2. Abra `http://localhost:8000/Traino%20Plataforma.html`
3. Use os Tweaks no canto inferior pra alternar **light/dark** e mudar a cor de destaque.

A seção **"Financeiro · Stripe Connect"** no canvas tem **23 telas** com todos os estados (vazio, ativo, com erro, conta pendente, etc.).

---

## Telas implementadas

### Coach · Desktop (`/coach/finance/*`)

| Rota                                | Tela                                          | Arquivo                                    |
|-------------------------------------|-----------------------------------------------|--------------------------------------------|
| `/coach/finance`                    | Painel · KPIs + chart + cobranças + alertas   | `CoachFinanceDashboard`                    |
| `/coach/finance` (conta pendente)   | Mesmo painel com alerta de verificação        | `CoachFinanceDashboard accountStatus="pending_verification"` |
| `/coach/finance` (primeiro acesso)  | Empty state pra coach sem cobranças nem conta | `CoachFinanceDashboardEmpty`               |
| `/coach/finance/charges`            | Lista completa de cobranças + filtros + busca | `CoachFinanceCharges`                      |
| `/coach/finance/charges` (modal)    | Modal "Nova cobrança" aberto                  | `CoachFinanceCharges showModal`            |
| `/coach/finance/charges/:id`        | Detalhe da cobrança + timeline + breakdown    | `CoachFinanceChargeDetail`                 |
| `/coach/finance/payouts`            | Saldo + cronograma + histórico de repasses    | `CoachFinancePayouts`                      |
| `/coach/finance/settings`           | Status conta + banco + Stripe + schedule      | `CoachFinanceSettings`                     |
| `/coach/finance/settings` (pendente)| Mesmo com banner de pendência                 | `CoachFinanceSettings accountStatus="pending_verification"` |
| `/coach/finance/settings` (vazio)   | CTA "Configurar agora" com onboarding         | `CoachFinanceSettings accountStatus="not_configured"` |

### Coach · Mobile

| Rota                                | Tela                                          | Arquivo                                    |
|-------------------------------------|-----------------------------------------------|--------------------------------------------|
| `/coach/finance` (mobile)           | Hero do recebido + KPIs 2×2                   | `CoachFinanceDashboardMobile`              |
| `/coach/finance/charges` (mobile)   | Lista com cards + filtros chips               | `CoachFinanceChargesMobile`                |
| `/coach/finance/payouts` (mobile)   | Wallet card + próximo repasse + histórico     | `CoachFinancePayoutsMobile`                |
| `/coach/finance/settings` (mobile)  | Status + banco + Stripe + schedule            | `CoachFinanceSettingsMobile`               |

### Aluno

| Rota                                | Tela                                          | Arquivo                                    |
|-------------------------------------|-----------------------------------------------|--------------------------------------------|
| `/student/billing` (a pagar)        | Hero card com mensalidade + histórico         | `StudentBilling`                           |
| `/student/billing` (atrasada)       | Mesmo com alerta vermelho                     | `StudentBilling overdue`                   |
| `/student/billing` (em dia)         | Hero verde com "baixar recibo"                | `StudentBilling allPaid`                   |
| `/student/checkout/:id` (Pix)       | Resumo + escolha de método (Pix selected)     | `StudentCheckout state="pix"`              |
| `/student/checkout/:id` (Cartão)    | Resumo + form de cartão                       | `StudentCheckout state="card"`             |
| `/student/checkout/:id` (loading)   | Spinner + "Processando"                       | `StudentCheckout state="loading"`          |
| `/student/checkout/:id` (Pix pend.) | QR Code + código copiável                     | `StudentCheckout state="pending"`          |
| `/student/checkout/:id` (aprovado)  | Tela verde + baixar recibo                    | `StudentCheckout state="approved"`         |
| `/student/checkout/:id` (recusado)  | Tela vermelha + tentar Pix                    | `StudentCheckout state="declined"`         |

---

## Componentes reutilizáveis (em `finance-ui.jsx`)

Todos exportados em `window`, prontos pra portar:

- **`FinancialKpiCard`** — KPI card grande (Recebido, A receber, Atrasado, Próximo repasse)
- **`TransactionTable`** — tabela única configurável (usada no Painel e na lista de Cobranças)
- **`PaymentStatusBadge`** — badge de status de cobrança (paid, pending, overdue, failed, canceled)
- **`PayoutStatusBadge`** — badge de status de repasse
- **`TxStatusBadge`** — badge de status de transação
- **`AccountStatusBadge`** — badge de status da conta Stripe
- **`CreateChargeModal`** — modal pra criar cobrança, com `FeeBreakdown` integrado
- **`PaymentMethodSelector`** — seletor Pix / cartão crédito / cartão débito
- **`EmptyFinancialState`** — empty state padronizado
- **`FinancialAlert`** — banner de alerta (warn/danger/info/success)
- **`BillingHistory`** — lista de pagamentos do aluno
- **`CheckoutSummary`** — card preto com total a pagar (usado no checkout)
- **`ReceiptCard`** — card de recibo final
- **`FeeBreakdown`** — mostra valor cobrado → taxa Traino → taxa Stripe → valor líquido

## Helpers (em `finance-data.jsx`)

- **`FIN`** — todos os mocks (charges, transactions, payouts, account, wallet, events, studentBilling)
- **`FINANCE_FEES`** — configuração de taxas por método (configurable, não hardcoded)
- **`calcBreakdown(gross, method)`** — calcula `{ gross, trae, provider, net }` exatamente como o backend deve fazer
- **`STATUS`** — mapeamento de status → { label, tone, dot } pra cada domínio
- **`brl(n)`** / **`brlCompact(n)`** — formatadores BRL

---

## Linguagem de UX (importante)

A interface usa **PT-BR simples**, sem termos técnicos. O glossário foi propositalmente decidido:

| ❌ Termo técnico  | ✅ Como dizer ao usuário     |
|-------------------|-----------------------------|
| Payout            | Repasse                     |
| Settlement        | Próximo repasse             |
| Gateway           | (omitir — só usar "pagamento") |
| Charge            | Cobrança                    |
| Refund            | Reembolso                   |
| Invoice           | Recibo                      |
| Subscription      | Mensalidade recorrente      |
| Default / overdue | Atrasado                    |

---

## Passos pra implementar (sugestão de ordem)

1. **Schemas** — copiar SQL do `FINANCE_BACKEND_TODO.md §2` direto pro Prisma/Drizzle.
2. **Auth + RBAC** — middlewares `assertCoachOwnsCharge`, `assertStudentOwnsCharge`.
3. **Stripe Connect onboarding** — a tela `CoachFinanceSettings` já tem o CTA pronto.
4. **POST /coach/charges** — back simples, manda email pro aluno.
5. **GET /student/checkout/:id** — front já consome o shape correto.
6. **POST /student/checkout/:id/pay** — começar com **Pix** (mais simples), depois cartão.
7. **Webhook handler** — `payment_intent.succeeded` é o crítico. Idempotência via `webhook_events.id`.
8. **Cron `mark-overdue-charges`** — diário 03:00.
9. **Repasses (payouts)** — só listar; Stripe faz o resto via `transfer_data.destination` no PaymentIntent.
10. **Régua de cobrança** — D+1, D+3, D+7, D+15 com notificações.

Tudo isso detalhado no `FINANCE_BACKEND_TODO.md` com SQL, endpoints, body de request e fluxos completos.

---

## Tweaks visuais

Toggles disponíveis no painel (canto inferior direito):
- **Modo**: light / dark
- **Cor de destaque**: 5 opções de vermelho
- **Fonte display**: Anton (default) / Bebas / Archivo Black / Oswald
- **Cantos arredondados**: slider 0.5 → 1.6 (não usar pra produção; arquitetar com `t.r.lg` etc.)

Todas as telas reagem aos tokens em `traino/tokens.jsx`. Em produção, definir CSS variables a partir desses tokens.

---

## Dúvidas comuns

**P: As fotos dos alunos são reais?**
R: Não — são avatares com iniciais + cor determinística (`avatarColor(name)` em `tokens.jsx`). Em produção, substituir por `<img src={user.photo_url}/>` com fallback no avatar.

**P: Os números são reais?**
R: Não. Tudo em `traino/finance-data.jsx#FIN`. Apenas a estrutura/shape é o que vai vir da API.

**P: Posso quebrar `finance-ui.jsx` em vários arquivos?**
R: Sim. Recomendo:
- `components/finance/badges/*` — PaymentStatusBadge, PayoutStatusBadge, AccountStatusBadge
- `components/finance/kpi/FinancialKpiCard.tsx`
- `components/finance/tables/TransactionTable.tsx`
- `components/finance/modals/CreateChargeModal.tsx`
- `components/finance/aluno/CheckoutSummary.tsx`, `ReceiptCard.tsx`, `BillingHistory.tsx`
- `lib/finance/fees.ts` (calcBreakdown + FINANCE_FEES)
- `lib/finance/status.ts` (STATUS map)
- `lib/finance/format.ts` (brl, brlCompact)

**P: Animações?**
R: O design financeiro intencionalmente NÃO tem animações de hero, exceto:
- Spinner no `state="loading"` do checkout
- Mudança de cor no botão "Pagar" em hover
- Pulse no banner de cobrança atrasada (se quiser adicionar)

Toda transição deve ser ≤ 200ms. Pagamento é momento de confiança, não de entretenimento.
