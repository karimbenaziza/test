// Builds the LumiGuard™ landing page as eComPRO-safe product-description HTML.
//
// eComPRO limits (tested 2026-11-27):
//  - description ≤ 20 000 characters
//  - kept: div/p/h2/span/b/s/table/inline <svg> basic shapes + paths, inline `style`
//  - stripped: <style>, <script>, inputs, <details>, SVG filters/gradients/ids,
//    external <img> (only cdn.myecompro.shop survives); links forced to new tab
// So: inline styles only, no links, no JS; glow = translucent halo paths;
// responsive via auto-fit grids + clamp().
//
//   node scripts/lumiguard-ecompro-description.mjs > docs/lumiguard/ecompro-description.html

const LIMIT = 19900; // eComPRO hard cap is 20 000
const UNIT = 22900;
const APPROVED = [22900, 38930, 54960];
const PACKS = [
  { name: "Pack Découverte", rolls: 1, pct: 0, pitch: "Pour équiper vos premiers endroits essentiels." },
  { name: "Pack Maison", rolls: 2, pct: 15, pitch: "Pour équiper plusieurs endroits de votre maison.", badge: "Notre recommandation" },
  { name: "Pack Complet", rolls: 3, pct: 20, pitch: "Pour équiper davantage de pièces, plusieurs étages ou votre commerce.", badge: "Meilleur prix par rouleau" },
].map((p, i) => {
  const regular = UNIT * p.rolls, total = (regular * (100 - p.pct)) / 100;
  if (total !== APPROVED[i]) throw new Error(`price drift ${p.name}`);
  return { ...p, regular, total, save: regular - total };
});
const f = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;

// palette
const G = "#B8FF65", NIGHT = "#080D0B", FOREST = "#10251A", IVORY = "#F5F5EF";
const DIM = "#B5B8B2", INK = NIGHT, INKD = "#5B5F5C", LINE = "#E6E7E4";

// ——— SVG: rects as one path ———
const R = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}z`;
const path = (d, fill, op) => `<path d="${d}" fill="${fill}"${op ? ` opacity="${op}"` : ""}/>`;
const STEPS = Array.from({ length: 7 }, (_, i) => ({ y: 720 - (i + 1) * 60, w: 560 - i * 78, nose: 640 - (i + 1) * 78 }));
const stepBodies = STEPS.map((t) => R(80, t.y, t.w, 60)).join("");
const stepEdges = STEPS.map((t) => R(t.nose, t.y, 78, 5)).join("");
const stepStrips = STEPS.map((t) => [t.nose + 4, t.y, 74, 9]);
const rail = `<path d="M160 250L660 610" stroke="#2D3933" stroke-width="8"/>`;
const glow = (list, k = 1) =>
  path(list.map(([x, y, w, h]) => R(x - 5, y - 5, w + 10, h + 10)).join(""), G, (0.18 * k).toFixed(2)) +
  path(list.map(([x, y, w, h]) => R(x, y, w, h)).join(""), G, (0.3 + 0.65 * k).toFixed(2));
const svg = (vb, body, label) =>
  `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" style="display:block;width:100%;height:auto;aspect-ratio:4/3;border-radius:18px">${body}</svg>`;

function stairs(marked, label) {
  return svg("40 250 640 480", path(R(0, 0, 1600, 900), "#18211D") + path(R(0, 720, 1600, 180), "#111814") + path(stepBodies, "#202B25") + path(stepEdges, "#2C3832") + rail + (marked ? glow(stepStrips) : ""), label);
}

function room() {
  const body =
    path(R(0, 0, 1600, 900), "#18211D") + path(R(0, 720, 1600, 180), "#111814") +
    path(R(1190, 150, 250, 300), "#25302A") + path(R(1204, 164, 222, 272), "#0D1820") +
    path(R(1120, 620, 400, 90), "#1B2520") + path(R(760, 256, 200, 464), "#090D0B") + path(R(1032, 430, 44, 72), "#2A352F") +
    path(stepBodies, "#202B25") + path(stepEdges, "#2C3832") + rail +
    glow([...stepStrips, [748, 248, 12, 472], [960, 248, 12, 472], [748, 244, 224, 12], [1018, 418, 72, 10], [1018, 504, 72, 10], [1018, 418, 10, 96], [1080, 418, 10, 96], [990, 708, 610, 7], [772, 712, 176, 6]]);
  return svg("20 150 1140 760", body, "Coupure de courant : repères visibles");
}

