# LumiGuard™ — rapport d'implémentation

Little Dakar · Gabon · XAF · angle unique : **les coupures d'électricité**
Promesse : **Vos repères, même dans le noir.**

---

## 0. MISE À JOUR — page en ligne sur Little Dakar (27/11/2026)

**URL publique : https://littledakar.com/products/lumiguard-vos-reperes-meme-dans-le-noir** — produit `cmwzhy9p4013vd8fk3omrw2w1`, statut **ACTIF**.

Vérifié depuis l'extérieur (Playwright, ordinateur + iPhone 13) : page 200, titre hero exact, 4 illustrations SVG rendues, aucun débordement, aucune erreur JS, livraison gratuite dans le formulaire (`shippingRates: isFree true, 0.00`), carte LumiGuard™ visible sur la page d'accueil (22 900 FCFA). Captures : `docs/lumiguard/screenshots/live-*.png`.

**Comment la landing page est hébergée.** eComPRO n'exécute pas de code personnalisé ; la page est donc le **produit eComPRO lui‑même** : galerie + bloc de commande natif (paiement à la livraison) + la description, réécrite en landing page complète (hero, problème, révélation, avant/après, démonstration, avantages, fonctionnement, usages, produit + comparaison, offre, confiance, FAQ, CTA final). Source : `scripts/lumiguard-ecompro-description.mjs` → `docs/lumiguard/ecompro-description.html`.

Contraintes mesurées sur la description : **20 000 caractères max** ; `<style>`, `<script>`, formulaires, `<details>`, filtres/dégradés SVG et images externes sont supprimés ; les liens s'ouvrent dans un nouvel onglet. D'où : styles en ligne, SVG simples, aucun lien, aucune animation JS. La version Next.js animée (`/lumiguard`) reste dans le dépôt pour un hébergement séparé.

**À corriger dans le tableau de bord (non exposé par le MCP) :**
1. **Bandeau de prix erroné** affiché sur LumiGuard™ (et Securimax) : « ÉCONOMISE 5 000 FCFA ! 34 900 FCFA → 29 900 FCFA seulement ! » — ancien message ContourPro, faux pour un produit à 22 900 FCFA. À supprimer en priorité.
2. **Offres de quantité non configurées** (`offers: null`) : le formulaire ne vend aujourd'hui qu'un rouleau à 22 900 FCFA. Créez les paliers 2 → −15 %, 3 → −20 % (voir §3) pour que les packs annoncés soient appliqués.
3. **Photos** : galerie vide. Téléversez les 9 visuels de `public/lumiguard/gallery/assets/` (ou de vraies photos). L'envoi automatique a été bloqué : il exigeait un hébergeur public tiers.

Pixel : laissé en USD comme demandé.


**Jeu de visuels n°2 (centré produit, 27/11/2026)** — `public/lumiguard/photos/assets/p1…p9.png` (1080×1080), même copie approuvée et même angle « coupures d'électricité » : packshot, jour/nuit, marches, interrupteur, passage, installation, sans branchement, packs, commande. Rendus 3D du rouleau (`components/lumiguard/roll-photo.tsx`), marqués « Visuel d'illustration » — à remplacer par de vraies photos dès que possible. Régénération : `node scripts/lumiguard-assets.mjs http://localhost:3100/lumiguard/photos public/lumiguard/photos`.

---


**Page dédiée (27/11/2026)** — https://littledakar.com/pages/lumiguard (page `cmwzl3sg303lxd8fko5cajopl`), générée par `node scripts/lumiguard-ecompro-landing.mjs --page`. La fiche produit garde la description courte (style Securimax). Les pages de contenu eComPRO suppriment `background`, `padding`, `border`, `box-shadow` et `line-height` : pas de boutons pleins ni d'encadrés colorés ; les appels à l'action sont des liens soulignés et 5 visuels cliquables, qui ouvrent la fiche produit dans un nouvel onglet (imposé par la plateforme).

