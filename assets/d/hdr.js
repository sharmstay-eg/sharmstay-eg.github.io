(function(){var d=document.documentElement,b=document.getElementById("thm"),hdr=document.querySelector(".hdr"),mb=document.getElementById("mb"),dr=document.getElementById("drawer"),bd=document.getElementById("dbd"),dx=document.getElementById("dx");
var A={en:{t:"Dark mode",call:"Call us",wa:"Chat on WhatsApp",m:"Menu",x:"Close menu",c:"Call",w:"WhatsApp"},ru:{t:"Тёмная тема",call:"Позвонить",wa:"Написать в WhatsApp",m:"Меню",x:"Закрыть меню",c:"Позвонить",w:"WhatsApp"},ar:{t:"الوضع الداكن",call:"اتصل بنا",wa:"راسلنا على واتساب",m:"القائمة",x:"إغلاق القائمة",c:"اتصل",w:"واتساب"}};
var GRW={en:"Hello! I would like to plan my stay in Sharm El Sheikh.",ru:"Здравствуйте! Хочу спланировать отдых в Шарм-эль-Шейхе.",ar:"أهلاً! عايز أخطط رحلتي في شرم الشيخ."};
function L(){var l=SS.lang();return A[l]?l:"en"}
var FB=document.createElement("div");FB.className="sfab";FB.innerHTML='<a class="f-call" id="f-call" href="tel:+201027105615"></a><a class="f-wa" id="f-wa" href="https://wa.me/201027105615" target="_blank" rel="noopener"></a>';
(function(){var hc=document.getElementById("h-call"),hw=document.getElementById("h-wa");var cs=hc&&hc.querySelector("svg"),ws=hw&&hw.querySelector("svg");var fc=FB.querySelector(".f-call"),fw=FB.querySelector(".f-wa");if(cs)fc.appendChild(cs.cloneNode(true));if(ws)fw.appendChild(ws.cloneNode(true));document.body.appendChild(FB)})();

function waHref(){var l=L(),g=(window.GR&&GR[l])||GRW[l],s=window.SRC||"Website";return "https://wa.me/201027105615?text="+encodeURIComponent(g+"\nRef: "+s+"\nhttps://sharmstay-eg.github.io/")}
function sync(){var t=d.getAttribute("data-theme"),k=A[L()],l=L();b.setAttribute("aria-checked",t==="dark");b.setAttribute("aria-label",k.t);
var c=document.getElementById("h-call"),w=document.getElementById("h-wa");c.setAttribute("aria-label",k.call);w.setAttribute("aria-label",k.wa);if(!window.SS.waCustom)w.href=waHref();var dq=document.querySelector(".dwa");if(dq&&!window.SS.waCustom)dq.href=waHref();
var fc=document.getElementById("f-call"),fw=document.getElementById("f-wa");if(fc){fc.setAttribute("aria-label",k.call)}if(fw){fw.setAttribute("aria-label",k.wa);fw.href=(SS.waFn?SS.waFn():w.href)}mb.setAttribute("aria-label",k.m);dx.setAttribute("aria-label",k.x);dr.setAttribute("aria-label",k.m);
var rt=l==="ar"?"rtl":"ltr";hdr.setAttribute("dir",rt);dr.setAttribute("dir",rt);
var dc=dr.querySelector(".dcall span"),dw=dr.querySelector(".dwa span");if(dc)dc.textContent=k.c;if(dw)dw.textContent=k.w;var da=dr.querySelector(".dwa");if(da&&!(window.SS&&window.SS.waCustom))da.href=waHref();
[].forEach.call(dr.querySelectorAll("[data-l]"),function(x){x.classList.toggle("on",x.getAttribute("data-l")===l);x.setAttribute("aria-pressed",x.getAttribute("data-l")===l)});
[].forEach.call(dr.querySelectorAll(".bnv"),function(n){n.classList.toggle("on",n.classList.contains("bnv-"+l))});
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"#142720":"#17342E");mark()}
function mark(){var k=SS.key&&SS.key();[].forEach.call(document.querySelectorAll(".hdr .nv a,.drawer .bnv a"),function(a){a.classList.toggle("cur",!!k&&a.getAttribute("data-k")===k)});ind()}
var tm;b.addEventListener("click",function(){var t=d.getAttribute("data-theme")==="dark"?"light":"dark";d.classList.add("tt");d.setAttribute("data-theme",t);try{localStorage.setItem("ss-theme",t)}catch(e){}sync();clearTimeout(tm);tm=setTimeout(function(){d.classList.remove("tt")},700);if(SS.onTheme)SS.onTheme(t)});
/* drawer */
var lastF=null;function open(){lastF=document.activeElement;hdr.classList.add("mo");mb.setAttribute("aria-expanded","true");dr.classList.add("on");bd.classList.add("on");dr.setAttribute("aria-hidden","false");d.classList.add("dl");mark();setTimeout(function(){dx.focus({preventScroll:true})},120)}
function close(f){hdr.classList.remove("mo");mb.setAttribute("aria-expanded","false");dr.classList.remove("on");bd.classList.remove("on");dr.setAttribute("aria-hidden","true");d.classList.remove("dl");if(f&&lastF&&lastF.focus)lastF.focus({preventScroll:true})}
mb.addEventListener("click",function(e){e.stopPropagation();dr.classList.contains("on")?close(true):open()});
dx.addEventListener("click",function(){close(true)});bd.addEventListener("click",function(){close(true)});
dr.addEventListener("click",function(e){var a=e.target.closest("a");if(a)close(false);var g=e.target.closest("[data-l]");if(g){SS.setLang(g.getAttribute("data-l"));sync()}});
document.addEventListener("keydown",function(e){if(!dr.classList.contains("on"))return;if(e.key==="Escape"){close(true);return}if(e.key==="Tab"){var f=[].filter.call(dr.querySelectorAll("a,button"),function(x){return x.offsetParent!==null||x===dx});if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
var mq=window.matchMedia("(max-width:1339px)");function onmq(){if(!mq.matches&&dr.classList.contains("on"))close(false);ind(true)}
if(mq.addEventListener)mq.addEventListener("change",onmq);else mq.addListener(onmq);
/* scroll + indicator */
function sc(){hdr.classList.toggle("sc",window.scrollY>40)}
var navs=[].slice.call(document.querySelectorAll(".hdr .nv")).map(function(n){var i=document.createElement("i");i.className="ind nt";n.appendChild(i);return{n:n,i:i}});
var firstInd=true;function ind(f){var nv=document.querySelector(".hdr .nv.on");if(!nv)return;var a=nv.querySelector("a.cur");navs.forEach(function(o){if(o.n!==nv)return;var i=o.i;if(!a||!a.offsetWidth){i.style.width="0px";return}if(f||firstInd){i.classList.add("nt")}i.style.width=(a.offsetWidth-4)+"px";i.style.transform="translateX("+(a.offsetLeft+2)+"px)";if(f||firstInd){void i.offsetWidth;i.classList.remove("nt");firstInd=false}})}
var tk=0;window.addEventListener("scroll",function(){sc();if(SS.spy&&!tk)tk=requestAnimationFrame(function(){tk=0;var k=SS.spy();if(k!==SS._k){SS._k=k;mark()}})},{passive:true});
window.addEventListener("resize",function(){ind(true)});
SS.refresh=function(){SS._k=SS.spy?SS.spy():null;sync();ind(true)};
sc();SS.refresh();setTimeout(SS.refresh,500);window.addEventListener("load",SS.refresh);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ind(true)});
window.SS.close=close;
})();