const roll = (w) =>
  `<svg viewBox="0 0 240 200" width="${w}" style="display:block;margin:0 auto;max-width:100%;height:auto" aria-hidden="true"><ellipse cx="110" cy="94" rx="96" ry="74" fill="${G}" opacity=".15"/><path d="M170 120C196 150 214 168 236 176L232 190C206 182 184 164 160 134z" fill="${G}"/><path d="M40 80v40a70 44 0 0 0 140 0v-40z" fill="#8FD14A"/><ellipse cx="110" cy="80" rx="70" ry="44" fill="${G}"/><ellipse cx="110" cy="82" rx="28" ry="17" fill="#101A15"/></svg>`;

// ——— HTML helpers: cards set color/size once; children inherit ———
const card = (bg, fg, inner, x = "") => `<div style="background:${bg};color:${fg};border-radius:24px;padding:clamp(18px,5vw,28px);margin:0 0 12px;font-size:14.5px;line-height:1.55;${x}">${inner}</div>`;
const eb = (t, c = G) => `<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${c}">${t}</p>`;
const h2 = (t, c, size = "clamp(26px,6.4vw,34px)") => `<h2 style="margin:0 0 10px;font-size:${size};line-height:1.05;font-weight:800;color:${c}">${t}</h2>`;
const pill = (t, bg, fg) => `<span style="display:inline-block;margin:4px 4px 0 0;padding:5px 11px;border-radius:99px;background:${bg};color:${fg};font-size:12.5px;font-weight:700">${t}</span>`;
const grid = (min, items) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${min}px,1fr));gap:8px;margin:12px 0">${items.join("")}</div>`;
const tile = (bg, t, d, tc) => `<div style="background:${bg};border-radius:14px;padding:12px"><b style="color:${tc}">${t}</b><br>${d}</div>`;
const LIGHT = (inner, bg = IVORY) => card(bg, INKD, inner, `border:1px solid ${LINE}`);
const DARK = (inner, bg = NIGHT, x = "") => card(bg, DIM, inner, x);
const note = (t) => `<p style="font-size:12px;color:#7E837F">${t}</p>`;

const o = [];

// 01 Hero
o.push(DARK(
  eb("LumiGuard™ · Ruban photoluminescent") +
  h2("Le courant est coupé ? Gardez vos repères.", IVORY, "clamp(32px,8.4vw,44px)") +
  `<p>Vos escaliers, vos interrupteurs, vos zones de passage. Marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir.</p>` +
  room() +
  `<p>À partir de <b style="font-size:26px;color:${IVORY}">22 900 FCFA</b></p>` +
  pill("Payez à la livraison", G, NIGHT) + pill("Livraison offerte", "#26302B", IVORY) +
  note("Illustration. La lueur réelle dépend de la lumière reçue avant la coupure.")
));

// 03 Problem
o.push(DARK(
  h2("Il suffit que le courant soit coupé…", IVORY) +
  `<p>Vous cherchez l'interrupteur à tâtons. Vous avancez avec précaution dans le couloir. Vous essayez de distinguer les marches de l'escalier.</p><p>Des gestes habituellement simples deviennent moins évidents dans le noir.</p>` +
  grid(130, ["Où est l'interrupteur ?", "Où commence la prochaine marche ?", "Où se trouve le passage ?"].map((q) => `<div style="border-left:3px solid ${G};padding-left:10px;font-weight:700;color:${IVORY}">${q}</div>`)) +
  `<p style="font-size:21px;line-height:1.2;font-weight:800;color:${IVORY}">Et si vos repères restaient visibles, <span style="color:${G}">même sans électricité ?</span></p>`,
  FOREST
));

// 04 Reveal
o.push(DARK(
  grid(200, [
    roll(170),
    `<div>${h2("Voici LumiGuard™.", IVORY)}<p><b style="color:${IVORY}">Le ruban photoluminescent qui vous aide à retrouver les endroits essentiels de votre maison dans l'obscurité.</b></p><p>Marquez les surfaces importantes de votre quotidien et créez des repères visuels lorsque la lumière disparaît.</p></div>`,
  ])
));

// 05 Before / after + 12 demonstration
o.push(DARK(
  h2("Même maison. Même coupure. Des repères en plus.", IVORY) +
  grid(150, [
    `<div>${stairs(false, "Sans LumiGuard™")}<b>Sans LumiGuard™</b></div>`,
    `<div>${stairs(true, "Avec LumiGuard™")}<b style="color:${G}">Avec LumiGuard™</b></div>`,
  ]) +
  h2("La différence se voit quand la lumière s'éteint.", IVORY, "20px") +
  `<p>Une démonstration honnête : la lueur est la plus nette au moment de la coupure, puis elle s'atténue progressivement.</p>` +
  grid(100, [["Juste après l'extinction", 1], ["Un peu plus tard", 0.55], ["Plus tard dans la nuit", 0.25]].map(([t, k]) =>
    `<div style="font-size:12.5px"><span style="display:block;height:8px;border-radius:4px;background:${G};opacity:${k}"></span>${t}</div>`))
));