## 1. Statut initial (avant mise en ligne)

| Élément | Statut |
|---|---|
| Connexion eComPRO MCP | ✅ Connecté (connecteur EcomPro de la session) |
| Boutique Little Dakar inspectée | ✅ `store_id cmw8eyooi03gx7rw06rroofsk`, XAF, thème **Vitrine** |
| Produit LumiGuard™ créé dans eComPRO | ✅ `product_id cmwzhy9p4013vd8fk3omrw2w1` — **BROUILLON** (voir §3) |
| Prix de base 22 900 FCFA, paiement à la livraison | ✅ Configuré et relu (`cash_on_delivery: true`) |
| Packs 2 rouleaux −15 % / 3 rouleaux −20 % | ⛔ **À faire dans le tableau de bord** (non exposé par le MCP) |
| Photos produit | ⛔ **Aucune photo autorisée disponible** (page fournisseur bloquée par captcha) |
| Landing page cinématique (Next.js, `/lumiguard`) | ✅ Construite, testée (52/52), poussée sur la branche |
| Hébergement public de la landing page | ⛔ Non déployée — aucun hébergement autorisé (pas de coût ajouté sans accord) |
| Page publique `littledakar.com/products/…` | ⛔ Non vérifiable d'ici : la boutique affiche « Indisponible dans votre région » depuis le conteneur |
| Visibilité sur la page d'accueil | ⏳ Automatique (thème Vitrine) dès que le produit passe en ACTIF |
| Pixels / analytics | ⚠️ Couche d'événements prête ; aucun ID de pixel exposé par le MCP |
| Avis clients | ✅ Aucun inventé — remplacés par une démonstration honnête |

---

## 2. Ce que l'inspection eComPRO a révélé

- **Boutique** : Little Dakar, `https://littledakar.com`, devise **XAF**, langue FR, ouverte. Pays enregistré : **TN** (pas GA) — à vérifier si cela influe sur le blocage géographique.
- **Produits existants** : Securimax™ (ACTIF) et ContourPro™ (ARCHIVÉ). **Aucun des deux n'a été modifié.**
- **Page d'accueil** : ses balises SEO portent encore sur **ContourPro™** (produit archivé) — à mettre à jour dans le tableau de bord. Non modifiée ici.
- **Tarifs de livraison** : aucun configuré au niveau boutique (`delivery_rates: []`) ; Securimax utilise une livraison par offre (« FREE »). Aucune promesse de livraison gratuite n'est faite pour LumiGuard™.
- **WhatsApp** : non renseigné (`whatsapp: null`) → la carte « Assistance WhatsApp » est masquée automatiquement.
- **Pages de contenu (CGV, confidentialité, livraison)** : aucune n'existe → aucun lien légal inventé dans le pied de page.
- **Formulaire de commande** : popup, champs visibles = nom complet, téléphone, adresse (obligatoires). Ville, quartier, région masqués.
- **Pixel Meta** : l'événement natif `ViewContent` est émis par la boutique avec **`currency: "USD"`** alors que la boutique est en XAF — anomalie côté plateforme à signaler au support eComPRO.
- **Outils MCP disponibles** : produits, pages de contenu, thème, réglages de contact, tarifs de livraison. **Absents** : constructeur de landing page, offres de quantité, code HTML/JS personnalisé, SEO par produit, pixels, sections de la page d'accueil, commandes de test.

---

## 3. Pourquoi le produit est en BROUILLON — et les 3 étapes pour le publier

Le publier tout de suite aurait montré une fiche **sans photo** et des prix de packs (38 930 / 54 960 FCFA) que **le formulaire n'appliquerait pas** : le client aurait payé 45 800 FCFA pour 2 rouleaux. J'ai donc créé le produit en brouillon.

**Dans `https://seller.ecomprostores.com/dashboard` → LumiGuard™ :**

