// LumiGuard™ landing page v2 for the eComPRO product description:
// Securimax-style emoji copy + the 9 product visuals already on the store CDN.
// Only cdn.myecompro.shop images survive the store's sanitizer; limit 20 000 chars.
//
//   node scripts/lumiguard-ecompro-landing.mjs > docs/lumiguard/ecompro-landing.html

const CDN = "https://cdn.myecompro.shop/uploads/cmw8eyooi03gx7rw06rroofsk/";
const IMG = {
  closing: "3d7bdd10-4574-463a-a92a-959961fc7040",
  install: "477459d1-314e-4427-a401-46a70781958d",
  noPower: "e3484986-be9c-4558-be99-7601fde5f58a",
  stairs: "f633a43f-7404-4266-8607-1c099e941726",
  door: "ca7cb1d4-1c93-472c-96a6-ccaddf7a43e3",
  switch: "78e8c938-0f94-4f74-8087-17dab65123e1",
  dayNight: "5600e81f-4135-450f-b9a8-e006e10c7805",
  packshot: "0d72ac9c-5ac4-47b2-b77c-5cb982eaaedd",
  packs: "b53b18e4-72d2-4012-bf95-8f84286f0f77",
};

// Approved prices, asserted.
const UNIT = 22900;
const PACKS = [
  ["Pack Découverte", 1, 0],
  ["Pack Maison", 2, 15],
  ["Pack Complet", 3, 20],
].map(([name, rolls, pct]) => {
  const regular = UNIT * rolls, total = (regular * (100 - pct)) / 100;
  return { name, rolls, pct, regular, total, save: regular - total };
});
if (PACKS.map((p) => p.total).join() !== "22900,38930,54960") throw new Error("price drift");
const f = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;

// Unicode bold for the hook line (same device as Securimax).
const bold = (s) =>
  [...s].map((ch) => {
    if (ch >= "A" && ch <= "Z") return String.fromCodePoint(0x1d5d4 + ch.charCodeAt(0) - 65);
    if (ch === "É") return String.fromCodePoint(0x1d5d4 + 4) + "́";
    if (ch === "È") return String.fromCodePoint(0x1d5d4 + 4) + "̀";
    return ch;
  }).join("");

const G = "#B8FF65", NIGHT = "#080D0B", FOREST = "#10251A";
const imgTag = (k, alt) => `<img src="${CDN}${IMG[k]}.png" alt="${alt}" style="display:block;width:100%;height:auto;border-radius:20px;margin:14px 0" />`;
// On the standalone page, key visuals are clickable and lead to the order form.
const LINKED = new Set(["packshot", "packs", "closing"]);
const img = (k, alt) =>
  process.argv.includes("--page") && LINKED.has(k)
    ? `<a href="https://littledakar.com/products/lumiguard-vos-reperes-meme-dans-le-noir">${imgTag(k, alt)}</a>`
    : imgTag(k, alt);
const P = (t) => `<p>${t}</p>`;
const PAGE = process.argv.includes("--page");
// Content pages strip background/padding/line-height (tested live): plain dark text there.
const box = (inner, bg = NIGHT) =>
  PAGE ? `<div style="margin:14px 0">${inner.replaceAll(`color:${G}`, `color:${FOREST}`)}</div>` : `<div style="background:${bg};color:#F5F5EF;border-radius:20px;padding:18px 20px;margin:14px 0">${inner}</div>`;
const h = (t) => `<p style="font-size:20px;line-height:1.25;font-weight:800;margin:22px 0 8px">${t}</p>`;

// `--page`: standalone content page (no order box), so add order buttons.
const PRODUCT_URL = "https://littledakar.com/products/lumiguard-vos-reperes-meme-dans-le-noir";
const cta = (label = "🛒 Commander maintenant") =>
  PAGE
    ? // Content pages also strip background/border/padding/box-shadow from links, so the
    // call to action is a large underlined link (opens the product page).
    `<p style="text-align:center;margin:18px 0"><a href="${PRODUCT_URL}" style="color:${FOREST};font-weight:800;font-size:21px;text-decoration:underline">👉 ${label.replace(/^🛒 /, "")} →</a></p><p style="text-align:center;font-size:13px;margin:0 0 14px">🚚 Livraison offerte · 💵 Paiement à la livraison</p>`
    : "";

const o = [];

// Hook (approved hero, bold)
if (!PAGE) o.push(P(`${bold("LE COURANT EST COUPÉ ? GARDEZ VOS REPÈRES.")} 💡🔌`));
o.push(P("Vos escaliers, vos interrupteurs, vos zones de passage. Marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir. 🏠🌙"));
o.push(img("packshot", "Rouleau LumiGuard™ dans le noir"));
o.push(PAGE ? `<p style="text-align:center">À partir de <b style="font-size:22px">22 900 FCFA</b></p>` + cta() : "");

// Problem
o.push(h("😩 Il suffit que le courant soit coupé…"));
o.push(P("Vous cherchez l'interrupteur à tâtons. Vous avancez avec précaution dans le couloir. Vous essayez de distinguer les marches de l'escalier. Des gestes habituellement simples deviennent moins évidents dans le noir."));
o.push(box(`<p style="margin:0 0 6px">❓ Où est l'interrupteur ?</p><p style="margin:0 0 6px">❓ Où commence la prochaine marche ?</p><p style="margin:0 0 10px">❓ Où se trouve le passage ?</p><p style="margin:0;font-weight:800">Et si vos repères restaient visibles, <span style="color:${G}">même sans électricité ?</span></p>`));

