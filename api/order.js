const narxlar = {
  "Lavash": 18000,
  "Big-Burger": 25000,
  "Chicken Burger": 28000,
  "Hot Dog": 20000,
  "Donar": 27000,
  "Coca-Cola": 14000,
  "Pepsi": 15000,
  "Red Bull": 18000
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Faqat POST ruxsat etilgan." });
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ error: "Bot sozlanmagan." });
  }

  const { ism, telefon, kocha, uy, xonadon, cart } = req.body || {};
  const toza = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : "";
  const ismText = toza(ism, 80);
  const telText = toza(telefon, 25);
  const kochaText = toza(kocha, 150);
  const uyText = toza(uy, 20);
  const xonaText = toza(xonadon, 20);

  if (!ismText || !kochaText || !uyText ||
      !/^\+?\d[\d\s()-]{8,20}$/.test(telText) ||
      !Array.isArray(cart) || !cart.length || cart.length > 50) {
    return res.status(400).json({ error: "Ma’lumotlarni to‘g‘ri kiriting." });
  }

  let jami = 0;
  const qatorlar = [];
  for (const t of cart) {
    if (!t || typeof t.nomi !== "string" ||
        !Object.hasOwn(narxlar, t.nomi) ||
        !Number.isInteger(t.quantity) || t.quantity < 1 || t.quantity > 100) {
      return res.status(400).json({ error: "Mahsulot nomi yoki soni noto‘g‘ri." });
    }
    const summa = narxlar[t.nomi] * t.quantity;
    jami += summa;
    qatorlar.push(`• ${t.nomi} × ${t.quantity} — ${summa.toLocaleString("ru-RU")} so‘m`);
  }

  const matn = [
    "🍔 YANGI BUYURTMA — ASL BURGER",
    "",
    ...qatorlar,
    "",
    `💰 Jami: ${jami.toLocaleString("ru-RU")} so‘m`,
    "",
    `👤 Ism: ${ismText}`,
    `📞 Telefon: ${telText}`,
    `📍 Ko‘cha: ${kochaText}`,
    `🏠 Uy: ${uyText}`,
    `🚪 Xonadon: ${xonaText || "Ko‘rsatilmagan"}`
  ].join("\n");

  try {
    const javob = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: matn })
    });
    const natija = await javob.json();
    if (!javob.ok || !natija.ok) {
      return res.status(502).json({ error: "Telegram’ga yuborib bo‘lmadi." });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Telegram bilan aloqa bo‘lmadi." });
  }
}