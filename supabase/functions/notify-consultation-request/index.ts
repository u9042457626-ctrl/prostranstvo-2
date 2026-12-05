const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type ContactMethod = "max" | "telegram" | "whatsapp" | "call";

const METHOD_LABELS: Record<ContactMethod, string> = {
  max: "MAX",
  telegram: "Telegram",
  whatsapp: "WhatsApp",
  call: "Звонок",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const chatId = Deno.env.get("TELEGRAM_CHAT_ID");

    if (!botToken || !chatId) {
      return new Response(
        JSON.stringify({ error: "Telegram is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const { name, phone, comment, contact_method: contactMethod } = await req.json();

    if (typeof name !== "string" || typeof phone !== "string" || !name.trim() || !phone.trim()) {
      return new Response(
        JSON.stringify({ error: "Invalid payload" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const methodLabel = METHOD_LABELS[contactMethod as ContactMethod] ?? contactMethod ?? "—";
    const sentAt = new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Moscow",
    }).format(new Date());

    const lines = [
      "Новая заявка на консультацию",
      "",
      `Имя: ${name.trim()}`,
      `Телефон: ${phone.trim()}`,
      `Способ связи: ${methodLabel}`,
    ];
    if (typeof comment === "string" && comment.trim()) {
      lines.push(`Комментарий: ${comment.trim()}`);
    }
    lines.push(`Отправлено: ${sentAt} (МСК)`);

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Telegram API error:", response.status, detail);
      return new Response(
        JSON.stringify({ error: "Failed to send Telegram message" }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    return new Response(
      JSON.stringify({ error: "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
