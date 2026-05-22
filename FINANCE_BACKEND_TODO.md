# FINANCE_BACKEND_TODO.md

Especificação técnica do módulo financeiro da Traino. Front-end já está pronto com mocks em `traino/finance-*.jsx`. Este documento descreve **tudo** que precisa ser implementado no backend para sair do mock e ir pra produção com Stripe Connect.

---

## Sumário

1. [Visão geral da arquitetura](#1-visão-geral-da-arquitetura)
2. [Tabelas / schemas](#2-tabelas--schemas)
3. [Endpoints REST](#3-endpoints-rest)
4. [Webhooks Stripe](#4-webhooks-stripe)
5. [Fluxo: onboarding de recebimentos (Stripe Connect)](#5-fluxo-onboarding-de-recebimentos-stripe-connect)
6. [Fluxo: cobrança de aluno](#6-fluxo-cobrança-de-aluno)
7. [Fluxo: pagamento (aluno paga)](#7-fluxo-pagamento-aluno-paga)
8. [Fluxo: repasse (payout)](#8-fluxo-repasse-payout)
9. [Fluxo: inadimplência](#9-fluxo-inadimplência)
10. [Taxas e configuração](#10-taxas-e-configuração)
11. [Segurança e permissões](#11-segurança-e-permissões)
12. [Estados e máquinas de estado](#12-estados-e-máquinas-de-estado)
13. [Telas que precisam de cada endpoint](#13-telas-que-precisam-de-cada-endpoint)

---

## 1. Visão geral da arquitetura

A Traino é um **marketplace** entre personal trainers (vendedores) e alunos (compradores). Usamos **Stripe Connect (Express accounts)** para:

- Cada **coach** tem uma **`Stripe Connected Account`** (`acct_...`) onde os pagamentos dele ficam separados.
- A **Traino é a plataforma** (Stripe Platform Account) — cobra uma `application_fee_amount` em cada transação.
- O **aluno paga** via PaymentIntent direto na conta do coach (`stripeAccount: acct_xxx`) com taxa da plataforma destacada.
- O **payout** sai da conta Stripe do coach pra conta bancária dele — semanal, diário ou manual.

```
Aluno → PaymentIntent (acct_coach) → Wallet do coach (Stripe) → Payout pra banco do coach
                ↓
            application_fee_amount → Wallet da Traino
```

### Stack sugerida

- **Node.js + Express/Fastify** ou **Next.js API Routes**
- **Postgres** com Prisma ou Drizzle
- **Stripe Node SDK** (`stripe`)
- **BullMQ** ou **Inngest** pra jobs assíncronos (régua de cobrança, retry de payout)
- **PostHog/Sentry** pra observabilidade

---

## 2. Tabelas / schemas

### `professor_payment_accounts`

A conta de recebimento do coach.

```sql
CREATE TABLE professor_payment_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL DEFAULT 'stripe',           -- 'stripe' | 'asaas' | 'pagarme' (futuro)
  provider_account_id TEXT NOT NULL,                 -- Stripe acct_xxx
  status TEXT NOT NULL DEFAULT 'not_configured',     -- ver estados §12
  bank_holder TEXT,
  bank_name TEXT,
  bank_agency TEXT,
  bank_last4 TEXT,
  bank_account_type TEXT,                            -- 'corrente' | 'poupanca'
  document_status TEXT NOT NULL DEFAULT 'pending',   -- 'pending' | 'verified' | 'rejected'
  business_type TEXT,                                -- 'individual' | 'company'
  payout_schedule TEXT NOT NULL DEFAULT 'weekly',    -- 'daily' | 'weekly' | 'monthly' | 'manual'
  payout_day TEXT,                                   -- 'monday' (weekly) | '5' (monthly)
  charges_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  payouts_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  requirements JSONB,                                -- pendências do Stripe
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ppa_coach ON professor_payment_accounts(coach_id);
CREATE INDEX idx_ppa_provider_account ON professor_payment_accounts(provider_account_id);
```

### `charges`

Cobranças que o coach emite para o aluno.

```sql
CREATE TABLE charges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id UUID NOT NULL REFERENCES users(id),
  student_id UUID NOT NULL REFERENCES users(id),
  amount BIGINT NOT NULL,                            -- valor em centavos (R$)
  currency TEXT NOT NULL DEFAULT 'BRL',
  description TEXT NOT NULL,
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',            -- ver estados §12
  payment_method TEXT,                               -- 'pix' | 'cartao_credito' | 'cartao_debito'
  allowed_methods TEXT[] DEFAULT ARRAY['pix','cartao_credito'],
  provider_payment_id TEXT,                          -- Stripe PaymentIntent id
  invoice_number TEXT,                               -- INV-YYMM-NNN, único quando paga
  recurring BOOLEAN NOT NULL DEFAULT FALSE,
  parent_subscription_id UUID,                       -- se gerada a partir de assinatura
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_charges_coach     ON charges(coach_id);
CREATE INDEX idx_charges_student   ON charges(student_id);
CREATE INDEX idx_charges_status    ON charges(status);
CREATE INDEX idx_charges_due_date  ON charges(due_date);
CREATE INDEX idx_charges_provider  ON charges(provider_payment_id);
```

### `transactions`

Movimentação financeira (criada quando um charge é pago — ou tentativa registrada).

```sql
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  charge_id UUID REFERENCES charges(id),
  coach_id UUID NOT NULL REFERENCES users(id),
  student_id UUID NOT NULL REFERENCES users(id),
  gross_amount BIGINT NOT NULL,                      -- centavos
  platform_fee BIGINT NOT NULL,                      -- taxa Traino
  provider_fee BIGINT NOT NULL,                      -- taxa Stripe
  net_amount BIGINT NOT NULL,                        -- gross - platform - provider
  currency TEXT NOT NULL DEFAULT 'BRL',
  status TEXT NOT NULL,                              -- ver estados §12
  payment_method TEXT NOT NULL,
  provider_charge_id TEXT,                           -- ch_xxx (Stripe Charge id, não PaymentIntent)
  provider_payment_id TEXT,                          -- pi_xxx (PaymentIntent)
  paid_at TIMESTAMPTZ,
  refunded_at TIMESTAMPTZ,
  refunded_amount BIGINT,
  failure_code TEXT,
  failure_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tx_coach    ON transactions(coach_id);
CREATE INDEX idx_tx_student  ON transactions(student_id);
CREATE INDEX idx_tx_status   ON transactions(status);
CREATE INDEX idx_tx_charge   ON transactions(charge_id);
```

### `payouts`

Repasses do Stripe pra conta bancária do coach.

```sql
CREATE TABLE payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id UUID NOT NULL REFERENCES users(id),
  amount BIGINT NOT NULL,                            -- valor líquido em centavos
  currency TEXT NOT NULL DEFAULT 'BRL',
  status TEXT NOT NULL DEFAULT 'pending',            -- ver estados §12
  estimated_arrival_date DATE NOT NULL,
  paid_at TIMESTAMPTZ,
  provider_payout_id TEXT,                           -- po_xxx do Stripe
  transaction_count INTEGER NOT NULL DEFAULT 0,
  period_start DATE,
  period_end DATE,
  failure_code TEXT,
  failure_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payouts_coach    ON payouts(coach_id);
CREATE INDEX idx_payouts_status   ON payouts(status);
CREATE INDEX idx_payouts_provider ON payouts(provider_payout_id);
```

### `financial_events`

Eventos do feed financeiro (campainha + dashboard).

```sql
CREATE TABLE financial_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coach_id UUID NOT NULL REFERENCES users(id),
  student_id UUID REFERENCES users(id),
  type TEXT NOT NULL,                                -- 'charge.paid' | 'charge.overdue' | 'payout.in_transit' | 'payout.paid' | 'payout.failed' | 'transaction.refunded' | 'account.updated'
  title TEXT NOT NULL,
  description TEXT,
  reference_type TEXT,                               -- 'charge' | 'payout' | 'transaction' | 'account'
  reference_id UUID,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_fe_coach_read ON financial_events(coach_id, read, created_at DESC);
```

### `webhook_events`

Log de webhooks recebidos (idempotência + auditoria).

```sql
CREATE TABLE webhook_events (
  id TEXT PRIMARY KEY,                               -- usa o id do Stripe (evt_xxx) pra idempotência
  provider TEXT NOT NULL,
  event_type TEXT NOT NULL,
  payload JSONB NOT NULL,
  processed BOOLEAN NOT NULL DEFAULT FALSE,
  processed_at TIMESTAMPTZ,
  error TEXT,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### `financial_audit_log`

Logs de ações que mexem em dinheiro (sempre auditar).

```sql
CREATE TABLE financial_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID NOT NULL REFERENCES users(id),       -- quem fez (coach, admin)
  actor_role TEXT NOT NULL,                          -- 'coach' | 'admin' | 'system'
  action TEXT NOT NULL,                              -- 'charge.created' | 'charge.canceled' | 'refund.issued' | 'account.updated'
  subject_type TEXT NOT NULL,
  subject_id UUID NOT NULL,
  diff JSONB,                                        -- {before:{}, after:{}}
  reason TEXT,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 3. Endpoints REST

Convenção: `/api/v1/...`. Todas as rotas exigem JWT. RBAC documentado no §11.

### Coach — `/coach/finance`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/coach/finance/summary`            | KPIs do mês (recebido, pendente, atrasado, próximo repasse) |
| GET    | `/coach/finance/timeline`           | Bars do gráfico (12 meses) — `?period=12m`           |
| GET    | `/coach/finance/events`             | Feed de `financial_events` paginado                  |
| GET    | `/coach/finance/wallet`             | Saldo disponível, em compensação, próximo repasse    |

### Coach — `/coach/finance/charges`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/coach/charges`                    | Lista — `?status=&from=&to=&student_id=&q=`          |
| POST   | `/coach/charges`                    | Criar cobrança (avulsa ou recorrente)                |
| GET    | `/coach/charges/:id`                | Detalhe + timeline + transaction associada           |
| PATCH  | `/coach/charges/:id`                | Editar (só `pending`/`overdue` — alterar vencimento, valor, descrição) |
| POST   | `/coach/charges/:id/cancel`         | Cancelar (`pending`/`overdue` → `canceled`)          |
| POST   | `/coach/charges/:id/resend`         | Reenviar e-mail/notificação ao aluno                 |
| POST   | `/coach/charges/:id/refund`         | Reembolsar (`paid` → cria transaction `refunded`)    |
| GET    | `/coach/charges/:id/receipt.pdf`    | Recibo PDF                                           |
| GET    | `/coach/charges/:id/payment_link`   | Retorna URL pública do checkout                      |

**Body POST `/coach/charges`:**
```json
{
  "student_id": "uuid",
  "amount": 38000,                              // centavos
  "due_date": "2026-06-10",
  "description": "Mensalidade · Junho",
  "allowed_methods": ["pix", "cartao_credito"],
  "recurring": true,
  "recurrence": { "interval": "month", "count": null }
}
```

### Coach — `/coach/finance/payouts`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/coach/payouts`                    | Lista — `?status=`                                   |
| GET    | `/coach/payouts/:id`                | Detalhe                                              |
| POST   | `/coach/payouts/manual`             | Solicita payout manual (só se `schedule=manual`)     |

### Coach — `/coach/finance/settings`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/coach/payment-account`            | Retorna account + status + requirements             |
| POST   | `/coach/payment-account/onboarding` | Cria sessão de onboarding Stripe → retorna URL      |
| POST   | `/coach/payment-account/refresh`    | Refresh manual do status (faz hit no Stripe)        |
| PATCH  | `/coach/payment-account/bank`       | Atualiza dados bancários                            |
| PATCH  | `/coach/payment-account/schedule`   | Muda cronograma de payout                           |

### Aluno — `/student/billing`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/student/billing/summary`          | Mensalidade atual + total pago histórico             |
| GET    | `/student/billing/charges`          | Histórico de cobranças do aluno                      |
| GET    | `/student/charges/:id`              | Detalhe (só do próprio aluno)                        |
| GET    | `/student/charges/:id/receipt.pdf`  | Recibo                                               |

### Aluno — Checkout `/student/checkout/:chargeId`

| Method | Path                                | Descrição                                            |
|--------|-------------------------------------|------------------------------------------------------|
| GET    | `/student/checkout/:chargeId`       | Dados do charge + cliente + chave pública do Stripe |
| POST   | `/student/checkout/:chargeId/pay`   | Inicia pagamento — retorna `client_secret` (Card) ou QR Code (Pix) |
| POST   | `/student/checkout/:chargeId/poll`  | Polling de status (alternativa ao webhook no front)  |

---

## 4. Webhooks Stripe

Endpoint **único**: `POST /webhooks/stripe`. Validar assinatura com `stripe.webhooks.constructEvent()` usando `STRIPE_WEBHOOK_SECRET`.

### Eventos críticos a tratar

| Evento Stripe                                | Ação no banco                                                              |
|----------------------------------------------|---------------------------------------------------------------------------|
| `account.updated`                            | Atualiza `professor_payment_accounts.status`, `charges_enabled`, `payouts_enabled`, `requirements` |
| `account.application.deauthorized`           | Marca conta como `not_configured`, alerta o coach                         |
| `payment_intent.succeeded`                   | Cria/atualiza `transactions` (status `succeeded`), marca `charges` como `paid`, gera `financial_event` `charge.paid` |
| `payment_intent.payment_failed`              | Cria `transactions` (status `failed`), marca `charges` como `failed`, gera event |
| `payment_intent.processing`                  | Status intermediário (Pix) — `transactions.status = processing`           |
| `charge.refunded`                            | Cria `transactions` (status `refunded`), gera event                       |
| `payout.created`                             | Cria `payouts` (status `pending`)                                         |
| `payout.paid`                                | `payouts.status = paid`, gera event `payout.paid`                         |
| `payout.failed`                              | `payouts.status = failed`, anexa `failure_message`, alerta coach          |
| `payout.in_transit`                          | `payouts.status = in_transit`                                             |

### Regras importantes

- **Idempotência**: salvar `evt_xxx` em `webhook_events` antes de processar. Se já existir, retornar 200 imediatamente.
- **Connected Account events**: o webhook chega com `account: acct_xxx` no payload. Usar isso pra encontrar o `coach_id`.
- **Timeout**: responder em até 5s (Stripe re-tenta a cada 1h se falhar). Empilhar trabalho pesado em fila.
- **Webhook secret rotation**: rotacionar a cada 90 dias.

---

## 5. Fluxo: onboarding de recebimentos (Stripe Connect)

```
Coach clica "Configurar agora" (tela: CoachFinanceSettings · empty)
  └─→ POST /coach/payment-account/onboarding
        └─→ Backend: stripe.accounts.create({ type: 'express', country: 'BR', capabilities: { transfers: true, card_payments: true, pix_payments: true } })
        └─→ Backend: stripe.accountLinks.create({ account, type: 'account_onboarding', return_url, refresh_url })
        └─→ Backend: salva `acct_xxx` em professor_payment_accounts (status: pending_verification)
        └─→ Retorna { url } pro front
  └─→ Front redireciona pra URL do Stripe (Stripe hospeda o onboarding)
  └─→ Coach completa no Stripe (dados pessoais, CPF, banco, selfie)
  └─→ Stripe redireciona pra return_url (/coach/finance/settings)
  └─→ Webhook `account.updated` chega → atualiza status pra `active`
  └─→ Front faz GET /coach/payment-account e mostra status novo
```

### Estados intermediários

- `not_configured` → ainda não criou conta Stripe
- `pending_verification` → criou, Stripe revisando
- `restricted` → Stripe pediu mais docs (mostrar requirements)
- `active` → tudo certo, pode receber e ter payouts
- `error` → conta rejeitada, precisa recomeçar

---

## 6. Fluxo: cobrança de aluno

```
Coach abre CoachFinanceCharges
  └─→ Clica "Nova cobrança"
  └─→ Modal CreateChargeModal abre
  └─→ Coach preenche: aluno + valor + vencimento + método + descrição
  └─→ POST /coach/charges
        └─→ Validar: coach.account.status === 'active' (se não, retornar 422 com cta)
        └─→ Validar: amount > 0, due_date >= today
        └─→ Criar `charges` (status: pending)
        └─→ Gerar `invoice_number` (formato INV-YYMM-NNN, sequencial por coach)
        └─→ Disparar notificação ao aluno (email + push):
              "Renata te enviou uma cobrança de R$ 380,00 — Mensalidade Junho"
              com link: /student/checkout/:chargeId
        └─→ Criar `financial_event` "charge.created"
```

Se `recurring=true`, criar uma assinatura/template que gera novos charges automaticamente N dias antes do vencimento.

---

## 7. Fluxo: pagamento (aluno paga)

### Aluno entra no checkout (`/student/checkout/:chargeId`)

```
GET /student/checkout/:chargeId
  └─→ Backend valida: charge.student_id === current_user_id
  └─→ Retorna: { charge, coach: { name, avatar }, stripe_pk }
```

### Aluno escolhe Pix ou cartão e clica "Pagar"

```
POST /student/checkout/:chargeId/pay
  Body: { method: 'pix' | 'cartao_credito', payment_method_id?: 'pm_xxx' }
  └─→ Calcular fees (ver §10)
  └─→ stripe.paymentIntents.create({
        amount: charge.amount,
        currency: 'brl',
        payment_method_types: [method === 'pix' ? 'pix' : 'card'],
        application_fee_amount: platform_fee,         // taxa Traino vai pra Traino
        transfer_data: { destination: coach.acct_id }, // resto vai pro coach
        metadata: { charge_id, coach_id, student_id }
      })
  └─→ Salvar provider_payment_id no charge
  └─→ Front recebe { client_secret } → confirma com Stripe.js (Card) ou exibe QR (Pix)
```

### Webhook confirma

```
payment_intent.succeeded → backend:
  - cria/atualiza transactions (succeeded)
  - calcula breakdown:
      gross = amount
      platform_fee = application_fee_amount (já cobrado)
      provider_fee = balance_transaction.fee (vem do Stripe)
      net = gross - platform_fee - provider_fee
  - charges.status = 'paid', paid_at = now
  - gera invoice_number final
  - gera financial_event 'charge.paid' (coach)
  - envia recibo por email pro aluno
  - se charge.recurring → agenda próximo charge
```

### Estados finais possíveis

- `succeeded` → tudo certo, aluno volta pra /student/billing com toast verde
- `failed` → mostra mensagem do banco, oferece outro método
- `processing` → Pix aguardando (mostra QR + polling até `succeeded`)

---

## 8. Fluxo: repasse (payout)

Como usamos `transfer_data.destination`, o dinheiro **já cai** na conta Stripe do coach na hora do pagamento. O **payout** é o Stripe transferindo essa wallet pra conta bancária dele.

### Cronograma

- `daily` → todo dia útil
- `weekly` → toda segunda
- `monthly` → todo dia 5
- `manual` → coach solicita via UI (POST /coach/payouts/manual)

Configurado em `stripe.accounts.update({ settings: { payouts: { schedule: { interval, weekly_anchor, monthly_anchor } } } })`.

### Webhook flow

```
payout.created    → payouts row criada com status 'pending', estimated_arrival_date
payout.in_transit → status 'in_transit' (Stripe enviou pro banco)
payout.paid       → status 'paid', paid_at = now, gera financial_event 'payout.paid'
payout.failed     → status 'failed', salva failure_message, gera evento (alerta coach), suspende próximos payouts automáticos até resolver
```

### Saldo disponível

Sempre fazer `stripe.balance.retrieve({ stripeAccount: acct_xxx })` ao carregar `/coach/finance/wallet`. Não confiar em cache. Cachear por 30s no máximo.

---

## 9. Fluxo: inadimplência

Job diário às 03:00 UTC:

```sql
UPDATE charges
SET status = 'overdue', updated_at = NOW()
WHERE status = 'pending'
  AND due_date < CURRENT_DATE;
```

Para cada charge que virou `overdue`:
- gerar `financial_event` `charge.overdue` (coach)
- enviar notificação ao aluno (email + push): "Sua mensalidade venceu há X dias"
- marcar `student.is_defaulted = TRUE` (campo derivado, atualizado por trigger ou job)

### Régua de cobrança (configurável)

Por coach: D+1, D+3, D+7, D+15. Em cada milestone, enviar notificação ao aluno e ao coach.

### Bloqueio do aluno

Por enquanto **NÃO bloquear automaticamente** o aluno (decisão de produto). Apenas:
- mostrar badge "Inadimplente" no perfil do aluno (lado coach)
- mostrar banner no app do aluno
- estrutura pronta pra bloquear no futuro via flag `student.access_blocked`

---

## 10. Taxas e configuração

Arquivo `config/finance.ts` (ou tabela `system_config`):

```ts
export const FINANCE_FEES = {
  pix:            { trae: 0.022, label: 'Pix' },              // 2.2%
  cartao_credito: { trae: 0.052, label: 'Cartão crédito' },   // 5.2%
  cartao_debito:  { trae: 0.042, label: 'Cartão débito' },    // 4.2%
};

export const PROVIDER_FEES = {
  pix:            0.008,    // Stripe ~0.8% Pix
  cartao_credito: 0.0399,   // Stripe 3.99% + R$0.39 (BR padrão)
  cartao_debito:  0.0199,
};

export function calcBreakdown(grossAmountCents, method) {
  const traePct = FINANCE_FEES[method].trae;
  const providerPct = PROVIDER_FEES[method];
  const traeFee = Math.round(grossAmountCents * traePct);
  const providerFee = Math.round(grossAmountCents * providerPct);
  const net = grossAmountCents - traeFee - providerFee;
  return { gross: grossAmountCents, trae: traeFee, provider: providerFee, net };
}
```

### `application_fee_amount` no PaymentIntent

```ts
const fees = calcBreakdown(charge.amount, method);
await stripe.paymentIntents.create({
  amount: charge.amount,
  application_fee_amount: fees.trae,   // só a Traino. provider_fee é Stripe direto.
  transfer_data: { destination: coach.acct_id },
  ...
});
```

**Importante**: o `provider_fee` vem do `balance_transaction.fee` no webhook — não calculamos antes, só estimamos pra mostrar pro coach.

---

## 11. Segurança e permissões

### Regras de acesso (RBAC)

| Recurso                      | Coach (dono) | Coach (outro) | Aluno (dono)   | Aluno (outro) | Admin |
|------------------------------|--------------|---------------|----------------|---------------|-------|
| GET /coach/finance/*         | ✅           | ❌            | ❌             | ❌            | ✅    |
| POST /coach/charges          | ✅           | ❌            | ❌             | ❌            | ✅    |
| GET /coach/charges/:id       | ✅ (dono)    | ❌            | ❌             | ❌            | ✅    |
| GET /student/billing         | ❌           | ❌            | ✅ (próprio)   | ❌            | ✅    |
| GET /student/checkout/:id    | ❌           | ❌            | ✅ (dono)      | ❌            | ✅    |
| POST /student/checkout/.../pay | ❌         | ❌            | ✅ (dono)      | ❌            | ❌    |

### Middleware obrigatório

```ts
// coach.charges
function assertCoachOwnsCharge(req, res, next) {
  const charge = await db.charges.findUnique({ where: { id: req.params.id } });
  if (!charge || charge.coach_id !== req.user.id) return res.status(404).end();
  req.charge = charge;
  next();
}

// student.checkout
function assertStudentOwnsCharge(req, res, next) {
  const charge = await db.charges.findUnique({ where: { id: req.params.chargeId } });
  if (!charge || charge.student_id !== req.user.id) return res.status(404).end();
  if (!['pending', 'overdue', 'failed'].includes(charge.status)) {
    return res.status(409).json({ error: 'charge_not_payable', status: charge.status });
  }
  req.charge = charge;
  next();
}
```

### Webhooks

- Validar `Stripe-Signature` SEMPRE.
- Idempotência via `webhook_events.id` (PK = `evt_xxx`).
- Rate limit no endpoint do webhook (proteção a flood).
- Logar payload completo em `webhook_events.payload`.

### Auditoria

Toda ação destrutiva ou que mexe em dinheiro **insere row em `financial_audit_log`**:
- criação, edição, cancelamento de charge
- emissão de reembolso
- mudança de dados bancários
- mudança de cronograma de payout
- ações admin

### Outras camadas

- TLS obrigatório em produção.
- Logs financeiros nunca trazem CPF/dados bancários completos (apenas `last4`).
- Stripe keys em vault (não em env vars do código). 

---

## 12. Estados e máquinas de estado

### `charges.status`

```
pending ─┬─→ paid          (webhook payment_intent.succeeded)
         ├─→ overdue       (job diário, due_date < hoje)
         ├─→ failed        (payment_intent.payment_failed)
         └─→ canceled      (POST /coach/charges/:id/cancel)
overdue ─┬─→ paid          (aluno pagou em atraso)
         └─→ canceled
failed  ─┬─→ pending       (aluno tentou de novo)
         └─→ canceled
```

### `transactions.status`

```
processing ─→ succeeded | failed
succeeded  ─→ refunded
```

### `payouts.status`

```
pending ─→ in_transit ─→ paid | failed
```

### `professor_payment_accounts.status`

```
not_configured ─→ pending_verification ─→ active | restricted | error
```

---

## 13. Telas que precisam de cada endpoint

| Tela (rota front)                  | Endpoints                                                |
|-----------------------------------|----------------------------------------------------------|
| `/coach/finance` (Painel)         | `GET /summary`, `GET /timeline`, `GET /events`, `GET /charges?limit=10`, `GET /wallet` |
| `/coach/finance/charges`          | `GET /coach/charges?status=&q=`                          |
| `/coach/finance/charges/:id`      | `GET /coach/charges/:id` + acessos: reenviar, refund, cancel, link |
| `/coach/finance/payouts`          | `GET /coach/payouts`, `GET /coach/finance/wallet`        |
| `/coach/finance/settings`         | `GET /coach/payment-account`, `POST /onboarding`, `PATCH /bank`, `PATCH /schedule` |
| `/student/billing`                | `GET /student/billing/summary`, `GET /student/billing/charges` |
| `/student/checkout/:chargeId`     | `GET /student/checkout/:id`, `POST /student/checkout/:id/pay`, polling com `/poll` |

---

## 14. Ambiente

### Variáveis de ambiente necessárias

```bash
STRIPE_PUBLISHABLE_KEY=pk_live_xxx
STRIPE_SECRET_KEY=sk_live_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
STRIPE_CONNECT_RETURN_URL=https://app.traino.com.br/coach/finance/settings?return=1
STRIPE_CONNECT_REFRESH_URL=https://app.traino.com.br/coach/finance/settings?refresh=1

PLATFORM_FEE_FLOOR_CENTS=100              # taxa mínima R$1
RECEIPT_PDF_BUCKET=traino-receipts        # S3/R2
```

### Cron jobs / workers

| Job                          | Frequência       | O que faz                                              |
|------------------------------|------------------|--------------------------------------------------------|
| `mark-overdue-charges`       | 03:00 daily      | Marca charges vencidos como `overdue`, dispara events  |
| `dunning-cycle`              | 09:00 daily      | Régua de cobrança (notificações por dia atrasado)      |
| `refresh-stripe-balances`    | a cada 1h        | Pra coaches ativos: refresca saldo (não bloqueante)    |
| `generate-recurring-charges` | 00:00 daily      | Cria charges de assinaturas recorrentes (5 dias antes do vencimento) |
| `stripe-account-status-sync` | a cada 6h        | Refresh de status das connected accounts pendentes     |
| `webhook-retry`              | a cada 15 min    | Re-tenta processamento de webhook_events com erro      |

---

## Checklist de prontidão pra produção

- [ ] Tabelas criadas com índices listados
- [ ] Webhook `/webhooks/stripe` recebendo e validando assinatura
- [ ] Idempotência via `webhook_events.id`
- [ ] Onboarding Stripe Connect funcional (E2E manual)
- [ ] Criação de charge → notificação ao aluno chega
- [ ] Pagamento Pix E2E (sandbox primeiro, depois live)
- [ ] Pagamento cartão E2E
- [ ] Recebimento de webhook `payment_intent.succeeded` → transaction + charge atualizados
- [ ] Cron `mark-overdue-charges` rodando
- [ ] RBAC validado em todos os endpoints (testes E2E)
- [ ] Auditoria gravando em `financial_audit_log`
- [ ] PDF de recibo sendo gerado e armazenado
- [ ] Refund funcional ponta a ponta
- [ ] Failover: se Stripe estiver fora, charges ficam em fila pra retry

---

## Próximos passos (ordem sugerida)

1. Schemas + migrations.
2. Stripe Connect onboarding (a UI já está pronta — `CoachFinanceSettings`).
3. POST /coach/charges + envio de notificação.
4. POST /student/checkout/:id/pay (Pix primeiro, é mais simples).
5. Webhook handler com idempotência.
6. Cron `mark-overdue-charges`.
7. Cartão de crédito (Stripe Payment Element).
8. Refunds + recibos PDF.
9. Régua de cobrança automatizada.
10. Repasses manuais (se for oferecer schedule=manual).
