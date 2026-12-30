export async function notifyTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    console.warn("Telegram notifications are not configured");
    return;
  }

  const api = `https://api.telegram.org/bot${token}`;
  try {
    // Check the bot before sharing any contact details with it.
    const identity = await fetch(`${api}/getMe`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    const bot = identity.ok ? await identity.json() : null;
    if (!bot?.ok || bot.result?.username?.toLowerCase() !== "melnikova_sites_bot") {
      console.error("Telegram bot verification failed", identity.status);
      return;
    }

    const response = await fetch(`${api}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4096) }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok || !(await response.json()).ok) {
      console.error("Telegram notification rejected", response.status);
    }
  } catch {
    // Errors may contain a request URL with the bot token.
    console.error("Telegram notification unavailable");
  }
}
