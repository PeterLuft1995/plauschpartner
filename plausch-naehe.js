/* Herzchen im Chat: kostenlos, ohne KI-Aufruf. Nur wenn Nähe erlaubt ist (ab 18). */
(function(){"use strict";
var log=document.querySelector("#log");if(!log)return;
var st=document.createElement("style");st.textContent=
".row .msg{position:relative}.hzb{position:absolute;right:-42px;bottom:-4px;width:44px;height:44px;border:0;background:none;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}"+
".hzb span{width:28px;height:28px;border-radius:50%;background:var(--card);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;color:var(--muted);box-shadow:0 2px 6px rgba(0,0,0,.12)}.hzb.on span{border-color:#e0477b;color:#d6336c}"+
".row.bot.hatherz .msg{max-width:calc(100% - 84px)}.row.me.hatherz{margin-bottom:18px}.hzr{position:absolute;left:-10px;bottom:-11px;width:26px;height:26px;border-radius:50%;background:var(--card);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:14px;color:#d6336c}"+
".hzf{position:fixed;z-index:40;pointer-events:none;color:#e0477b;animation:hzf 1.5s ease-out forwards}@keyframes hzf{from{opacity:1;transform:translate(0,0) scale(.7)}to{opacity:0;transform:translate(var(--x),-150px) scale(1.5)}}@media(prefers-reduced-motion:reduce){.hzf{display:none}}";
document.head.appendChild(st);
function K(){return"pp_hz_"+cur.id}
function text(row){var m=row.querySelector(".msg");return m&&m.firstChild&&m.firstChild.nodeType===3?m.firstChild.textContent.slice(0,80):""}
function flug(el){var b=el.getBoundingClientRect();for(var i=0;i<6;i++)(function(i){setTimeout(function(){var s=document.createElement("span");s.className="hzf";s.textContent="♥";s.style.left=(b.left+b.width/2-8)+"px";s.style.top=b.top+"px";s.style.fontSize=(16+Math.random()*16)+"px";s.style.setProperty("--x",(Math.random()*110-55)+"px");document.body.appendChild(s);setTimeout(function(){s.remove()},1600)},i*90)})(i)}
function zurueck(){var l=log.querySelectorAll(".row.me"),r=l[l.length-1];if(!r||r.querySelector(".hzr"))return;var h=document.createElement("i");h.className="hzr";h.textContent="♥";h.setAttribute("aria-label",cur.name+" gibt ein Herz zurück");r.querySelector(".msg").appendChild(h);r.classList.add("hatherz")}
function knopf(row){
 if(typeof cur==="undefined"||!cur||onb||!row.classList.contains("bot")||row.querySelector(".typing,.hzb")||nah(cur)==="freund")return;
 var t=text(row);if(!t)return;var b=document.createElement("button"),an=ls.get(K(),[]).indexOf(t)>-1;
 b.type="button";b.className="hzb"+(an?" on":"");b.innerHTML="<span></span>";b.firstChild.textContent=an?"♥":"♡";b.setAttribute("aria-label","Herz geben");b.setAttribute("aria-pressed",an);
 var wer=cur.id;b.onclick=function(){if(!cur||cur.id!==wer)return;var L=ls.get(K(),[]),i=L.indexOf(t),neu=i<0;if(neu)L.push(t);else L.splice(i,1);ls.set(K(),L.slice(-200));
  b.classList.toggle("on",neu);b.firstChild.textContent=neu?"♥":"♡";b.setAttribute("aria-pressed",neu);if(neu){flug(b);setTimeout(function(){if(cur&&cur.id===wer)zurueck()},1300)}};
 row.classList.add("hatherz");row.querySelector(".msg").appendChild(b);
}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.classList.contains("row"))knopf(n)})})}).observe(log,{childList:true});
log.querySelectorAll(".row").forEach(knopf);
})();
