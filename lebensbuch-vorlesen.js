/* Plauschpartner – Vorlesebuch (01.01.2027)
   Zeigt das Lebensbuch als Buch mit Umblätter-Animation; eine KI-Stimme liest Seite für Seite vor.
   Aufruf: PPVorlesebuch.open({title, sub, widmung, kapitel:[{t, text, fotos:[{src,cap}]}], speak:{uid, code, voice}})
   Ohne speak (z. B. Vorschau auf der Lebensbuch-Seite) wird die Stimme des Geräts benutzt. */
(function () {
  "use strict";
  var CSS = ""
    + ".vb{position:fixed;inset:0;z-index:60;background:radial-gradient(circle at 50% 30%,#4a3426,#1f140d);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;animation:vbIn .35s ease}"
    + "@keyframes vbIn{from{opacity:0}to{opacity:1}}"
    + ".vb-top{position:absolute;top:10px;left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;color:#f4e7d3;font:600 15px system-ui,sans-serif}"
    + ".vb-x{background:rgba(255,255,255,.14);border:0;color:#fff;width:42px;height:42px;border-radius:50%;font-size:20px;cursor:pointer}"
    + ".vb-stage{position:relative;width:min(92vw,520px);aspect-ratio:148/210;max-height:76vh;perspective:2200px}"
    + ".vb-page{position:absolute;inset:0;background:linear-gradient(90deg,#efe4cf 0,#fbf6ec 7%,#fffdf8 50%,#fbf6ec 100%);border-radius:4px 10px 10px 4px;box-shadow:0 18px 50px rgba(0,0,0,.45),inset 8px 0 18px -10px rgba(80,50,20,.35);padding:9% 9% 11%;overflow:hidden;font-family:Georgia,'Times New Roman',serif;color:#2b2118;transform-origin:left center;backface-visibility:hidden}"
    + ".vb-page h1{font-size:clamp(22px,5vw,32px);text-align:center;margin:28% 0 10px;font-weight:600}"
    + ".vb-page h2{font-size:clamp(17px,3.6vw,22px);margin:0 0 12px;border-bottom:1px solid #e4d8c4;padding-bottom:6px;font-weight:600}"
    + ".vb-page p{font-size:clamp(14px,2.9vw,17px);line-height:1.6;margin:0 0 10px;text-align:justify;hyphens:auto}"
    + ".vb-page .vb-sub{text-align:center;color:#8a7a68;font-style:italic}"
    + ".vb-page figure{margin:6% 0 0;text-align:center}.vb-page img{max-width:100%;max-height:62%;border-radius:3px;box-shadow:0 3px 10px rgba(0,0,0,.2)}"
    + ".vb-page figcaption{font-style:italic;color:#7a6a58;font-size:14px;margin-top:8px}"
    + ".vb-nr{position:absolute;bottom:4%;left:0;right:0;text-align:center;color:#a0907c;font-size:13px}"
    + ".vb-page.lesen p.on{background:linear-gradient(transparent 60%,rgba(232,190,120,.35) 60%)}"
    + ".vb-turn{animation:vbTurn .9s cubic-bezier(.45,.05,.3,1) forwards;z-index:3}"
    + "@keyframes vbTurn{0%{transform:rotateY(0)}100%{transform:rotateY(-178deg);box-shadow:none}}"
    + ".vb-back{animation:vbBack .9s cubic-bezier(.45,.05,.3,1) forwards;z-index:3}"
    + "@keyframes vbBack{0%{transform:rotateY(-178deg)}100%{transform:rotateY(0)}}"
    + ".vb-bar{display:flex;gap:10px;margin-top:16px;align-items:center;flex-wrap:wrap;justify-content:center}"
    + ".vb-bar button{border:0;border-radius:999px;padding:12px 18px;font:700 16px system-ui,sans-serif;cursor:pointer;background:#f4e7d3;color:#3a2a1c}"
    + ".vb-bar .vb-play{background:#e0a458;color:#2a1a0c;min-width:150px}"
    + ".vb-hint{color:#d8c7ae;font:13px system-ui,sans-serif;margin-top:10px;text-align:center}"
    + "@media(prefers-reduced-motion:reduce){.vb-turn,.vb-back{animation-duration:.01s}}";

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  /* Seiten bauen: Text in Stücke von ca. 700 Zeichen, Fotos als eigene Seite */
  function baue(b) {
    var seiten = [];
    seiten.push({typ: "titel", h: b.title || "Mein Lebensbuch", sub: b.sub || "", widmung: b.widmung || ""});
    (b.kapitel || []).forEach(function (k) {
      var absaetze = String(k.text || "").split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var akt = {typ: "text", h: k.t, p: []}, len = 0;
      absaetze.forEach(function (a) {
        if (len + a.length > 700 && akt.p.length) { seiten.push(akt); akt = {typ: "text", h: "", p: []}; len = 0; }
        akt.p.push(a); len += a.length;
      });
      if (akt.p.length || akt.h) seiten.push(akt);
      (k.fotos || []).forEach(function (f) { seiten.push({typ: "foto", src: f.src, cap: f.cap || ""}); });
    });
    seiten.push({typ: "ende"});
    return seiten;
  }

  function zeichne(s, i, n) {
    var pg = el("div", "vb-page");
    if (s.typ === "titel") {
      pg.append(el("h1", "", s.h));
      if (s.sub) pg.append(el("p", "vb-sub", s.sub));
      if (s.widmung) { var w = el("p", "vb-sub", s.widmung); w.style.marginTop = "18%"; pg.append(w); }
    } else if (s.typ === "text") {
      if (s.h) pg.append(el("h2", "", s.h));
      s.p.forEach(function (t) { pg.append(el("p", "", t)); });
    } else if (s.typ === "foto") {
      var f = el("figure"), im = el("img"); im.src = s.src; im.alt = s.cap || "Foto"; f.append(im);
      if (s.cap) f.append(el("figcaption", "", s.cap)); pg.append(f);
    } else {
      var e = el("p", "vb-sub", "– Ende –"); e.style.marginTop = "55%"; pg.append(e);
    }
    if (i > 0) pg.append(el("div", "vb-nr", "– " + i + " –"));
    return pg;
  }

  function vorleseText(s) {
    if (s.typ === "titel") return [s.h + ". " + (s.widmung || "")];
    if (s.typ === "text") return (s.h ? [s.h + "."] : []).concat(s.p);
    if (s.typ === "foto") return s.cap ? ["Ein Foto: " + s.cap] : [];
    return [];
  }

  /* Text für die Stimme in Stücke ≤ 560 Zeichen (Server-Grenze 600) */
  function stuecke(t) {
    var out = [], rest = String(t);
    while (rest.length > 560) {
      var cut = rest.lastIndexOf(". ", 560); if (cut < 200) cut = rest.lastIndexOf(" ", 560); if (cut < 100) cut = 560;
      out.push(rest.slice(0, cut + 1).trim()); rest = rest.slice(cut + 1);
    }
    if (rest.trim()) out.push(rest.trim());
    return out;
  }

  function open(b) {
    if (!document.getElementById("vb-css")) { var st = el("style"); st.id = "vb-css"; st.textContent = CSS; document.head.append(st); }
    var seiten = baue(b), i = 0, lauf = false, audio = null, stopp = 0;
    var ov = el("div", "vb"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Vorlesebuch");
    var top = el("div", "vb-top"), titel = el("span", "", "📖 " + (b.title || "Mein Lebensbuch")), x = el("button", "vb-x", "✕");
    x.setAttribute("aria-label", "Schließen"); top.append(titel, x);
    var stage = el("div", "vb-stage"), bar = el("div", "vb-bar");
    var zur = el("button", "", "◀"), play = el("button", "vb-play", "▶ Vorlesen"), vor = el("button", "", "▶▶");
    zur.setAttribute("aria-label", "Seite zurück"); vor.setAttribute("aria-label", "Seite weiter");
    bar.append(zur, play, vor);
    var hint = el("div", "vb-hint", "Tippen Sie auf ▶ Vorlesen – die Seiten blättern von selbst um.");
    ov.append(top, stage, bar, hint); document.body.append(ov);
    var akt = zeichne(seiten[0], 0, seiten.length); stage.append(akt);

    function geheZu(n, rueck) {
      if (n < 0 || n >= seiten.length || n === i) return Promise.resolve();
      var neu = zeichne(seiten[n], n, seiten.length);
      return new Promise(function (ok) {
        if (rueck) { neu.classList.add("vb-back"); stage.append(neu); }
        else { stage.insertBefore(neu, akt); akt.classList.add("vb-turn"); }
        setTimeout(function () { if (akt && akt.parentNode) akt.remove(); neu.classList.remove("vb-back"); akt = neu; i = n; ok(); }, 920);
      });
    }

    function sprichGeraet(t) {
      return new Promise(function (ok) {
        if (!("speechSynthesis" in window)) return ok();
        var u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; u.rate = .93;
        var vs = speechSynthesis.getVoices().filter(function (v) { return v.lang && v.lang.indexOf("de") === 0; }); if (vs[0]) u.voice = vs[0];
        u.onend = ok; u.onerror = ok; speechSynthesis.speak(u);
      });
    }
    function sprich(t, nr) {
      if (!b.speak) return sprichGeraet(t);
      return fetch("https://pp-bilder.peter-luft.workers.dev/speak", {method: "POST", headers: {"content-type": "application/json"},
        body: JSON.stringify({uid: b.speak.uid, code: b.speak.code, voice: b.speak.voice, text: t, book: true})})
        .then(function (r) { if (!r.ok) throw 0; return r.blob(); })
        .then(function (bl) {
          if (nr !== stopp) return;
          return new Promise(function (ok) {
            var url = URL.createObjectURL(bl); audio = new Audio(url);
            audio.onended = audio.onerror = function () { URL.revokeObjectURL(url); ok(); };
            audio.play().catch(ok);
          });
        })
        .catch(function () { return sprichGeraet(t); });
    }

    async function lesen() {
      var nr = ++stopp; lauf = true; play.textContent = "⏸ Pause";
      while (lauf && nr === stopp) {
        var teile = vorleseText(seiten[i]), ps = akt.querySelectorAll("p");
        akt.classList.add("lesen");
        var off = seiten[i].typ === "text" && seiten[i].h ? 1 : 0;
        for (var k = 0; k < teile.length && lauf && nr === stopp; k++) {
          ps.forEach(function (p) { p.classList.remove("on"); });
          var pi = k - off; if (ps[pi]) ps[pi].classList.add("on");
          var sts = stuecke(teile[k]);
          for (var m = 0; m < sts.length && lauf && nr === stopp; m++) await sprich(sts[m], nr);
        }
        ps.forEach(function (p) { p.classList.remove("on"); });
        if (!lauf || nr !== stopp) break;
        if (i >= seiten.length - 1) { lauf = false; break; }
        await geheZu(i + 1);
      }
      play.textContent = "▶ Vorlesen";
    }
    function halt() { lauf = false; stopp++; if (audio) { audio.pause(); audio = null; } if ("speechSynthesis" in window) speechSynthesis.cancel(); play.textContent = "▶ Vorlesen"; }

    play.onclick = function () { if (lauf) halt(); else lesen(); };
    vor.onclick = function () { halt(); geheZu(i + 1); };
    zur.onclick = function () { halt(); geheZu(i - 1, true); };
    x.onclick = function () { halt(); ov.remove(); };
    var sx = null;
    stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, {passive: true});
    stage.addEventListener("touchend", function (e) { if (sx == null) return; var d = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(d) > 50) { halt(); geheZu(d < 0 ? i + 1 : i - 1, d > 0); } });
    document.addEventListener("keydown", function kd(e) { if (!document.body.contains(ov)) { document.removeEventListener("keydown", kd); return; } if (e.key === "ArrowRight") vor.onclick(); else if (e.key === "ArrowLeft") zur.onclick(); else if (e.key === "Escape") x.onclick(); });
    return {close: x.onclick};
  }
  window.PPVorlesebuch = {open: open};
})();