1. **Photos** : téléversez les photos réelles du rouleau (fournisseur ou vos propres prises de vue). En attendant, des visuels d'illustration sont prêts dans `public/lumiguard/assets/` (rouleau jour/nuit, escalier, interrupteur, encadrement, packs 1/2/3).
2. **Offres de quantité** (même app que sur Securimax) — remise sur le **total** du pack :

   | Palier | Quantité | Titre | Remise | Badge | Présélection |
   |---|---:|---|---|---|---|
   | 1 | 1 | Pack Découverte | Aucune | — | non |
   | 2 | 2 | Pack Maison | 15 % | Notre recommandation | **oui** |
   | 3 | 3 | Pack Complet | 20 % | Meilleur prix par rouleau | non |

   Vérifiez dans l'aperçu : 22 900 / **38 930** / **54 960** FCFA. Le stock se décrémente du nombre réel de rouleaux (quantité de l'offre).
3. **Livraison** : définissez les frais par offre ou un tarif boutique (MCP `save_delivery_rate` si vous me donnez les montants), puis passez le produit en **ACTIF**.

Dites « active LumiGuard » une fois 1 et 2 faits : je passe le produit en ACTIF via le MCP et je relis la fiche.

---

## 4. Spécifications produit

La page fournisseur Alibaba renvoie un **captcha** (curl, navigateur headless et agent de lecture). Seul indice externe : un titre de vitrine Alibaba *« 6-8 Hours Lasting Lighting Multiple Sizes Water Resistant PET Fluorescent Blue-green Luminous Warning Stickers Switch Tape Roll »*, **non rattaché avec certitude** à cette annonce.

| Spécification | Statut | Publié ? |
|---|---|---|
| Ruban adhésif photoluminescent, sans pile ni branchement, se recharge à la lumière | Propriété de la catégorie | Oui |
| Lueur plus forte à l'extinction puis décroissante | Propriété de la catégorie | Oui |
| Se découpe aux ciseaux | Propriété de la catégorie | Oui |
| Durée 6–8 h | **Non vérifiée** (titre fournisseur, conditions inconnues) | **Non** |
| Largeur / longueur du rouleau | **Inconnues** | **Non** (FAQ masquée) |
| Matériau PET, couleur vert-bleu, résistance à l'eau | **Non vérifiés** | **Non** (FAQ masquée) |
| Certifications, tests | Aucune information | Non |

Pour publier une spec : passez `verified: true` dans `lib/lumiguard/product.ts` (la FAQ correspondante réapparaît automatiquement).

---

## 5. La landing page (`/lumiguard`)

**Stack** : Next.js 15, React 19, TypeScript, Tailwind, Framer Motion (déjà présents — aucune dépendance ajoutée), Radix Accordion (shadcn), Lucide.

**Architecture réutilisable**
- `lib/lumiguard/product.ts` — source unique : boutique, produit, IDs eComPRO, specs avec drapeau `verified`, annonces, hero, FAQ, SEO.
- `lib/lumiguard/pricing.ts` — packs, calcul en entiers, **contrôle bloquant** contre les prix approuvés (toute dérive fait échouer le build).
- `lib/lumiguard/track.ts` — couche d'événements, variante créative, transmission UTM vers le checkout.
- `components/lumiguard/*` — `AnnouncementBar`, `CinematicHero` + `DayNightToggle`, `ProblemSection`, `ProductReveal`, `BeforeAfterSlider`, `BenefitsGrid`, `HowItWorks`, `UseCaseBentoGrid`, `ProductTechnology`, `ComparisonTable`, `ProductGallery`, `BundleSelector`, `OfferSection` (panneau d'achat + récapitulatif), `Demonstration`, `TrustSection`, `Faq`, `FinalCTA`, `Footer`, `StickyMobileCTA`.
- `components/lumiguard/scene.tsx` — **une seule scène illustrée** (escalier, porte, interrupteur, plinthe) réutilisée partout avec des recadrages : l'avant/après partage exactement la même caméra.

**Copie hero** : reprise mot pour mot (test automatisé).
**Paiement** : le bouton « Commander maintenant » ouvre la fiche eComPRO réelle (`?pack=N&cv=X&utm_*`) où se trouve le vrai formulaire de paiement à la livraison. **Aucun faux formulaire** n'a été construit : il n'existe pas d'API publique de commande documentée, et le point MCP vendeur ne doit pas servir de checkout client. Limite : la sélection du pack doit être refaite sur la fiche (l'app d'offres présélectionnera le Pack Maison si vous l'activez).

