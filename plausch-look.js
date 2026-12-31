/* Plauschpartner – Messenger-Look (31.12.2026)
   Chatliste als Startbildschirm, Sprechblasen mit Uhrzeit und Häkchen,
   wählbares Hintergrundbild. Eigenes Design, keine fremden Marken oder Logos. */
(function(){"use strict";
var $=function(s){return document.querySelector(s)};
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
var params=new URLSearchParams(location.search);
var HG=[
 {id:"papier",n:"Papier"},{id:"blaetter",n:"Blätter"},{id:"punkte",n:"Punkte"},{id:"himmel",n:"Abendhimmel"},
 {id:"meer",n:"Meer"},{id:"wiese",n:"Wiese"},{id:"nacht",n:"Sternennacht"},{id:"schlicht",n:"Schlicht"}
];
document.documentElement.classList.add("pl");

/* ---------- Hintergrund ---------- */
function hgSetzen(){
 var w=LS.get("pp_wall","papier"),log=$("#log");if(!log)return;
 HG.forEach(function(h){log.classList.remove("wall-"+h.id)});log.classList.remove("wall-foto");log.style.backgroundImage="";
 if(w==="foto"){var f=null;try{f=localStorage.getItem("pp_wall_foto")}catch(e){}
  if(f){log.classList.add("wall-foto");log.style.backgroundImage="linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.08)),url("+f+")";return}w="papier"}
 log.classList.add("wall-"+w);
}
function fotoVerkleinern(datei,fertig){
 var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){
  var m=1280,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");
  c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);
  fertig(c.toDataURL("image/jpeg",.74))};img.src=r.result};r.readAsDataURL(datei);
}
function hgAuswahl(){
 var m=$("#plwall");
 if(!m){m=document.createElement("div");m.id="plwall";m.className="modal hidden";
  m.innerHTML='<div class="mbox"><h3>Chat-Hintergrund</h3><p class="sub">Tippe ein Motiv an – oder nimm ein eigenes Foto.</p><div class="plw-grid"></div>'+
  '<label class="btn sec plw-foto">📷 Eigenes Foto wählen<input type="file" accept="image/*" hidden></label><p class="hint plw-hint">Dein Foto bleibt nur auf diesem Gerät.</p>'+
  '<div class="actions"><button class="btn" data-plw-zu>Fertig</button></div></div>';
  document.body.appendChild(m);
  m.addEventListener("click",function(e){if(e.target===m||e.target.hasAttribute("data-plw-zu"))m.classList.add("hidden")});
  m.querySelector("input").addEventListener("change",function(e){var f=e.target.files&&e.target.files[0];if(!f)return;
   fotoVerkleinern(f,function(d){var ok=false;try{localStorage.setItem("pp_wall_foto",d);ok=true}catch(x){}
    if(!ok){m.querySelector(".plw-hint").textContent="Das Foto ist zu groß. Bitte ein kleineres wählen.";return}
    LS.set("pp_wall","foto");hgSetzen();gitter()})});
 }
 function gitter(){var g=m.querySelector(".plw-grid"),akt=LS.get("pp_wall","papier");g.innerHTML="";
  HG.forEach(function(h){var b=document.createElement("button");b.type="button";b.className="plw wall-"+h.id+(akt===h.id?" on":"");b.innerHTML="<span></span>";b.querySelector("span").textContent=h.n;
   b.onclick=function(){LS.set("pp_wall",h.id);hgSetzen();gitter()};g.appendChild(b)});
  var f=null;try{f=localStorage.getItem("pp_wall_foto")}catch(e){}
  if(f){var b=document.createElement("button");b.type="button";b.className="plw wall-foto"+(akt==="foto"?" on":"");b.style.backgroundImage="url("+f+")";b.innerHTML="<span>Mein Foto</span>";b.onclick=function(){LS.set("pp_wall","foto");hgSetzen();gitter()};g.appendChild(b)}
 }
 gitter();m.classList.remove("hidden");
}