// Reveal
o.push(P(`🔥 Découvrez <b>LumiGuard™</b>, le ruban photoluminescent qui vous aide à retrouver les endroits essentiels de votre maison dans l'obscurité !`));
o.push(img("dayNight", "LumiGuard™ le jour et dans le noir"));
o.push(P("💡 <b>Le jour, il capte la lumière. Dans le noir, il révèle vos repères.</b>"));
o.push(cta("Je veux garder mes repères"));

// Benefits with visuals
o.push(h("✨ Quand tout s'éteint, l'essentiel reste repérable"));
o.push(P("✅ <b>Retrouvez vos interrupteurs</b> : identifiez plus facilement leur emplacement sans chercher à tâtons."));
o.push(img("switch", "Contour d'interrupteur marqué avec LumiGuard™"));
o.push(P("✅ <b>Repérez vos marches</b> : marquez les contours de vos escaliers pour mieux les distinguer dans l'obscurité."));
o.push(img("stairs", "Bords de marches marqués avec LumiGuard™"));
o.push(P("✅ <b>Identifiez vos passages</b> : créez des repères autour des endroits importants de votre maison."));
o.push(img("door", "Encadrement de porte marqué avec LumiGuard™"));
o.push(P("✅ <b>Sans branchement électrique</b> : ni pile, ni câble, ni prise, le ruban se recharge à la lumière."));
o.push(img("noPower", "LumiGuard™ sans pile ni prise"));
o.push(P("✅ <b>Une installation simple</b> : coupez à la longueur voulue, retirez la protection, appuyez sur une surface propre et sèche."));
o.push(img("install", "Installation de LumiGuard™ en 3 étapes"));
o.push(P("✅ <b>Plusieurs utilisations</b> : escaliers, interrupteurs, encadrements de portes, couloirs, chambres, garages et boutiques."));

// Honest note
o.push(box(`<p style="margin:0">ℹ️ <b>À savoir</b> : la lueur est la plus forte juste après l'extinction, puis elle diminue progressivement. Plus le ruban reçoit de lumière avant la coupure, plus vos repères restent visibles longtemps. LumiGuard™ est une aide au repérage : il n'éclaire pas une pièce et ne remplace ni une lampe, ni un éclairage de secours.</p>`, FOREST));

// Offer
o.push(h("🎁 Plus de repères. Plus d'économies."));
o.push(P("Choisissez le pack adapté à votre maison et profitez jusqu'à 20 % de réduction :"));
o.push(img("packs", "Packs LumiGuard™ : 1, 2 ou 3 rouleaux"));
o.push(
  PACKS.map((p) =>
    P(`${p.rolls === 2 ? "⭐" : "📦"} <b>${p.name}</b> — ${p.rolls} rouleau${p.rolls > 1 ? "x" : ""} : <b>${f(p.total)}</b>${p.pct ? ` <s>${f(p.regular)}</s> (économisez ${f(p.save)}, −${p.pct} %)` : ""}${p.rolls === 2 ? " — notre recommandation" : p.rolls === 3 ? " — meilleur prix par rouleau" : ""}`)
  ).join("")
);

o.push(cta("🛒 Choisir mon pack"));

// Trust
o.push(box(`<p style="margin:0 0 6px">🚚 <b>Livraison offerte</b></p><p style="margin:0 0 6px">💵 <b>Paiement à la livraison</b> : rien à payer maintenant</p><p style="margin:0">📞 <b>Nous vous appelons pour confirmer</b> votre commande</p>`));

// FAQ
o.push(h("❓ Vous avez des questions ?"));
[
  ["Comment fonctionne LumiGuard™ ?", "Le ruban contient un pigment photoluminescent : il absorbe la lumière (soleil ou lampes), puis la restitue doucement dans le noir."],
  ["Est-ce qu'il fonctionne pendant une coupure de courant ?", "Oui. Il ne dépend pas de l'électricité : il restitue la lumière absorbée avant la coupure."],
  ["Combien de temps reste-t-il visible ?", "Cela dépend de la lumière reçue avant la coupure. La lueur est la plus forte au début, puis elle diminue progressivement."],
  ["Faut-il des piles ou le brancher ?", "Non. Pas de pile, pas de câble, pas de prise."],
  ["Sur quelles surfaces l'installer ?", "Surfaces propres, sèches et lisses : marches, contour d'interrupteur, encadrement de porte, plinthe."],
  ["Peut-on le découper ?", "Oui, aux ciseaux, à la longueur voulue."],
  ["Peut-on l'utiliser à l'extérieur ?", "Nous le recommandons pour un usage intérieur."],
  ["Quel pack choisir ?", "Découverte pour un premier escalier, Maison pour plusieurs endroits, Complet pour plusieurs pièces, étages ou un commerce."],
  ["Comment commander ?", "Choisissez votre pack, cliquez sur « Commander », indiquez nom, téléphone et adresse. Vous payez à la livraison, et la livraison est offerte."],
].forEach(([q, a]) => o.push(P(`<b>${q}</b><br />${a}`)));

// Final CTA
o.push(img("closing", "Le courant est coupé ? Gardez vos repères."));
o.push(P("❤️ <b>La prochaine fois que le courant sera coupé, gardez vos repères.</b>"));
o.push(P("🛒 <b>Commandez votre LumiGuard™ dès maintenant, à partir de 22 900 FCFA : livraison offerte et paiement à la livraison !</b> ✨"));
o.push(cta());

const html = o.join("\n");
if (html.length >= 19900) {
  console.error(`Too long: ${html.length}`);
  process.exit(1);
}
process.stdout.write(html);
