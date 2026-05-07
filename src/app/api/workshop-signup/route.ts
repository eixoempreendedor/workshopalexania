import { NextResponse } from "next/server";

// CRM zapi-monitor: cria/atualiza lead, marca product=workshop_slug + stage=agendado,
// manda confirmação WhatsApp pro inscrito, notifica Luiz no WhatsApp dele.
const CRM_ENDPOINT =
  process.env.CRM_WORKSHOP_ENDPOINT ||
  "https://crmdesafio.com.br/api/workshop/inscricao";

export async function POST(request: Request) {
  try {
    const { nome, telefone, empresa, origem } = await request.json();

    if (!nome || !telefone || !empresa) {
      return NextResponse.json(
        { error: "Preencha todos os campos" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();

    // 1) Posta no CRM zapi-monitor (cria lead, marca agendado, manda WhatsApp)
    let crmOk = false;
    let crmDetail: unknown = null;
    try {
      const r = await fetch(CRM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nome, empresa, phone: telefone }),
      });
      crmDetail = await r.json().catch(() => null);
      crmOk = r.ok;
      if (!r.ok) console.error("CRM signup falhou:", r.status, crmDetail);
    } catch (e) {
      console.error("CRM signup erro:", e);
    }

    // 2) Backup Google Sheets (se configurado)
    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          telefone,
          empresa,
          timestamp,
          origem: origem || "workshop-alexania-08mai",
        }),
      }).catch(() => {
        console.error("Webhook Sheets falhou, mas CRM salvou.");
      });
    }

    console.log(
      "WORKSHOP_SIGNUP:",
      JSON.stringify({ nome, telefone, empresa, origem, timestamp, crm_ok: crmOk })
    );

    return NextResponse.json({ success: true, crm_ok: crmOk });
  } catch (e) {
    console.error("Workshop signup erro:", e);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