**Honnêteté** : visuels étiquetés « illustration », lueur volontairement modérée, démonstration de la décroissance au lieu de témoignages, mention « ne remplace pas un éclairage de secours ».

### Lancer en local
```bash
npm install
```
```bash
npm run build && npm start
```
Puis ouvrir `http://localhost:3000/lumiguard` (variantes : `?cv=B`, `?cv=C`).

---

## 6. Résultats de tests (Playwright, réels)

`scripts/lumiguard-qa.mjs` → **52/52 vérifications réussies** (`docs/lumiguard/qa-results.json`).

- Aucun débordement horizontal à 360, 390, 430, 768, 1024, 1440 px ; CTA du hero visible sans défiler à toutes ces largeurs.
- Titre, sous-titre, CTA et prix de départ identiques au texte approuvé.
- Bascule jour/nuit, curseur avant/après, galerie, FAQ, CTA collant (texte par défaut puis pack choisi).
- **Prix** : 1 → 22 900 · 2 → 38 930 (−6 870, 19 465/rouleau) · 3 → 54 960 (−13 740, 18 320/rouleau) ; quantités 1/2/3 ; lien checkout porteur de `pack=N`.
- Variantes A/B/C : copie hero inchangée, attribution `cv` + `utm_source` transmise.
- Événements `dataLayer` émis, **aucune donnée personnelle**, aucune erreur console.
- Mode mouvement réduit : contenu entièrement visible.
- Poids : `/lumiguard` 19,4 kB de JS propre, 180 kB au premier chargement ; aucune image raster dans la page (SVG inline) → LCP piloté par le texte. Mesure locale uniquement — LCP/INP/CLS réels à mesurer après hébergement.

**Non testé** : commande de test eComPRO (aucun mécanisme de commande test sûr exposé), page publique (blocage géographique), décrément de stock, frais de livraison.

Captures : `docs/lumiguard/screenshots/`.

---

## 7. Suivi et analytics

- Événements poussés dans `window.dataLayer` (préfixe `lg_`) : `hero_cta_click`, `day_night_toggle`, `compare_slider`, `gallery_interaction`, `bundle_select`, `faq_open`, `initiate_checkout`, `whatsapp_click` — tous avec `creative_variant`.
- Si `fbq` / `ttq` / `gtag` sont présents : `InitiateCheckout` / `begin_checkout` en **XAF** avec la valeur du pack. Achat/Lead restent émis par eComPRO → **pas de double conversion**.
- Aucun ID de pixel installé (aucun exposé par le MCP) : réutilisez ceux de la boutique lors de l'hébergement.
- Pour le paiement à la livraison, pilotez sur **commandes confirmées et livrées** (`get_sales_summary` les distingue), pas sur les formulaires soumis.

---

## 8. Test créatif — angle 1 uniquement

Une seule page, une seule copie, un seul prix. Seule l'exécution visuelle du hero varie via `?cv=` :

| Variante | Exécution | Lien d'annonce |
|---|---|---|
| A | Démonstration : lumière → coupure, les repères apparaissent | `…/lumiguard?cv=A&utm_content=A` |
| B | Problème : pièce noire « Où est l'interrupteur ? » puis repères | `…/lumiguard?cv=B&utm_content=B` |
| C | Avant/après de l'escalier, curseur dans le hero | `…/lumiguard?cv=C&utm_content=C` |

À n'activer qu'une fois le pixel vérifié. Ne pas désigner de gagnant sans volume suffisant ; critère final : coût par commande **livrée** et marge.