// 06 Benefits
o.push(LIGHT(
  h2("Quand tout s'éteint, l'essentiel reste repérable.", INK) +
  grid(150, [
    ["Retrouvez vos interrupteurs", "Identifiez plus facilement leur emplacement sans chercher à tâtons."],
    ["Repérez vos marches", "Marquez les contours de vos escaliers pour mieux les distinguer dans l'obscurité."],
    ["Identifiez vos passages", "Créez des repères autour des endroits importants de votre maison."],
    ["Une installation simple", "Coupez à la longueur voulue, retirez la protection, appuyez sur une surface propre et sèche."],
    ["Sans branchement électrique", "Ni pile, ni câble, ni prise : le ruban se recharge à la lumière."],
    ["Plusieurs utilisations", "Adaptez vos repères aux surfaces compatibles de votre maison ou de votre commerce."],
  ].map(([t, d]) => tile("#fff", t, d, INK)))
));

// 07 How it works
o.push(LIGHT(
  h2("Le jour, il capte la lumière. Dans le noir, il révèle vos repères.", INK) +
  grid(150, [
    ["01 — Installez", "Placez LumiGuard™ sur une surface propre, sèche et compatible, selon les instructions de pose."],
    ["02 — Exposez à la lumière", "Laissez le matériau photoluminescent absorber la lumière du jour ou celle de vos lampes."],
    ["03 — Retrouvez vos repères", "Lorsque la lumière s'éteint, les zones marquées restent visibles pendant une durée variable."],
  ].map(([t, d], i) => (i === 2 ? `<div style="background:${NIGHT};color:${DIM};border-radius:14px;padding:12px"><b style="color:${G}">${t}</b><br>${d}</div>` : tile("#fff", t, d, FOREST)))) +
  `<p><b style="color:${INK}">À savoir.</b> La lueur est la plus forte juste après l'extinction, puis elle diminue progressivement. Plus le ruban reçoit de lumière avant la coupure, plus vos repères restent visibles longtemps. LumiGuard™ est une aide au repérage : il n'éclaire pas une pièce et ne remplace ni une lampe, ni un éclairage de secours.</p>`
));

// 08 Use cases
o.push(DARK(
  h2("Un rouleau. Plusieurs façons de garder vos repères.", IVORY) +
  grid(140, [
    ["Escaliers", "Repérez plus facilement le bord de vos marches."],
    ["Interrupteurs", "Retrouvez leur emplacement dans l'obscurité."],
    ["Encadrements de portes", "Identifiez les passages importants."],
    ["Couloirs", "Créez des repères le long des zones de circulation."],
    ["Chambres", "Marquez les endroits utiles pendant la nuit."],
    ["Garages", "Repérez les zones compatibles avec le produit."],
    ["Boutiques", "Identifiez certains endroits importants de votre commerce."],
  ].map(([t, d]) => `<p style="margin:0"><b style="color:${G}">${t}</b><br>${d}</p>`))
));

// 09 Product + 10 comparison

o.push(LIGHT(
  h2("Une idée simple, pensée pour votre quotidien.", INK) +
  `<p><b style="color:${INK}">Ruban adhésif photoluminescent.</b> Sans pile ni prise : il se recharge à la lumière. Se découpe aux ciseaux. Dans le noir, la lueur est la plus forte à l'extinction puis décroît.</p>` +
  h2("Tous les rubans ne se ressemblent pas.", INK, "22px") +
  `<table style="width:100%;border-spacing:4px 8px;font-size:13px;vertical-align:top"><tr><td></td><td><b style="color:${INK}">Ruban ordinaire</b></td><td><b style="color:${FOREST}">LumiGuard™</b></td></tr>` +
  [
    ["Visible à la lumière", "Oui", "Oui, teinte claire discrète"],
    ["Visible dans le noir", "Non", "Oui, durée variable"],
    ["Pose", "Adhésive", "Adhésive, se découpe aux ciseaux"],
    ["Électricité", "Aucune", "Aucune"],
    ["Limite", "Invisible sans lumière", "Doit avoir reçu de la lumière ; la lueur décroît"],
  ].map(([k, a, b]) => `<tr><td>${k}</td><td>${a}</td><td><b style="color:${INK}">${b}</b></td></tr>`).join("") +
  `</table>`
));

