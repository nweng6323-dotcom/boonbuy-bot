// Envoi UNIQUE d'un message vers un webhook (secret WEBHOOK_ONCE).
// Lancé à la main depuis GitHub Actions : jamais planifié.
import { BRAND, MESSAGES, img } from "./config.js";

const url = process.env.WEBHOOK_ONCE;
const id = process.env.MESSAGE_ID || "offre";
const DRY_RUN = process.env.DRY_RUN === "1";

const m = MESSAGES.find((x) => x.id === id);
if (!m) {
  console.error(`❌ Message "${id}" introuvable dans config.js.`);
  process.exit(1);
}

const payload = {
  username: BRAND.name,
  avatar_url: img(BRAND.avatar),
  embeds: [
    {
      title: m.title,
      url: m.url,
      description: m.description,
      color: m.color,
      thumbnail: m.thumbnail ? { url: img(m.thumbnail) } : undefined,
      image: m.image ? { url: img(m.image) } : undefined,
      footer: { text: BRAND.footer },
      timestamp: new Date().toISOString(),
    },
  ],
  allowed_mentions: { parse: [] },
};

if (DRY_RUN) {
  console.log(`[DRY RUN] message "${id}"`);
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

if (!url) {
  console.error("❌ Secret WEBHOOK_ONCE manquant.");
  process.exit(1);
}

const res = await fetch(`${url}?wait=true`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

if (!res.ok) {
  console.error(`❌ Discord a répondu ${res.status}`);
  process.exit(1);
}
console.log(`✅ Message "${id}" envoyé une seule fois.`);