---

## 9. Neuf créations Meta Ads (non lancées — aucun budget engagé)

Toutes renvoient vers la même landing page. Paiement à la livraison confirmé dans la boutique. Les packs ne sont valables qu'une fois l'étape §3.2 faite.

**1 — Problème direct** · Hook : 💡 Le courant est coupé ?
Texte : Vos escaliers, vos interrupteurs, vos passages… Avec LumiGuard™, marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir. ✨ À partir de 22 900 FCFA. Jusqu'à 20 % de réduction sur nos packs.
Titre : Commandez maintenant, payez à la livraison. · Description : Vos repères, même dans le noir. · CTA : Acheter
Visuel : salon la nuit, marches et encadrement marqués. Vidéo 10 s : interrupteur qu'on éteint → repères visibles. UGC : « Chez nous, le courant saute souvent le soir. J'ai marqué les marches et l'interrupteur. » Situation : coupure en soirée. Hypothèse : le problème nommé en 4 mots arrête le scroll.

**2 — Situation familière** · Hook : Qui n'a jamais cherché son interrupteur dans le noir ?
Texte : Le courant coupe, et la main tâtonne le long du mur. Un contour LumiGuard™ autour de l'interrupteur, et vous savez où poser la main. Dès 22 900 FCFA.
Titre : Payez seulement à la réception. · Description : Repérez l'interrupteur sans chercher. · CTA : Acheter
Visuel : gros plan main + contour lumineux. Vidéo : main qui tâtonne (sans) / qui trouve (avec). UGC : démonstrateur pose le ruban autour de l'interrupteur. Hypothèse : identification immédiate au geste.

**3 — Avant / après** · Hook : Même coupure de courant. Voyez la différence.
Texte : À gauche, un escalier ordinaire. À droite, le même escalier avec LumiGuard™. Même pièce, même obscurité.
Titre : Paiement à la livraison. · Description : Des repères en plus, sans électricité. · CTA : En savoir plus
Visuel : écran partagé même angle. Vidéo : volet glissant. UGC : aucun — démonstration pure. Hypothèse : la preuve visuelle convainc plus que les mots.

**4 — Escalier** · Hook : Quand le courant est coupé, comment repérez-vous vos marches ?
Texte : Marquez le bord de chaque marche. Quand la lumière s'éteint, vos marches restent repérables. Pack Maison : 2 rouleaux à 38 930 FCFA au lieu de 45 800.
Titre : Commandez, réglez à la livraison. · Description : Vos marches, même dans le noir. · CTA : Acheter
Visuel : escalier marqué de nuit. Vidéo : pose sur 3 marches puis extinction. UGC : parent qui équipe l'escalier. Hypothèse : cible familles avec étage.

**5 — Démonstration produit** · Hook : Regardez ce qui se passe quand on éteint la lumière.
Texte : Le jour, LumiGuard™ capte la lumière. Dans le noir, il révèle vos repères. Sans pile, sans prise.
Titre : Payez quand vous recevez. · Description : Se recharge à la lumière. · CTA : Acheter
Visuel : rouleau jour / rouleau nuit. Vidéo continue 8 s de l'extinction, rendu réel non retouché. Hypothèse : la curiosité de l'effet.

**6 — Préparation** · Hook : Préparez votre maison à la prochaine coupure de courant.
Texte : Interrupteurs, marches, passages : quelques minutes de pose aujourd'hui, des repères visibles à la prochaine coupure.
Titre : Paiement à la livraison. · Description : Soyez prêts avant la coupure. · CTA : Acheter
Visuel : rouleau, ciseaux, interrupteur. Vidéo : pose rapide en 3 plans. UGC : « Je l'ai posé un dimanche, prêt pour la semaine. » Hypothèse : motivation d'anticipation.