/* ---------- Uhrzeit und Häkchen ---------- */
function uhr(t){var d=new Date(t);return d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})}
function zeitStempel(row){
 if(row.dataset.plz)return;row.dataset.plz=1;
 var msg=row.querySelector(".msg");if(!msg||msg.querySelector(".typing"))return;
 var s=document.createElement("span");s.className="plz";s.textContent=uhr(Date.now());
 if(row.classList.contains("me")){var h=document.createElement("i");h.className="plh";h.textContent="✓✓";h.setAttribute("aria-label","gelesen");s.appendChild(h)}
 msg.appendChild(s);
 if(typeof cur!=="undefined"&&cur)LS.set("pp_t_"+cur.id,Date.now());
}
function alteZeilen(){var log=$("#log");if(!log)return;log.querySelectorAll(".row").forEach(function(r){r.dataset.plz=1})}

/* ---------- Chatliste ---------- */
function vorschau(c){
 var h=LS.get("pp_h_"+c.id,[]),m=h[h.length-1];if(!m)return{t:"Tippe hier, um loszuplaudern",me:false};
 var t=String(m.content||"").replace(/\s*\(Spielregel[\s\S]*$/,"").replace(/\s*\[Ich habe dir[^\]]*\]/,"").replace(/\s+/g," ").trim();
 if(m.img&&!t)t="📷 Foto";return{t:t,me:m.role==="user"};
}
function wann(t){if(!t)return"";var d=new Date(t),n=new Date(),g=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 if(d>=g)return uhr(t);if(d>=new Date(g-864e5))return"Gestern";return d.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"2-digit"})}
var BEREICH={senior:"Plaudern",herz:"Herz",helfer:"Geld & Papierkram"};
function listeBauen(){
 var L=$("#plliste");
 if(!L){L=document.createElement("div");L.id="plliste";L.className="screen hidden";
  L.innerHTML='<div class="plk"><b>Plauschpartner</b><button class="pli" id="plwbtn" title="Chat-Hintergrund" aria-label="Chat-Hintergrund">🎨</button><button class="pli" id="plmenu" title="Menü" aria-label="Menü">⋮</button></div>'+
  '<div class="pls"><input type="search" id="plsuche" placeholder="Suchen …" aria-label="Chats durchsuchen"></div>'+
  '<div class="plf" role="tablist"><button class="on" data-f="alle">Alle</button><button data-f="senior">Plaudern</button><button data-f="helfer">Geld &amp; Papierkram</button><button data-f="herz">Herz</button></div>'+
  '<div id="plitems"></div><p class="plki">🔒 Deine Gesprächspartner sind künstliche Intelligenzen – keine echten Menschen.</p>'+
  '<button class="plneu" id="plneu" title="Neuer Gesprächspartner" aria-label="Neuer Gesprächspartner">＋</button>';
  var chat=$("#chat");chat.parentNode.insertBefore(L,chat);
  $("#plwbtn").onclick=hgAuswahl;
  $("#plmenu").onclick=function(){if(typeof openDrawer==="function")openDrawer()};
  $("#plneu").onclick=function(){listeZu();if(typeof startOnboarding==="function")startOnboarding()};
  $("#plsuche").oninput=listeFuellen;
  L.querySelectorAll(".plf button").forEach(function(b){b.onclick=function(){L.querySelectorAll(".plf button").forEach(function(x){x.classList.toggle("on",x===b)});listeFuellen()}});
 }
 listeFuellen();return L;
}
function listeFuellen(){
 var box=$("#plitems");if(!box||typeof chars==="undefined")return;
 var q=($("#plsuche").value||"").toLowerCase(),f=(document.querySelector(".plf .on")||{}).dataset;f=f?f.f:"alle";
 var hatHerz=chars.some(function(c){return c.area==="herz"});
 document.querySelector('.plf [data-f="herz"]').hidden=!hatHerz;
 var liste=chars.filter(function(c){return(f==="alle"||c.area===f)&&(!q||(c.name||"").toLowerCase().indexOf(q)>-1)})
  .sort(function(a,b){return(LS.get("pp_t_"+b.id,0))-(LS.get("pp_t_"+a.id,0))});
 box.innerHTML="";
 if(!liste.length){box.innerHTML='<p class="plleer">'+(chars.length?"Nichts gefunden.":"Noch keine Gespräche. Tippe unten rechts auf ＋.")+"</p>";return}
 liste.forEach(function(c){
  var v=vorschau(c),r=document.createElement("button");r.type="button";r.className="plitem";
  r.innerHTML='<div class="plav"></div><div class="plmid"><div class="plz1"><b></b><small></small></div><div class="plz2"><span></span></div></div>';
  try{pic(c,r.querySelector(".plav"))}catch(e){}
  r.querySelector("b").textContent=c.name+(c.look&&c.look.age?", "+c.look.age:"");
  r.querySelector("small").textContent=wann(LS.get("pp_t_"+c.id,0));
  var s=r.querySelector(".plz2 span");if(v.me){var h=document.createElement("i");h.className="plh";h.textContent="✓✓ ";s.appendChild(h)}
  s.appendChild(document.createTextNode(v.t));
  var tag=document.createElement("em");tag.textContent=(BEREICH[c.area]||"")+(c.area!=="herz"&&typeof nah==="function"&&nah(c)!=="freund"?" 💗":"");r.querySelector(".plz2").appendChild(tag);
  r.onclick=function(){listeZu();setCurrent(c.id);hgSetzen();alteZeilen()};
  box.appendChild(r);
 });
}
function listeAuf(){
 if(typeof chars==="undefined"||!chars.length)return false;
 var L=listeBauen();document.body.classList.remove("herz");
 $("#chat").classList.add("hidden");L.classList.remove("hidden");
 try{if(typeof closeDrawer==="function")closeDrawer()}catch(e){}
 return true;
}
function listeZu(){var L=$("#plliste");if(L)L.classList.add("hidden");$("#chat").classList.remove("hidden");if(typeof cur!=="undefined"&&cur)document.body.classList.toggle("herz",cur.area==="herz")}

