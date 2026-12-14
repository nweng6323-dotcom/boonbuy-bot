// =====================================================================
//  CONFIG — c'est le SEUL fichier que tu as besoin de modifier
// =====================================================================

// 1) TES LIENS ---------------------------------------------------------
export const LINKS = {
  affiliate: "https://m.boonbuy.com/pages/register/index?inviteCode=FHSZU6DS4", // ← colle ton lien ici
  spreadsheet: "", // optionnel : lien de ton Google Sheet ("" = on masque la ligne)
};

// 2) TON "BOT" (nom + avatar affichés dans Discord) --------------------
export const BRAND = {
  name: "BoonBuy Deals",
  avatar: "logo-boonbuy.png", // fichier du dossier /assets, ou une URL https://...
  footer: "🔗 Lien d'affiliation",
};

// 3) TES SALONS --------------------------------------------------------
// webhookEnv = nom du "secret" GitHub qui contient l'URL du webhook du salon.
// messages   = (optionnel) liste d'ids de messages à utiliser pour CE salon.
//              Si absent, le salon utilise tous les messages ci-dessous.
export const CHANNELS = [
  { name: "chat", webhookEnv: "WEBHOOK_CHAT" },
  // { name: "promo", webhookEnv: "WEBHOOK_PROMO", messages: ["offre", "rappel"] },
];

// ---------------------------------------------------------------------
//  Images : mets tes fichiers à la racine du dépôt et écris juste leur nom.
//  (Le repo GitHub doit être PUBLIC pour que Discord puisse les afficher.)
// ---------------------------------------------------------------------
const REPO = process.env.GITHUB_REPOSITORY || "TON-PSEUDO/TON-REPO";
const ASSETS =
  process.env.ASSETS_BASE ||
  `https://raw.githubusercontent.com/${REPO}/main/`;
export const img = (f) => (!f ? undefined : f.startsWith("http") ? f : ASSETS + f);

const sheetLine = LINKS.spreadsheet
  ? ["", `📗 Retrouve tous tes articles sur notre [**Spreadsheet**](${LINKS.spreadsheet})`]
  : [];

// 4) TES MESSAGES ------------------------------------------------------
// Ils tournent dans l'ordre : toutes les 3 h, le suivant part.
// Syntaxe Discord : **gras**, *italique*, [texte](lien), emojis, etc.
export const MESSAGES = [
  {
    id: "offre",
    color: 0xff9200,
    title: "🎁 400 € de coupons + 40 % de réduction chez BoonBuy !",
    url: LINKS.affiliate,
    description: [
      "**Inscris-toi avec mon lien** et récupère tes avantages :",
      "",
      "💰 **400 € de coupons**",
      "🏷️ **40 % de réduction**",
      "",
      `👉 [**Créer mon compte BoonBuy**](${LINKS.affiliate})`,
      ...sheetLine,
    ].join("\n"),
    thumbnail: "logo-boonbuy.png",
    image: "banner-1.png",
  },
  {
    id: "etapes",
    color: 0x1fb9c6,
    title: "🛒 Commander sur BoonBuy en 3 étapes",
    url: LINKS.affiliate,
    description: [
      `**1️⃣** Crée ton compte avec [**mon lien**](${LINKS.affiliate})`,
      "**2️⃣** Envoie tes liens Taobao, 1688 ou Weidian",
      "**3️⃣** Reçois tes photos QC, regroupe tes colis et fais-toi livrer 📦",
      "",
      "🎁 **400 € de coupons + 40 % de réduction** avec mon lien",
      ...sheetLine,
    ].join("\n"),
    thumbnail: "logo-boonbuy.png",
    image: "banner-2.png",
  },
  {
    id: "rappel",
    color: 0xff9200,
    title: "⏰ Petit rappel",
    url: LINKS.affiliate,
    description: [
      "Pas encore de compte ? **400 € de coupons + 40 % de réduction** t'attendent 👇",
      "",
      `➜ [**Je m'inscris sur BoonBuy**](${LINKS.affiliate})`,
      "",
      "💬 Une question ? Pose-la dans le salon, on t'aide !",
    ].join("\n"),
    thumbnail: "logo-boonbuy.png",
  },
];