**7 — Plusieurs usages** · Hook : Un rouleau pour marquer les endroits essentiels de votre maison.
Texte : Escalier, interrupteurs, encadrements de portes, couloir… et même votre boutique. Un ruban, plusieurs repères.
Titre : Réglez à la livraison. · Description : Coupez à la longueur voulue. · CTA : En savoir plus
Visuel : grille de 4 usages. Vidéo : montage de 4 plans de nuit. Hypothèse : valeur perçue par la polyvalence.

**8 — Offre packs** · Hook : Plus de repères, jusqu'à 20 % d'économies.
Texte : 1 rouleau : 22 900 FCFA · 2 rouleaux : 38 930 FCFA (−15 %) · 3 rouleaux : 54 960 FCFA (−20 %, meilleur prix par rouleau).
Titre : Commandez, payez à la livraison. · Description : Équipez toute la maison. · CTA : Acheter
Visuel : 3 cartes de packs. Vidéo : les rouleaux s'empilent 1-2-3. Hypothèse : relève le panier moyen (en reciblage).

**9 — UGC démonstration (script de démonstrateur, pas un témoignage)** · Hook : Depuis que j'ai découvert cette astuce, je sais où marquer mes interrupteurs.
Script : 0–3 s hook face caméra · 3–10 s pose du ruban autour de l'interrupteur et sur une marche · 10–15 s on éteint, rendu réel · 15–20 s « Dès 22 900 FCFA, payé à la livraison ». Mention à l'écran : « Démonstration ».
Titre : Payez à la réception. · Description : Vos repères, même dans le noir. · CTA : Acheter
Hypothèse : le format natif réseau social baisse le coût par clic.

---

## 10. Production visuelle

**Livré** (`public/lumiguard/`) : `og.png` (1200×630), `assets/roll-day.png`, `roll-night.png`, `scene-stairs.png`, `scene-switch.png`, `scene-door.png`, `pack-1/2/3.png` (1080×1080), `hero-mobile.png` (1080×1350). Régénération : `node scripts/lumiguard-assets.mjs`.
Aucun générateur d'images n'était disponible : voici les prompts pour les photos réalistes. **Toujours reproduire le rouleau réel** (forme, largeur, couleur), et ne jamais exagérer la lueur.

Négatif commun : *neon tubes, LED strip, room lit by the tape, glowing walls, sci-fi, cartoon, extra rolls, wrong tape width, text, watermark, distorted hands.*

| # | Visuel | Prompt (EN) | Format |
|---|---|---|---|
| 1 | Hero produit | Premium product photo of a single roll of photoluminescent adhesive tape on a dark slate surface, pale yellow-green tape face, macro texture visible, soft rim light, 85mm f/4, deep green-black backdrop #080D0B, calm and premium | 16:9 |
| 2 | Maison éclairée | Modern apartment living room in Libreville, ivory walls, wooden staircase on the left, doorway and light switch, warm evening lamp light, pale tape strips on stair edges barely noticeable, 35mm eye level | 16:9 |
| 3 | Même maison, coupure | Identical camera and room as #2 during a power outage, moonlight through the window, room in deep blue-green darkness, thin soft green glowing lines on stair edges, door frame and switch outline, glow does not light the walls | 16:9 |
| 4 | Escalier avant/après | Same staircase at night, left half unmarked and hard to read, right half with thin softly glowing step-edge strips, identical framing, 28mm | 4:5 |
| 5 | Interrupteur | Close-up of a white wall switch in darkness, thin glowing outline of photoluminescent tape around the plate, a hand reaching toward it, 50mm | 4:5 |
| 6 | Couloir sombre | Narrow home corridor at night, soft glowing guide line along the baseboard and a door frame, realistic low light | 4:5 |
| 7 | Macro produit | Extreme macro of photoluminescent tape surface, fine pigment grain, edge of the roll, 100mm macro, daylight | 1:1 |
| 8 | Pose en 3 étapes | Triptych: cleaning a step edge with a cloth; applying the tape and pressing it; the same step at night faintly glowing | 4:3 |
| 9 | Texture | Flat lay of tape strips in daylight next to the same strips glowing in darkness, split composition | 1:1 |
| 10 | Usage famille | Gabonese family home in the evening during an outage, parent guiding a child down marked stairs, faces softly lit by moonlight, glow subtle | 4:5 |
| 11 | Commerce | Small shop interior in Libreville at night, marked doorway and step at the entrance, realistic | 4:5 |
| 12 | Dimensions | Roll of tape beside a ruler on a neutral background, measurement visible, clean studio light | 4:3 |
| 13–15 | Packs 1/2/3 | One / two / three identical rolls of the tape arranged on ivory #F5F5EF background, soft shadow, studio | 1:1 |
| 16 | Hero mobile | Vertical framing of #3, staircase and switch, space at top for headline | 9:16 |
| 17 | Fond CTA final | Dark living room with only the thin glowing landmarks visible, large negative space, very low exposure | 16:9 |