/* ---------- Einbau in den Chat ---------- */
function einbauen(){
 var kopf=document.querySelector(".chead");if(!kopf||kopf.querySelector(".plzur"))return;
 var z=document.createElement("button");z.className="plzur";z.type="button";z.setAttribute("aria-label","Zurück zur Chatliste");z.title="Alle Chats";z.textContent="‹";
 z.onclick=function(){listeAuf()};kopf.insertBefore(z,kopf.firstChild);
 var menu=document.querySelector("#drawer .menu");
 if(menu&&!$("#dwall")){var b=document.createElement("button");b.id="dwall";b.textContent="🎨 Chat-Hintergrund ändern";b.onclick=function(){if(typeof closeDrawer==="function")closeDrawer();hgAuswahl()};menu.insertBefore(b,menu.children[1]||null);
  var c=document.createElement("button");c.id="dliste";c.textContent="💬 Alle Chats";c.onclick=function(){listeAuf()};menu.insertBefore(c,menu.firstChild)}
 if(typeof setCurrent==="function"){var sc=setCurrent;window.setCurrent=setCurrent=function(){var r=sc.apply(this,arguments);alteZeilen();hgSetzen();return r}}
 if(typeof startOnboarding==="function"){var so=startOnboarding;window.startOnboarding=startOnboarding=function(){listeZu();return so.apply(this,arguments)}}
 var log=$("#log");
 new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.classList.contains("row"))zeitStempel(n)})});var L=$("#plliste");if(L&&!L.classList.contains("hidden"))listeFuellen()}).observe(log,{childList:true});
 hgSetzen();
}

/* Start: Chatliste zeigen, sobald die Gespräche geladen sind (nicht bei Sprunglinks, Zahlung oder Geschenk) */
function start(){
 einbauen();
 if(params.get("modus")||params.get("session_id")||params.get("geschenk")||params.has("einloesen")||params.has("chat"))return;
 var n=0,iv=setInterval(function(){n++;
  if(typeof onb!=="undefined"&&onb){clearInterval(iv);return}
  if(typeof chars!=="undefined"&&chars.length&&typeof cur!=="undefined"&&cur){clearInterval(iv);alteZeilen();listeAuf();return}
  if(n>60)clearInterval(iv)},100);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
