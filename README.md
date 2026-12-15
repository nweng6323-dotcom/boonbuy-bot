# 🛒 BoonBuy Poster — embeds automatiques sur Discord

Poste un embed (titre, couleur, images, liens, gras) **toutes les 3 h**, en tournant sur plusieurs messages, dans un ou plusieurs salons.
**Gratuit, 24h/24, sans PC allumé** : c'est GitHub qui lance le script, et Discord reçoit le message via un *webhook*.
→ Pas de serveur à héberger, pas de bot à laisser tourner.

```
boonbuy-bot/
├─ config.js                 ← TU MODIFIES SEULEMENT CELUI-LÀ
├─ post.js                   (le script, pas besoin d'y toucher)
├─ package.json
├─ assets/                   (images : logo.png, banner-blue.png, banner-purple.png)
└─ .github/workflows/post.yml (le "réveil" toutes les 3 h)
```

---

## Installation (≈ 10 min, à faire sur ordinateur)

### 1. Créer le webhook Discord (1 par salon)
1. Discord → clic sur le salon → ⚙️ **Modifier le salon** → **Intégrations** → **Webhooks** → **Nouveau webhook**.
2. Clique dessus → **Copier l'URL du webhook**. *(Garde-la secrète : qui a l'URL peut poster dans ton salon.)*
3. Il faut la permission **Gérer les webhooks** sur le salon.

### 2. Créer le dépôt GitHub
1. Compte gratuit sur github.com → **New repository** → nom : `boonbuy-bot` → **Public** → Create.
   *(Public = nécessaire pour que Discord puisse afficher tes images.)*
2. Envoie tous les fichiers du projet, **y compris le dossier caché `.github`** :
   - le plus simple : glisse-dépose le dossier décompressé dans la page du dépôt (« uploading an existing file »), ou
   - en ligne de commande :
     ```bash
     git init && git add -A && git commit -m "init"
     git branch -M main
     git remote add origin https://github.com/TON-PSEUDO/boonbuy-bot.git
     git push -u origin main
     ```

### 3. Ajouter ton webhook en "secret"
Dépôt → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**
- Name : `WEBHOOK_CHAT`
- Secret : *l'URL copiée à l'étape 1*

### 4. Personnaliser `config.js`
- `LINKS.affiliate` → **colle ton lien d'affiliation BoonBuy**.
- `LINKS.spreadsheet` → ton Google Sheet (ou laisse `""`).
- `BRAND.name` / `BRAND.avatar` → nom et photo du « bot ».
- `MESSAGES` → modifie les textes (voir « Mise en forme » plus bas).
- ⚠️ Remplace le texte d'offre par **ton vrai avantage** (coupon, réduction…) — je n'ai pas inventé de chiffres.

### 5. Tester
Dépôt → onglet **Actions** → *Poster les embeds BoonBuy* → **Run workflow**.
Mets `dry_run` à `0` pour envoyer vraiment (ou `1` pour juste voir le contenu dans les logs).
Le message doit apparaître dans ton salon. ✅ Ensuite, c'est automatique toutes les 3 h.

---

## Ajouter un 2ᵉ salon
1. Crée un webhook dans l'autre salon et un secret `WEBHOOK_PROMO`.
2. Dans `config.js`, décommente / ajoute :
   `{ name: "promo", webhookEnv: "WEBHOOK_PROMO", messages: ["offre", "rappel"] }`
3. Dans `.github/workflows/post.yml`, décommente la ligne `WEBHOOK_PROMO: ...`.

## Ajouter un message
Copie un bloc dans `MESSAGES` (config.js), change `id`, `title`, `description`, `color`, `image`. Il entre automatiquement dans la rotation.

## Changer la fréquence
Dans `post.yml`, modifie `cron` **et** `INTERVAL_HOURS` ensemble.
Toutes les 2 h : `"17 */2 * * *"` + `"2"` · toutes les 6 h : `"17 */6 * * *"` + `"6"`.
L'horaire actuel est `17 */3 * * *`, soit toutes les 3 h à la minute 17, en **UTC**. Cette minute évite le début d'heure, où GitHub peut retarder ou supprimer des exécutions planifiées. Les horaires GitHub Actions ne sont pas garantis à la minute près.

## Mise en forme (syntaxe Discord)
| Tu veux | Tu écris |
|---|---|
| **Gras** | `**texte**` |
| *Italique* | `*texte*` |
| Lien cliquable | `[**texte**](https://lien)` |
| Saut de ligne | `\n` ou un élément de plus dans la liste `[...]` |
| Couleur | `color: 0x3b82f6` (hexadécimal : `#3b82f6` → `0x3b82f6`) |
| Petite image à droite | `thumbnail: "logo.png"` |
| Grande bannière en bas | `image: "banner-blue.png"` |

Tes images : mets-les dans `assets/` (bannières idéales : **1200×400**, logos carrés **512×512**) et écris juste le nom du fichier. Les images fournies sont des exemples : remplace-les par ton logo / celui de BoonBuy.

---

## À savoir
- **GitHub désactive les tâches planifiées d'un dépôt public après 60 jours sans activité.** Si les posts s'arrêtent : Actions → clique sur le workflow → **Enable workflow** (GitHub t'envoie aussi un mail avant). Un simple commit (modifier un texte) relance le compteur.
- **Le coût est nul** : GitHub Actions est gratuit pour les dépôts publics.
- Les webhooks ne peuvent pas envoyer de **vrais boutons** ; on utilise donc des liens cliquables dans l'embed (affichés en bleu, comme sur ta capture).
- **Affichage** : mentionne bien que c'est un lien d'affiliation (c'est dans le footer) — obligatoire dans beaucoup de pays et exigé par certains serveurs. Vérifie aussi que le règlement du serveur autorise les posts promotionnels automatiques et ne spamme pas (3 h est un bon rythme, évite moins d'1 h).
- **Test en local** (facultatif) : `npm test` affiche le message qui serait envoyé, sans rien poster.