---

## 11. Références de design

Les 41 URL **n'ont pas été chargées dans cette session** (le temps a été consacré à l'intégration réelle). La page applique les motifs propres à chaque famille, sans copier de site :
- **Storytelling cinématique** (Radiant Biscuit, GenX, Fizzi, Product Showcase) : hero plein écran, typographie éditoriale XXL, révélation du produit liée au défilement (le rouleau s'illumine en scrollant), transitions de sections sombres/claires.
- **Vitrines e-commerce** (Hydrogen, Bloom, Vercel Shop, ReUI product-detail) : galerie à gauche et panneau d'achat collant, sélecteur de packs en cartes entièrement cliquables (radio), récapitulatif de commande, réassurance sous le CTA.
- **Composants** (React Bits, Magic UI, shadcn, Flowbite) : apparitions au scroll, grille bento interactive, curseur avant/après, accordéon accessible, micro-interactions de boutons, CTA collant mobile.
- **Headless** (Next Commerce, Medusa, Saleor…) : séparation données/composants, checkout délégué au backend de commerce (ici eComPRO).

---

## 12. Fichiers et réglages modifiés

**eComPRO** : 1 produit créé (`cmwzhy9p4013vd8fk3omrw2w1`, BROUILLON, 22 900 XAF, SKU `LUMIGUARD-1R`, description HTML complète). Rien d'autre modifié (pas de thème, contact, livraison, page, ni produit existant).

**Dépôt (branche `claude/upbeat-heisenberg-xeukxz`)** : `app/lumiguard/**`, `components/lumiguard/**`, `lib/lumiguard/**`, `scripts/lumiguard-qa.mjs`, `scripts/lumiguard-assets.mjs`, `public/lumiguard/**`, `docs/lumiguard/**`, `LUMIGUARD.md` ; ajouts dans `tailwind.config.ts` (palette `lg-*`, polices) et `app/globals.css` (transitions de scène). La page Révisio AI existante n'est pas modifiée.

---

## 13. Retour arrière

- **eComPRO** : laisser le produit en BROUILLON ou l'archiver (`update_product status: ARCHIVED`, ou depuis le tableau de bord). Aucune commande ni donnée existante n'est touchée.
- **Code** : `git revert` du commit LumiGuard, ou supprimer les dossiers listés au §12 et les deux ajouts de configuration.

## 14. Ce qu'il reste à décider / fournir

1. Photos réelles du rouleau (ou accès à l'annonce fournisseur) + dimensions, durée et résistance à l'eau vérifiées.
2. Configuration des offres de quantité (§3.2) et des frais de livraison.
3. Hébergement de la landing page (ex. Vercel) et domaine/sous-domaine — non fait sans votre accord.
4. Numéro WhatsApp, pages CGV / confidentialité / livraison.
5. ID de pixel Meta / TikTok / GA4 à réutiliser, et signalement de l'anomalie `currency: USD` à eComPRO.
6. Vérifier le pays de la boutique (TN) et le blocage géographique depuis le Gabon.
