(function(){
var D=window.SS_DATA,U=D.ui,P=D.page,b=document.body,d=document.documentElement;
var L=["en","ru","ar"];function lang(){var l=d.lang;return L.indexOf(l)<0?"en":l}
var SRCS={ig:"Instagram",tg:"Telegram",fb:"Facebook",ta:"TripAdvisor",rd:"Reddit",web:"Website"};
var q=(new URLSearchParams(location.search).get("src")||"").toLowerCase();var SRC=SRCS.hasOwnProperty(q)?SRCS[q]:SRCS.web;window.SRC=SRC;
var GR={en:"Hello! I would like to plan my stay in Sharm El Sheikh.",ru:"Здравствуйте! Хочу спланировать отдых в Шарм-эль-Шейхе.",ar:"أهلاً! عايز أخطط رحلتي في شرم الشيخ."};window.GR=GR;
var WA=D.wa;
function t(o){return (o&&(o[lang()]||o.en))||""}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ui(k){return U[k]?t(U[k]):k}
var path="/"+P.type+"/"+P.slug+"/";
function waLink(){var l=lang(),m=GR[l]+"\n"+t(P.w)+"\n"+({en:"Page",ru:"Страница",ar:"الصفحة"})[l]+": https://sharmstay-eg.github.io"+path+"\nRef: "+SRC;return "https://wa.me/201027105615?text="+encodeURIComponent(m)}
function secName(){return ui(P.sec)}
function render(){var l=lang(),cta=P.type==="s"?"bookspa":P.type==="t"?"booktr":"book";
d.setAttribute("dir",l==="ar"?"rtl":"ltr");b.className="dp "+l;
var hero=P.gallery[0].src;
var parent=P.sec==="cafe"?[["/#cafe",ui("cafe")]]:P.type==="e"?[["/#exp",ui("exp")],["/#"+(P.sec==="sea"?"exp":P.sec),secName()]]:P.type==="s"?[["/#spa",ui("spa")]]:[["/#tr",ui("tr")]];
var crumbs='<li><a href="/">'+ui("home")+'</a></li>'+parent.map(function(c){return '<li><a href="'+c[0]+'">'+esc(c[1])+'</a></li>'}).join("")+'<li aria-current="page">'+esc(t(P.name))+'</li>';
var hlk=P.type==="s"?"hl_spa":P.type==="t"?"hl_tr":"hl";
var priceTxt=P.price?t(P.price):ui("quote");var durTxt=P.dur?t(P.dur):ui("durtbc");
var h='<section class="dhero" style="background-image:url('+hero+')"><div class="wrap"><ul class="crumbs">'+crumbs+'</ul><p class="eyebrow">'+esc(P.type==="e"?secName():P.type==="s"?ui("spa"):ui("tr"))+'</p><h1>'+esc(t(P.name))+'</h1><p class="tag">'+esc(t(P.tag))+'</p><a class="cta" href="#book">'+ui("seemore")+'</a> <a class="cta wa" href="'+waLink()+'" target="_blank" rel="noopener">'+WA+ui(cta)+'</a></div></section>';
h+='<main id="main"><section class="sec2 intro"><div class="wrap"><p class="kick">'+esc(t(P.name))+'</p><p>'+esc(t(P.intro))+'</p></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(ui(hlk))+'</p><h2>'+esc(ui(hlk))+'</h2><ol class="steps">'+P.hl.map(function(x){return '<li><h3>'+esc(t(x[0]))+'</h3><p>'+esc(t(x[1]))+'</p></li>'}).join("")+'</ol></div></section>';
if(P.gallery.length>=3)h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(ui("gal"))+'</p><h2>'+esc(ui("gal"))+'</h2><div class="car" role="region" aria-roledescription="carousel" aria-label="'+esc(ui("gal"))+'"><div class="trk">'+P.gallery.map(function(g,i){return '<button type="button" class="sl" data-i="'+i+'" aria-label="'+esc(t(g.cap))+'"><img src="'+g.src+'" alt="'+esc(t(g.cap))+'" decoding="async"'+(i>1?' loading="lazy"':'')+'><span class="cp">'+esc(t(g.cap))+'</span></button>'}).join("")+'</div><div class="dots">'+P.gallery.map(function(g,i){return '<i data-d="'+i+'"'+(i===0?' class="on"':'')+'></i>'}).join("")+'</div></div></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap three">';
var inc=(P.inc||[]).map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("");
h+='<div class="card2"><h3>'+esc(ui("inc"))+'</h3><ul>'+inc+'</ul>'+(P.inc_note?'<p class="note">'+esc(t(P.inc_note))+'</p>':'')+'</div>';
h+='<div class="card2"><h3>'+esc(ui("info"))+'</h3><ul>'+(P.info||[]).map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("")+'</ul></div>';
if(P.bring&&P.bring.length)h+='<div class="card2"><h3>'+esc(ui("bring"))+'</h3><ul>'+P.bring.map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("")+'</ul><p class="note">'+esc(ui("bring_note"))+'</p></div>';
h+='</div></section>';
h+='<section class="sec2" id="book" style="padding-top:0"><div class="wrap"><div class="book"><div><p class="kick">'+esc(ui("price"))+'</p><h2>'+esc(t(P.name))+'</h2><p class="sm">'+esc(ui("note"))+'</p></div><dl><div><dt>'+esc(ui("pricelabel"))+'</dt><dd>'+(P.price?'<span class="pr">'+esc(t(P.price))+'</span>':esc(priceTxt))+'</dd></div>'+(P.type==="t"?'':'<div><dt>'+esc(ui("durlabel"))+'</dt><dd>'+esc(durTxt)+'</dd></div>')+'<div><a class="cta wa" href="'+waLink()+'" target="_blank" rel="noopener">'+WA+ui(cta)+'</a></div></dl></div></div></section>';
var rel=(P.rel||[]).map(function(k){return D.cards[k]}).filter(Boolean);
if(rel.length)h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(ui("rel"))+'</p><h2>'+esc(ui("rel"))+'</h2><div class="rel">'+rel.map(function(c){return '<a class="rc" href="'+c.path+'"><div class="im" style="background-image:url('+c.img+')"></div><div class="bd"><h3>'+esc(t(c.name))+'</h3><p>'+esc(t(c.desc))+'</p><span>'+esc(ui("view"))+' →</span></div></a>'}).join("")+'</div></div></section>';
h+='</main><footer class="credits"><div class="wrap"><p><b>'+esc(ui("credits"))+':</b></p>'+P.gallery.map(function(g,i){return '<p>'+esc(ui("photo"))+' '+(i+1)+': '+(g.credit?g.credit:'')+'</p>'}).join("")+'</div></footer>';
h+='<div class="sticky"><div><b>'+esc(t(P.name))+'</b><small>'+esc(P.price?t(P.price):ui("pricewa"))+'</small></div><a class="cta wa" href="'+waLink()+'" target="_blank" rel="noopener">'+esc(ui("sticky_from"))+'</a></div>';
h+='<div class="lb" id="lb" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="'+ui("close")+'">×</button><button class="pv" type="button" aria-label="'+ui("prev")+'">‹</button><img alt=""><p></p><button class="nx" type="button" aria-label="'+ui("next")+'">›</button></div>';
document.getElementById("app").innerHTML=h;
document.title=t(P.name)+" | Sharm Stay";
bindLb();initCar()}
var ct=null;function initCar(){if(ct){clearInterval(ct);ct=null}var c=document.querySelector(".car");if(!c)return;var tk=c.querySelector(".trk"),ds=c.querySelectorAll(".dots i"),n=ds.length,rtl=d.getAttribute("dir")==="rtl",paused=false,vis=false,idx=0;
function go(i){idx=(i+n)%n;var sl=tk.children[idx];var off=sl.offsetLeft-tk.offsetLeft;tk.scrollTo({left:rtl?-Math.abs(sl.offsetLeft-tk.children[0].offsetLeft):sl.offsetLeft-tk.children[0].offsetLeft,behavior:"smooth"})}
function cur(){var w=tk.children[1]?Math.abs(tk.children[1].offsetLeft-tk.children[0].offsetLeft):tk.clientWidth;return Math.min(n-1,Math.max(0,Math.round(Math.abs(tk.scrollLeft)/w)))}
tk.addEventListener("scroll",function(){var k=cur();idx=k;[].forEach.call(ds,function(x,i){x.classList.toggle("on",i===k)})},{passive:true});
[].forEach.call(ds,function(x,i){x.onclick=function(){go(i)}});
c.addEventListener("mouseenter",function(){paused=true});c.addEventListener("mouseleave",function(){paused=false});c.addEventListener("touchstart",function(){paused=true},{passive:true});c.addEventListener("touchend",function(){setTimeout(function(){paused=false},4000)},{passive:true});
if("IntersectionObserver" in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.35}).observe(c)}else vis=true;
var rm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(rm)return;
ct=setInterval(function(){if(paused||!vis||document.hidden||d.classList.contains("dl"))return;go(idx+1)},3600)}
var li=0;function bindLb(){var lb=document.getElementById("lb");if(!lb)return;function show(i){li=(i+P.gallery.length)%P.gallery.length;lb.querySelector("img").src=P.gallery[li].src;lb.querySelector("img").alt=t(P.gallery[li].cap);lb.querySelector("p").textContent=t(P.gallery[li].cap)}
document.querySelectorAll(".gal button,.car .sl").forEach(function(x){x.onclick=function(){show(+x.getAttribute("data-i"));lb.classList.add("on");d.classList.add("dl")}});
function cl(){lb.classList.remove("on");d.classList.remove("dl")}
lb.querySelector(".x").onclick=cl;lb.querySelector(".pv").onclick=function(){show(li-1)};lb.querySelector(".nx").onclick=function(){show(li+1)};lb.onclick=function(e){if(e.target===lb)cl()};
var sx=0;lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(li+(dx<0?1:-1))});
document.onkeydown=function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")cl();if(e.key==="ArrowRight")show(li+1);if(e.key==="ArrowLeft")show(li-1)}}
var sv="en";try{sv=localStorage.getItem("ss-lang")||"en"}catch(e){}if(L.indexOf(sv)<0)sv="en";d.lang=sv;
window.SS={lang:lang,setLang:function(l){d.lang=l;try{localStorage.setItem("ss-lang",l)}catch(e){}render();SS.refresh&&SS.refresh()},key:function(){return P.sec==="cafe"?"cafe":P.type==="e"?"exp":P.type==="s"?"spa":"tr"},spy:function(){return SS.key()},waCustom:false,waFn:waLink};
render();
})();
