# Workshop Alexânia 08/05

Landing pública de inscrição pro workshop **"Empresário Rico x Empresário Pobre"** — Sexta 08/05 às 19h, Sindicato Rural de Alexânia.

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript
- Deploy: Vercel
- Domínio: `workshopalexania.luizcurti.com.br`

## Fluxo de inscrição

1. Lead acessa landing
2. Preenche form: Nome + WhatsApp + Empresa
3. POST `/api/workshop-signup` (rota Next.js)
4. Rota encaminha pro CRM zapi-monitor (`https://crmdesafio.com.br/api/workshop/inscricao`)
5. CRM:
   - Cria/atualiza lead com `product=workshop-08mai-alexania`, `stage=agendado`, `meeting_at=08/05 19h`
   - Manda confirmação por WhatsApp pro inscrito
   - Notifica Luiz Curti
6. Backup opcional: Google Sheets (env `GOOGLE_SHEETS_WEBHOOK`)

## Env vars (Vercel)

- `CRM_WORKSHOP_ENDPOINT` (default: `https://crmdesafio.com.br/api/workshop/inscricao`)
- `GOOGLE_SHEETS_WEBHOOK` (opcional)
- `NEXT_PUBLIC_GTM_ID` (opcional)

## Dev local

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy

Push pra `main` → Vercel deploy automático.
