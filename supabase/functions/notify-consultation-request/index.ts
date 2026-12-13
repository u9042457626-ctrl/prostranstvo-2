import { createClient } from "npm:@supabase/supabase-js@2";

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

const SOURCE_LABEL = "3 Психолог после развода лендинг";
const PAGE_URL = "https://prostranstvo.bolt.host/";

async function getTelegramConfig(): Promise<{ botToken: string; chatId: string } | null> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );
  const { data, error } = await supabase.rpc("get_telegram_config");
  if (error || !data || data.length < 2) return null;
  const botToken = data.find((s: { secret_name: string }) => s.secret_name === "TELEGRAM_BOT_TOKEN")?.secret_value;
  const chatId = data.find((s: { secret_name: string }) => s.secret_name === "TELEGRAM_CHAT_ID")?.secret_value;
  if (!botToken || !chatId) return null;
  return { botToken, chatId };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const config = await getTelegramConfig();
    if (!config) {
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
    const now = new Date();
    const sentDate = new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Moscow",
    }).format(now);
    const sentTime = new Intl.DateTimeFormat("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Moscow",
    }).format(now);
    const commentText = typeof comment === "string" && comment.trim() ? comment.trim() : "—";

    const lines = [
      "🔔 Новая заявка",
      `📍 Источник: ${SOURCE_LABEL}`,
      `👤 Имя: ${name.trim()}`,
      `📱 Телефон: ${phone.trim()}`,
      `💬 Способ связи: ${methodLabel}`,
      `📝 Комментарий: ${commentText}`,
      `📅 Дата и время: ${sentDate} в ${sentTime}`,
      `🔗 Страница: ${PAGE_URL}`,
    ];

    const response = await fetch(`https://api.telegram.org/bot${config.botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: config.chatId,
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
