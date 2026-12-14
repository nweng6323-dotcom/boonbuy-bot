// Poste UN embed par salon, en tournant sur la liste de messages.
// Aucune dépendance : Node 18+ (fetch intégré). Lancé toutes les 3 h par GitHub Actions.

import { BRAND, CHANNELS, MESSAGES, img } from "./config.js";

const INTERVAL_HOURS = Number(process.env.INTERVAL_HOURS || 3);
const DRY_RUN = process.env.DRY_RUN === "1";

// "Créneau" de 3 h depuis 1970 : change toutes les 3 h → rotation sans stockage.
const slot = Math.floor(Date.now() / (INTERVAL_HOURS * 3600 * 1000));

function buildEmbed(m) {
  return {
    title: m.title,
    url: m.url,
    description: m.description,
    color: m.color,
    thumbnail: m.thumbnail ? { url: img(m.thumbnail) } : undefined,
    image: m.image ? { url: img(m.image) } : undefined,
    footer: { text: BRAND.footer },
    timestamp: new Date().toISOString(),
  };
}

async function send(webhookUrl, payload, tries = 3) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(`${webhookUrl}?wait=true`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) return;
    if (res.status === 429) {
      const { retry_after = 2 } = await res.json().catch(() => ({}));
      await new Promise((r) => setTimeout(r, retry_after * 1000 + 250));
      continue;
    }
    throw new Error(`Discord a répondu ${res.status}: ${await res.text()}`);
  }
  throw new Error("Trop de tentatives (rate limit).");
}

let failed = false;

for (const [i, channel] of CHANNELS.entries()) {
  const pool = channel.messages
    ? MESSAGES.filter((m) => channel.messages.includes(m.id))
    : MESSAGES;
  if (pool.length === 0) {
    console.warn(`⚠️  #${channel.name} : aucun message dans la liste.`);
    continue;
  }
  // + i : deux salons ne postent pas le même message au même moment
  const message = pool[(slot + i) % pool.length];

  const payload = {
    username: BRAND.name,
    avatar_url: img(BRAND.avatar),
    embeds: [buildEmbed(message)],
    allowed_mentions: { parse: [] }, // aucun ping accidentel
  };

  if (DRY_RUN) {
    console.log(`\n[DRY RUN] #${channel.name} → message "${message.id}"`);
    console.log(JSON.stringify(payload, null, 2));
    continue;
  }

  const url = process.env[channel.webhookEnv];
  if (!url) {
    console.error(`❌ #${channel.name} : secret ${channel.webhookEnv} manquant.`);
    failed = true;
    continue;
  }

  try {
    await send(url, payload);
    console.log(`✅ #${channel.name} → "${message.id}"`);
  } catch (err) {
    console.error(`❌ #${channel.name} : ${err.message}`);
    failed = true;
  }
}

if (failed) process.exit(1);
