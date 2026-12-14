/* Plauschpartner – Charakter-Porträts (SVG, altersabhängig, animiert) */
(function () {
  const SKIN = { hell: "#f6d7c3", rosig: "#f1c4ab", mittel: "#e0ac88", oliv: "#c98f65", braun: "#a06a45", dunkel: "#6e452c" };
  const HAIR = { pink: "#e47fb0", blau: "#4f7fd6", lila: "#8f5fc8", schwarz: "#22201f", dunkelbraun: "#4a3122", braun: "#7a5236", hellbraun: "#a8784f", blond: "#d9b56f", rot: "#b5502b", grau: "#a9a6a2", weiss: "#e6e3de" };
  const EYES = { braun: "#5b3a24", blau: "#4f7fb8", gruen: "#5c8a52", grau: "#7d8690", hasel: "#8a6a3a" };
  const OUTFIT = ["#c2573d", "#2f6f5e", "#4a6fa5", "#8a5a9e", "#c43d6b", "#b8862b", "#5b6770", "#2b2622"];

  const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 3 C0 -2 -7 -3 -7 2 C-7 6 0 10 0 12 C0 10 7 6 7 2 C7 -3 0 -2 0 3Z"/>`;
  const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -8 L2.4 -2.4 L8 -2.4 L3.6 1.2 L5.2 7 L0 3.6 L-5.2 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.4Z"/>`;
  const PAT = {
    herzen: `<g fill="#fff" opacity=".35">${[[22,30,1.3],[170,24,1],[30,120,1],[176,110,1.4],[14,74,.8],[186,64,.8],[60,14,.8],[142,14,1.1]].map(a => heart(...a)).join("")}</g>`,
    sterne: `<g fill="#fff6c8" opacity=".55">${[[24,26,1.2],[172,30,1],[28,118,.9],[178,112,1.3],[12,70,.7],[188,70,.8],[62,12,.8],[140,12,1]].map(a => star(...a)).join("")}</g>`
  };
  const HAT = {
    muetze: `<g><path d="M46 72 C44 18 156 18 154 72Z" fill="#c4413d"/><path d="M60 40 C80 30 120 30 140 40" stroke="#a8322f" stroke-width="3" fill="none"/><rect x="42" y="62" width="116" height="16" rx="8" fill="#efe7dc"/><circle cx="100" cy="17" r="11" fill="#f5efe7"/></g>`,
    hut: `<g><ellipse cx="100" cy="58" rx="82" ry="15" fill="#d2a85c"/><path d="M62 58 C60 16 140 16 138 58Z" fill="#e2bf78"/><rect x="61" y="44" width="78" height="10" fill="#9b3b2e"/><ellipse cx="100" cy="58" rx="82" ry="15" fill="none" stroke="#b98d43" stroke-width="2"/></g>`,
    cap: `<g><path d="M50 66 C48 20 152 20 150 66Z" fill="#3b6fa8"/><path d="M100 26 L100 66 M72 32 C76 46 78 56 78 66 M128 32 C124 46 122 56 122 66" stroke="#2f5c8e" stroke-width="2" fill="none"/><path d="M96 64 C120 58 160 60 166 70 C150 76 110 74 96 70Z" fill="#2c5683"/><circle cx="100" cy="25" r="4.5" fill="#2c5683"/></g>`,
    krone: `<g><path d="M60 60 L56 24 L77 42 L90 14 L100 36 L110 14 L123 42 L144 24 L140 60Z" fill="#f0c02e" stroke="#b8860b" stroke-width="2.5" stroke-linejoin="round"/><rect x="59" y="52" width="82" height="10" rx="3" fill="#e0aa18"/><circle cx="100" cy="47" r="5" fill="#d6336c"/><circle cx="78" cy="49" r="3.5" fill="#2f8fd6"/><circle cx="122" cy="49" r="3.5" fill="#2fae6a"/></g>`
  };
  const DEKO = {
    blume: `<g transform="translate(142 52)">${[0,72,144,216,288].map(a => `<circle cx="${(8*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(8*Math.sin(a*Math.PI/180)).toFixed(1)}" r="7" fill="#f28db2"/>`).join("")}<circle r="5" fill="#f7d35b"/></g>`,
    schleife: `<g transform="translate(140 44) rotate(18)"><path d="M0 0 L-16 -10 L-16 10Z M0 0 L16 -10 L16 10Z" fill="#d6336c" stroke="#a61e4d" stroke-width="1.5" stroke-linejoin="round"/><circle r="4.5" fill="#a61e4d"/></g>`
  };
  const NECK = {
    schal: `<g><path d="M58 160 C80 176 120 176 142 160 L146 176 C122 194 78 194 54 176Z" fill="#d99a2b"/><path d="M112 178 L130 180 L126 214 L108 212Z" fill="#c4861f"/><path d="M62 168 L140 168 M58 176 L144 176" stroke="#f2c46a" stroke-width="2" opacity=".6"/></g>`,
    kette: `<g fill="#fbf8f2" stroke="#d9cfc0" stroke-width=".8">${Array.from({length: 13}, (_, i) => { const t = i / 12, x = 70 + 60 * t, y = 158 + 20 * Math.sin(Math.PI * t); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6"/>`; }).join("")}</g>`,
    fliege: `<g transform="translate(100 166)"><path d="M0 0 L-17 -10 L-17 10Z M0 0 L17 -10 L17 10Z" fill="#26262b" stroke="#111" stroke-width="1" stroke-linejoin="round"/><rect x="-4.5" y="-5" width="9" height="10" rx="2.5" fill="#3a3a42"/></g>`
  };
  function hex(c) { c = c.replace("#", ""); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
  function mix(a, b, t) { const x = hex(a), y = hex(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
  const shade = (c, t) => mix(c, "#000000", t), light = (c, t) => mix(c, "#ffffff", t);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function defaults(l) {
    l = l || {};
    return {
      gender: l.gender || "weiblich", age: clamp(parseInt(l.age) || 35, 18, 95),
      skin: l.skin || "rosig", hair: l.hair || (l.gender === "männlich" ? "kurz" : "lang"), hairColor: l.hairColor || "braun",
      eyes: l.eyes || "braun", glasses: l.glasses || "keine", beard: l.beard || "keiner", outfit: l.outfit || "#c2573d",
      earrings: !!l.earrings, natural: l.natural !== false, bg: l.bg || l.outfit || "#c2573d", hat: l.hat || "", deko: l.deko || "", neck: l.neck || "", sun: !!l.sun, pattern: l.pattern || ""
    };
  }

  function svg(look, opts) {
    const L = defaults(look), o = opts || {}, id = "a" + Math.random().toString(36).slice(2, 8);
    const age = L.age, male = L.gender === "männlich";
    const skin = SKIN[L.skin] || SKIN.rosig, skinD = shade(skin, .14), skinDD = shade(skin, .28);
    let hc = HAIR[L.hairColor] || HAIR.braun;
    if (L.natural && !["grau","weiss","pink","blau","lila"].includes(L.hairColor)) hc = mix(hc, age > 75 ? "#e2dfda" : "#aeaaa5", clamp((age - 42) / 30, 0, 1) * 0.92);
    const hcD = shade(hc, .25), brow = shade(hc, age > 60 ? .05 : .2);
    const w = (a0, a1) => clamp((age - a0) / (a1 - a0), 0, 1); // Faltenstärke
    const fw = w(38, 75), cw = w(42, 72), nw = w(32, 70), bw = w(55, 85), sag = w(50, 90);
    const faceRy = 55 + sag * 2, jaw = male ? 6 : 2;
    const eyeY = 92, eyeL = 82, eyeR = 118, eyeR_ = 5.2 - w(60, 95) * 1.2;
    const lipC = male ? shade(skin, .3) : mix(shade(skin, .25), "#b2485a", age < 60 ? .45 : .25);
    const p = [];
    p.push(`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="pp-av${o.talk ? " talk" : ""}" role="img" aria-label="Porträt">`);
    p.push(`<defs><radialGradient id="${id}bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${light(L.bg, .55)}"/><stop offset="1" stop-color="${L.bg}"/></radialGradient>
      <radialGradient id="${id}sk" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="${light(skin, .12)}"/><stop offset="1" stop-color="${skinD}"/></radialGradient>
      <linearGradient id="${id}hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light(hc, .12)}"/><stop offset="1" stop-color="${hcD}"/></linearGradient>
      <clipPath id="${id}c"><circle cx="100" cy="100" r="100"/></clipPath></defs>`);
    p.push(`<g clip-path="url(#${id}c)"><rect width="200" height="200" fill="url(#${id}bg)"/>`);
    if (L.pattern) p.push(PAT[L.pattern] || "");
    // Haare hinten
    const longBack = { lang: `<path d="M46 92 C40 150 52 190 70 200 L130 200 C148 190 160 150 154 92 C150 50 50 50 46 92Z" fill="url(#${id}hr)"/>`,
      bob: `<path d="M48 90 C44 125 50 140 60 146 L140 146 C150 140 156 125 152 90 C148 52 52 52 48 90Z" fill="url(#${id}hr)"/>`,
      locken: `<g fill="url(#${id}hr)">${[[52, 100], [148, 100], [50, 125], [150, 125], [58, 146], [142, 146], [70, 158], [130, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17"/>`).join("")}</g>`,
      zopf: `<path d="M70 70 C60 110 62 150 90 175 L110 175 C138 150 140 110 130 70Z" fill="url(#${id}hr)"/>` }[L.hair] || "";
    p.push(`<g transform="translate(100 104) scale(1.12) translate(-100 -100)">`); p.push(longBack);
    // Körper
    p.push(`<g class="pp-body"><path d="M28 200 C30 168 58 152 100 152 C142 152 170 168 172 200Z" fill="${L.outfit}"/>
      <path d="M78 156 L100 176 L122 156 C114 152 86 152 78 156Z" fill="${shade(L.outfit, .18)}"/>
      <rect x="86" y="128" width="28" height="30" rx="10" fill="${skinD}"/>
      <path d="M86 150 C92 160 108 160 114 150 L114 158 C108 166 92 166 86 158Z" fill="${skinDD}" opacity=".35"/></g>`);
    if (L.neck) p.push(NECK[L.neck] || "");
    p.push(`</g><g transform="translate(100 104) scale(1.12) translate(-100 -100)"><g class="pp-head">`);
    // Ohren
    p.push(`<ellipse cx="53" cy="${eyeY + 6}" rx="8" ry="12" fill="${skinD}"/><ellipse cx="147" cy="${eyeY + 6}" rx="8" ry="12" fill="${skinD}"/>`);
    if (L.earrings) p.push(`<circle cx="53" cy="${eyeY + 20}" r="3.2" fill="#e8c15a"/><circle cx="147" cy="${eyeY + 20}" r="3.2" fill="#e8c15a"/>`);
    // Gesicht
    p.push(`<path d="M54 ${eyeY - 10} C54 ${eyeY - 52} 146 ${eyeY - 52} 146 ${eyeY - 10} C146 ${eyeY + 24 + jaw + sag * 3} 124 ${eyeY + faceRy - 18} 100 ${eyeY + faceRy - 14} C76 ${eyeY + faceRy - 18} 54 ${eyeY + 24 + jaw + sag * 3} 54 ${eyeY - 10}Z" fill="url(#${id}sk)"/>`);
    // Wangen
    p.push(`<ellipse cx="74" cy="${eyeY + 22}" rx="10" ry="6" fill="#e06a6a" opacity="${male ? .08 : .18}"/><ellipse cx="126" cy="${eyeY + 22}" rx="10" ry="6" fill="#e06a6a" opacity="${male ? .08 : .18}"/>`);
    // Falten
    const lc = skinDD;
    if (fw > 0) p.push(`<g stroke="${lc}" stroke-linecap="round" fill="none" opacity="${.25 + fw * .45}" stroke-width="1.4"><path d="M78 ${eyeY - 30} Q100 ${eyeY - 34} 122 ${eyeY - 30}"/>${fw > .45 ? `<path d="M82 ${eyeY - 24} Q100 ${eyeY - 27} 118 ${eyeY - 24}"/>` : ""}${fw > .8 ? `<path d="M85 ${eyeY - 36} Q100 ${eyeY - 39} 115 ${eyeY - 36}"/>` : ""}</g>`);
    if (cw > 0) p.push(`<g stroke="${lc}" stroke-linecap="round" fill="none" opacity="${.2 + cw * .45}" stroke-width="1.2"><path d="M66 ${eyeY - 2} l-6 -3 M66 ${eyeY + 2} l-6 2"/><path d="M134 ${eyeY - 2} l6 -3 M134 ${eyeY + 2} l6 2"/></g>`);
    if (nw > 0) p.push(`<g stroke="${lc}" stroke-linecap="round" fill="none" opacity="${.15 + nw * .45}" stroke-width="1.5"><path d="M88 ${eyeY + 20} Q80 ${eyeY + 32} 84 ${eyeY + 42}"/><path d="M112 ${eyeY + 20} Q120 ${eyeY + 32} 116 ${eyeY + 42}"/></g>`);
    if (bw > 0) p.push(`<g stroke="${lc}" fill="none" opacity="${.2 + bw * .4}" stroke-width="1.2"><path d="M74 ${eyeY + 8} Q82 ${eyeY + 12} 90 ${eyeY + 8}"/><path d="M110 ${eyeY + 8} Q118 ${eyeY + 12} 126 ${eyeY + 8}"/></g>`);
    // Augen
    const iris = EYES[L.eyes] || EYES.braun;
    p.push(`<g class="pp-eyes">${[eyeL, eyeR].map(x => `<ellipse cx="${x}" cy="${eyeY}" rx="8.5" ry="${eyeR_ + 1}" fill="#fff"/><circle cx="${x + 0.5}" cy="${eyeY + 0.3}" r="4.6" fill="${iris}"/><circle cx="${x + 0.5}" cy="${eyeY + 0.3}" r="2.3" fill="#1d1715"/><circle cx="${x + 2}" cy="${eyeY - 1.6}" r="1.2" fill="#fff"/>`).join("")}</g>`);
    p.push(`<g stroke="${skinDD}" stroke-width="1.3" fill="none" opacity=".6"><path d="M${eyeL - 9} ${eyeY - 3} Q${eyeL} ${eyeY - 9} ${eyeL + 9} ${eyeY - 3}"/><path d="M${eyeR - 9} ${eyeY - 3} Q${eyeR} ${eyeY - 9} ${eyeR + 9} ${eyeY - 3}"/></g>`);
    if (!male && age < 70) p.push(`<g stroke="#1d1715" stroke-width="1.6" stroke-linecap="round"><path d="M${eyeL + 8} ${eyeY - 4} l3 -2"/><path d="M${eyeR + 8} ${eyeY - 4} l3 -2"/></g>`);
    // Brauen
    const bt = male ? 3.6 : 2.6;
    p.push(`<g stroke="${brow}" stroke-width="${bt}" stroke-linecap="round" fill="none"><path d="M${eyeL - 10} ${eyeY - 13} Q${eyeL} ${eyeY - 18} ${eyeL + 10} ${eyeY - 14}"/><path d="M${eyeR - 10} ${eyeY - 14} Q${eyeR} ${eyeY - 18} ${eyeR + 10} ${eyeY - 13}"/></g>`);
    // Nase
    p.push(`<path d="M100 ${eyeY + 4} Q96 ${eyeY + 18} 94 ${eyeY + 22} Q100 ${eyeY + 26} 106 ${eyeY + 22}" stroke="${skinDD}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>`);
    // Bart
    const bc = mix(hc, brow, .3);
    if (male && L.beard !== "keiner") {
      if (L.beard === "stoppel") p.push(`<path d="M62 ${eyeY + 18} C64 ${eyeY + 52} 84 ${eyeY + 62} 100 ${eyeY + 62} C116 ${eyeY + 62} 136 ${eyeY + 52} 138 ${eyeY + 18} C130 ${eyeY + 40} 118 ${eyeY + 34} 100 ${eyeY + 34} C82 ${eyeY + 34} 70 ${eyeY + 40} 62 ${eyeY + 18}Z" fill="${bc}" opacity=".18"/>`);
      if (L.beard === "vollbart") p.push(`<path d="M58 ${eyeY + 10} C58 ${eyeY + 58} 82 ${eyeY + 72} 100 ${eyeY + 72} C118 ${eyeY + 72} 142 ${eyeY + 58} 142 ${eyeY + 10} C134 ${eyeY + 36} 120 ${eyeY + 30} 100 ${eyeY + 30} C80 ${eyeY + 30} 66 ${eyeY + 36} 58 ${eyeY + 10}Z" fill="${bc}"/>`);
      if (L.beard === "schnauzer" || L.beard === "vollbart") p.push(`<path d="M84 ${eyeY + 30} Q100 ${eyeY + 24} 116 ${eyeY + 30} Q108 ${eyeY + 36} 100 ${eyeY + 33} Q92 ${eyeY + 36} 84 ${eyeY + 30}Z" fill="${shade(bc, .1)}"/>`);
    }
    // Mund
    p.push(`<g class="pp-mouth"><path class="m1" d="M88 ${eyeY + 38} Q100 ${eyeY + 46} 112 ${eyeY + 38}" stroke="${lipC}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse class="m2" cx="100" cy="${eyeY + 41}" rx="7" ry="4.5" fill="${shade(lipC, .3)}"/></g>`);
    // Haare vorne
    const top = eyeY - 50;
    const recede = male ? w(50, 85) : 0;
    const front = {
      kurz: `<path d="M50 ${eyeY - 6} C46 ${top - 10} 154 ${top - 10} 150 ${eyeY - 6} C146 ${top + 18 + recede * 10} 128 ${top + 6 + recede * 12} 100 ${top + 8 + recede * 14} C72 ${top + 6 + recede * 12} 54 ${top + 18 + recede * 10} 50 ${eyeY - 6}Z" fill="url(#${id}hr)"/>`,
      scheitel: `<path d="M50 ${eyeY - 4} C44 ${top - 14} 156 ${top - 14} 150 ${eyeY - 4} C148 ${top + 14} 132 ${top + 10} 116 ${top + 8} C96 ${top + 6} 70 ${top + 24} 52 ${eyeY - 4}Z" fill="url(#${id}hr)"/><path d="M118 ${top - 4} Q110 ${top + 10} 116 ${top + 8}" stroke="${hcD}" fill="none"/>`,
      lang: `<path d="M50 ${eyeY + 4} C42 ${top - 16} 158 ${top - 16} 150 ${eyeY + 4} C146 ${top + 16} 128 ${top + 4} 104 ${top + 4} C86 ${top + 14} 64 ${top + 18} 50 ${eyeY + 4}Z" fill="url(#${id}hr)"/>`,
      bob: `<path d="M48 ${eyeY + 10} C40 ${top - 16} 160 ${top - 16} 152 ${eyeY + 10} C148 ${top + 20} 132 ${top + 14} 100 ${top + 14} C68 ${top + 14} 52 ${top + 20} 48 ${eyeY + 10}Z" fill="url(#${id}hr)"/>`,
      locken: `<g fill="url(#${id}hr)">${[[60, top + 18], [74, top + 4], [92, top - 2], [110, top - 2], [128, top + 4], [142, top + 18], [52, top + 36], [148, top + 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15"/>`).join("")}</g>`,
      dutt: `<circle cx="100" cy="${top - 14}" r="17" fill="url(#${id}hr)"/><path d="M52 ${eyeY - 6} C46 ${top - 12} 154 ${top - 12} 148 ${eyeY - 6} C144 ${top + 16} 126 ${top + 6} 100 ${top + 6} C74 ${top + 6} 56 ${top + 16} 52 ${eyeY - 6}Z" fill="url(#${id}hr)"/>`,
      zopf: `<path d="M52 ${eyeY - 6} C46 ${top - 12} 154 ${top - 12} 148 ${eyeY - 6} C144 ${top + 16} 126 ${top + 6} 100 ${top + 6} C74 ${top + 6} 56 ${top + 16} 52 ${eyeY - 6}Z" fill="url(#${id}hr)"/>`,
      glatze: `<path d="M50 ${eyeY - 4} C50 ${eyeY - 24} 56 ${eyeY - 30} 60 ${eyeY - 30} L60 ${eyeY + 4}Z M150 ${eyeY - 4} C150 ${eyeY - 24} 144 ${eyeY - 30} 140 ${eyeY - 30} L140 ${eyeY + 4}Z" fill="url(#${id}hr)"/><ellipse cx="88" cy="${top + 4}" rx="18" ry="7" fill="#fff" opacity=".18"/>`
    }[L.hair] || "";
    p.push(front);
    // Brille
    if (L.glasses !== "keine") {
      const gc = L.glasses === "gold" ? "#c9a24a" : L.glasses === "rund" ? "#3a3330" : "#2a2522";
      const shape = L.glasses === "rund" ? (x => `<circle cx="${x}" cy="${eyeY}" r="12"/>`) : (x => `<rect x="${x - 13}" y="${eyeY - 9}" width="26" height="18" rx="6"/>`);
      p.push(`<g fill="#ffffff" fill-opacity=".12" stroke="${gc}" stroke-width="2.6">${shape(eyeL)}${shape(eyeR)}<path d="M${eyeL + 12} ${eyeY - 2} Q100 ${eyeY - 7} ${eyeR - 12} ${eyeY - 2}" fill="none"/><path d="M${eyeL - 13} ${eyeY - 2} L55 ${eyeY - 4} M${eyeR + 13} ${eyeY - 2} L145 ${eyeY - 4}" fill="none"/></g>`);
    }
    if (L.sun) p.push(`<g><rect x="${eyeL - 16}" y="${eyeY - 9}" width="32" height="18" rx="8" fill="#1c1c1f" opacity=".93"/><rect x="${eyeR - 16}" y="${eyeY - 9}" width="32" height="18" rx="8" fill="#1c1c1f" opacity=".93"/><path d="M${eyeL + 16} ${eyeY - 3} L${eyeR - 16} ${eyeY - 3} M${eyeL - 16} ${eyeY - 4} L52 ${eyeY - 7} M${eyeR + 16} ${eyeY - 4} L148 ${eyeY - 7}" stroke="#1c1c1f" stroke-width="3" fill="none"/><path d="M${eyeL - 10} ${eyeY - 4} l6 -3 M${eyeR - 10} ${eyeY - 4} l6 -3" stroke="#fff" stroke-width="2" opacity=".5"/></g>`);
    if (L.deko) p.push(DEKO[L.deko] || "");
    if (L.hat) p.push(HAT[L.hat] || "");
    p.push(`</g></g></g></svg>`);
    return p.join("");
  }

  const CSS = `.pp-av{display:block;width:100%;height:100%}
.pp-av .pp-eyes{transform-origin:100px 92px;animation:ppBlink 5.5s infinite}
.pp-av .pp-head{transform-origin:100px 150px;animation:ppIdle 7s ease-in-out infinite}
.pp-av .pp-body{transform-origin:100px 200px;animation:ppBreath 5s ease-in-out infinite}
.pp-av .m2{opacity:0}.pp-av.talk .m1{animation:ppTalk1 .32s infinite alternate}.pp-av.talk .m2{animation:ppTalk2 .32s infinite alternate}
@keyframes ppBlink{0%,93%,100%{transform:scaleY(1)}95.5%{transform:scaleY(.08)}}
@keyframes ppIdle{0%,100%{transform:rotate(0) translateY(0)}30%{transform:rotate(1.6deg) translateY(-1px)}70%{transform:rotate(-1.2deg) translateY(.5px)}}
@keyframes ppBreath{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.015)}}
@keyframes ppTalk1{from{opacity:1}to{opacity:0}}@keyframes ppTalk2{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.pp-av *{animation:none!important}}`;
  if (typeof document !== "undefined" && !document.getElementById("pp-av-css")) { const st = document.createElement("style"); st.id = "pp-av-css"; st.textContent = CSS; document.head.appendChild(st); }

  const api = { svg, SKIN, HAIR, EYES, OUTFIT, defaults };
  if (typeof window !== "undefined") window.PPAvatar = api;
  if (typeof module !== "undefined") module.exports = api;
})();