// 11 Offer + 13 trust
o.push(LIGHT(
  h2("Plus de repères. Plus d'économies.", INK) +
  `<p>Choisissez le pack adapté à votre maison et profitez jusqu'à 20 % de réduction.</p>` +
  PACKS.map((k) => {
    const rec = k.rolls === 2;
    return `<div style="position:relative;margin-top:${k.badge ? 18 : 10}px;padding:12px 14px;border-radius:16px;background:#fff;border:${rec ? 2 : 1}px solid ${rec ? NIGHT : LINE}">` +
      (k.badge ? `<span style="position:absolute;top:-11px;right:12px;padding:2px 10px;border-radius:99px;font-size:11px;font-weight:800;background:${rec ? G : NIGHT};color:${rec ? NIGHT : G}">${k.badge}</span>` : "") +
      `<b style="color:${INK}">${k.name.toUpperCase()}</b> · ${k.rolls} rouleau${k.rolls > 1 ? "x" : ""}<br>` +
      `<b style="font-size:20px;color:${INK}">${f(k.total)}</b>${k.pct ? ` <s>${f(k.regular)}</s>` : ""}<br>${k.pitch}` +
      (k.pct ? `<br><b style="color:${FOREST}">Économisez ${f(k.save)} — ${k.pct} %</b>` : "") +
      `</div>`;
  }).join("") +
  h2("Commandez en toute simplicité.", INK, "20px").replace("margin:0 0 10px", "margin:18px 0 6px") +
  grid(140, [
    ["Paiement à la livraison", "Réglez votre commande lorsque vous la recevez."],
    ["Livraison offerte", "Aucun frais de livraison à payer."],
    ["Commande simple", "Choisissez votre pack dans le bloc de commande et cliquez sur « Commander »."],
  ].map(([t, d]) => tile("#fff", t, d, FOREST))),
  "#FBFBF7"
));

// 14 FAQ (verified answers only)
const FAQ = [
  ["Comment fonctionne LumiGuard™ ?", "Le ruban contient un pigment photoluminescent : il absorbe la lumière (soleil ou lampes), puis la restitue doucement dans le noir."],
  ["Combien de temps reste-t-il visible dans le noir ?", "Cela dépend de la lumière reçue avant la coupure. La lueur est la plus forte juste après l'extinction, puis elle diminue progressivement."],
  ["Est-ce qu'il fonctionne pendant une coupure de courant ?", "Oui. Il ne dépend pas de l'électricité : il restitue la lumière absorbée avant la coupure."],
  ["Faut-il utiliser des piles ou le brancher ?", "Non. Pas de pile, pas de câble, pas de prise."],
  ["Combien de temps faut-il l'exposer à la lumière ?", "La lumière du jour ou un bon éclairage pendant la journée suffit. Plus la lumière est forte et longue, plus la lueur est nette le soir."],
  ["Sur quelles surfaces peut-on l'installer ?", "Surfaces propres, sèches et lisses : marches, contour d'interrupteur, encadrement de porte, plinthe."],
  ["Peut-on le découper ?", "Oui, aux ciseaux, à la longueur voulue."],
  ["Peut-on l'utiliser à l'extérieur ?", "Nous le recommandons pour un usage intérieur."],
  ["Quel pack choisir ?", "Découverte pour un premier escalier, Maison pour plusieurs endroits, Complet pour plusieurs pièces, étages ou un commerce (meilleur prix par rouleau)."],
  ["Comment passer commande ?", "Choisissez votre pack, cliquez sur « Commander », puis indiquez nom, téléphone et adresse. Nous vous appelons pour confirmer."],
  ["Puis-je payer à la livraison ?", "Oui, vous payez à la réception."],
  ["Quels sont les frais de livraison ?", "La livraison est offerte."],
];
o.push(LIGHT(
  h2("Vous avez des questions ?", INK) +
  FAQ.map(([q, a]) => `<p><b style="color:${INK}">${q}</b><br>${a}</p>`).join(""),
  "#fff"
));

// 15 Final CTA
o.push(DARK(
  h2(`La prochaine fois que le courant sera coupé, <span style="color:${G}">gardez vos repères.</span>`, IVORY, "clamp(28px,7vw,38px)") +
  `<p>Vos interrupteurs, vos marches, vos passages : rendez les endroits essentiels de votre maison plus faciles à identifier dans l'obscurité.</p>` +
  `<p>À partir de <b style="font-size:24px;color:${IVORY}">22 900 FCFA</b> · jusqu'à −20 % avec nos packs</p>` +
  pill("Commandez maintenant, payez à la livraison", G, NIGHT) + pill("Livraison offerte", "#26302B", IVORY),
  NIGHT, "text-align:center"
));

const html = `<div style="margin:8px 0 0">${o.join("\n")}</div>`;
if (html.length >= LIMIT && !process.env.NOLIMIT) {
  console.error(`Too long: ${html.length} ≥ ${LIMIT}`);
  process.exit(1);
}
process.stdout.write(html);
