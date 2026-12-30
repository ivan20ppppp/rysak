const CORS = {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type"};
const json = (d, status = 200) => Response.json(d, {status, headers: CORS});
const enc = new TextEncoder();

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)
  });
  return r.json();
}
async function hmac(key, text) {
  const k = await crypto.subtle.importKey("raw", key, {name: "HMAC", hash: "SHA-256"}, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}
// Проверяем, что запрос пришёл из Telegram
async function checkUser(env, init) {
  const p = new URLSearchParams(init);
  const hash = p.get("hash");
  p.delete("hash");
  const data = [...p].map(([k, v]) => `${k}=${v}`).sort().join("\n");
  const sign = await hmac(await hmac(enc.encode("WebAppData"), env.BOT_TOKEN), data);
  const hex = [...sign].map(b => b.toString(16).padStart(2, "0")).join("");
  if (hex !== hash || Date.now() / 1000 - Number(p.get("auth_date")) > 86400) return null;
  return JSON.parse(p.get("user"));
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, {headers: CORS});
    try {
      if (url.pathname === "/setup" && url.searchParams.get("key") === env.WEBHOOK_SECRET) {
        return json(await tg(env, "setWebhook", {url: url.origin + "/webhook", secret_token: env.WEBHOOK_SECRET}));
      }
      if (req.method !== "POST") return new Response("OK");

      if (url.pathname === "/invoice") {
        const {amount} = await req.json();
        if (!Number.isInteger(amount) || amount < 1 || amount > 10000) return json({error: "amount"}, 400);
        const r = await tg(env, "createInvoiceLink", {
          title: "Подарок автору", description: "Спасибо за поддержку игры",
          payload: "gift", currency: "XTR", prices: [{label: "Подарок", amount}]
        });
        return r.ok ? json({url: r.result}) : json({error: "telegram"}, 502);
      }

      if (url.pathname === "/score") {
        const {init, orders} = await req.json();
        const user = await checkUser(env, init);
        if (!user) return json({error: "auth"}, 403);
        const n = Math.max(0, Math.min(1e9, Math.floor(Number(orders) || 0)));
        await env.DB.prepare("CREATE TABLE IF NOT EXISTS scores (id INTEGER PRIMARY KEY, name TEXT, orders INTEGER)").run();
        await env.DB.prepare("INSERT INTO scores VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET name = ?2, orders = MAX(orders, ?3)")
          .bind(user.id, user.first_name || "Курьер", n).run();
        const top = await env.DB.prepare("SELECT name, orders FROM scores ORDER BY orders DESC LIMIT 10").all();
        const me = await env.DB.prepare("SELECT COUNT(*) + 1 AS rank FROM scores WHERE orders > (SELECT orders FROM scores WHERE id = ?1)")
          .bind(user.id).first();
        return json({top: top.results, rank: me.rank});
      }

      if (url.pathname === "/webhook") {
        if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) return new Response("no", {status: 403});
        const u = await req.json();
        if (u.pre_checkout_query) {
          await tg(env, "answerPreCheckoutQuery", {pre_checkout_query_id: u.pre_checkout_query.id, ok: true});
        }
        const m = u.message;
        if (m) {
          const text = m.successful_payment ? "Спасибо за подарок! ⭐"
            : m.text?.startsWith("/paysupport") ? "По вопросам оплаты напишите @Tarelka_32"
            : "Нажмите кнопку меню внизу, чтобы играть 🐎";
          await tg(env, "sendMessage", {chat_id: m.chat.id, text});
        }
        return new Response("OK");
      }
      return new Response("Not found", {status: 404});
    } catch (e) {
      return json({error: "server"}, 500);
    }
  }
};
