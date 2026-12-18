(function(){
var D=window.SS_DATA||{},U=D.ui||{},P=D.page||null,b=document.body,d=document.documentElement;
var L=["en","ru","ar"];function lang(){var l=d.lang;return L.indexOf(l)<0?"en":l}
var SRCS={ig:"Instagram",tg:"Telegram",fb:"Facebook",ta:"TripAdvisor",rd:"Reddit",web:"Website"};
var q=(new URLSearchParams(location.search).get("src")||"").toLowerCase();var SRC=SRCS.hasOwnProperty(q)?SRCS[q]:SRCS.web;window.SRC=SRC;
var GR={en:"Hello! I would like to plan my stay in Sharm El Sheikh.",ru:"Здравствуйте! Хочу спланировать отдых в Шарм-эль-Шейхе.",ar:"أهلاً! عايز أخطط رحلتي في شرم الشيخ."};if(P&&P.type==="a"&&P.w){GR=P.w}window.GR=GR;
var WA=D.wa;
function t(o){return (o&&(o[lang()]||o.en))||""}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ui(k){return U[k]?t(U[k]):k}
var path=P?"/"+(P.type==="a"?"areas":P.type)+"/"+P.slug+"/":location.pathname;
function waLink(){var l=lang(),n=P?t(P.w):"",m=GR[l]+(n?"\n"+n:"")+"\n"+({en:"Page",ru:"Страница",ar:"الصفحة"})[l]+": https://sharmstayeg.com"+path+"\nRef: "+SRC+"\nhttps://sharmstayeg.com/";return "https://wa.me/201027105615?text="+encodeURIComponent(m)}

var EVS={exc:{en:"Not included",ru:"Не включено",ar:"غير مشمول"},daysl:{en:"Runs",ru:"Дни",ar:"أيام التشغيل"},pickupl:{en:"Pickup",ru:"Трансфер",ar:"الاستلام"},childl:{en:"Children",ru:"Дети",ar:"الأطفال"},arrange:{en:"Arrange My Evening",ru:"Организовать мой вечер",ar:"رتّبلي سهرتي"},
carbtn:{en:"Book a car here",ru:"Заказать машину",ar:"احجز عربية"},
carkick:{en:"Getting there",ru:"Как добраться",ar:"المواصلات"},
cartitle:{en:"Book a car to ",ru:"Закажите машину: ",ar:"احجز عربية إلى "},
carlead:{en:"Your driver takes you there and brings you back. Tell us your hotel and the day on WhatsApp and we arrange the rest.",ru:"Водитель отвезёт вас туда и привезёт обратно. Напишите в WhatsApp отель и день, остальное организуем мы.",ar:"السواق بيوصلك وبيرجعك. قولنا على واتساب الفندق واليوم وإحنا نرتب الباقي."},
carreq:{en:"Request a car on WhatsApp",ru:"Запросить машину в WhatsApp",ar:"اطلب عربية على واتساب"},
o1:{en:"Private car",ru:"Легковой автомобиль",ar:"عربية خاصة"},
o1s:{en:"Standard or premium (Tiggo). Up to 4 passengers, not counting the driver.",ru:"Обычный или премиум (Tiggo). До 4 пассажиров, не считая водителя.",ar:"عادية أو بريميوم (تيجو). لحد 4 ركاب من غير السواق."},
o2:{en:"Family & Group Minibus",ru:"Минивэн для семьи и группы",ar:"ميني باص للعائلات والمجموعات"},
o2s:{en:"HiAce. Up to 14 people including the driver.",ru:"HiAce. До 14 человек, включая водителя.",ar:"هاي اس. لحد 14 فرد بالسواق."},
view:{en:"See the car",ru:"Смотреть",ar:"شوف العربية"},
all:{en:"See all cars and transfers",ru:"Все машины и трансферы",ar:"كل العربيات والتوصيل"},
pnote:{en:"Round trip: small car $25, big car $35.",ru:"Туда и обратно: малая машина $25, большая $35.",ar:"رايح جاي: عربية صغيرة $25، كبيرة $35."},
exp:{en:"What you can see and experience",ru:"Что вас ждёт",ar:"هتشوف وتعيش إيه"},
good:{en:"Good to know",ru:"Полезно знать",ar:"حاجات مفيدة"},
rel:{en:"More evenings in Sharm",ru:"Другие вечера в Шарме",ar:"سهرات تانية في شرم"},
bk:{en:"Your evening, arranged for you",ru:"Ваш вечер, организованный для вас",ar:"سهرتك، مترتبة ليك"},
bks:{en:"Tell us the place and the day on WhatsApp. We confirm the details with you there. Nothing is booked until you confirm.",ru:"Напишите место и день в WhatsApp. Детали подтвердим с вами там же. Ничего не бронируется, пока вы не подтвердите.",ar:"قولنا المكان واليوم على واتساب. بنأكد التفاصيل معاك هناك. مفيش حجز غير لما انت تأكد."},
loc:{en:"Evenings in Sharm",ru:"Вечера в Шарме",ar:"سهرات في شرم"}};
function E(k){var o=EVS[k];return o[lang()]||o.en}
var BEAU={"haircut":1,"barbering":1,"hair-styling":1,"wash-blow-dry":1,"facial":1,"hydro-facial":1,"manicure":1,"pedicure":1}; var SPK={beauTr:{en:"Free transfer with any spa service, including beauty only",ru:"Трансфер бесплатно при любой услуге спа, в том числе для визита только за красотой",ar:"المواصلات مجانية مع أي حجز في السبا، حتى لو بيوتي بس"},freeTr:{en:"Free hotel transportation",ru:"Бесплатный трансфер из отеля",ar:"مواصلات الفندق مجانية"},payArr:{en:"Pay on arrival",ru:"Оплата на месте",ar:"الدفع عند الوصول"}};
function SP(k){var o=SPK[k];return o[lang()]||o.en}
function spaPerks(){return P.type==="s"?'<p class="perks"><span>'+esc(SP(BEAU[P.slug]?"beauTr":"freeTr"))+'</span><span>'+esc(SP("payArr"))+'</span></p>':""}
function waBase(msg){var l=lang();return "https://wa.me/201027105615?text="+encodeURIComponent(msg+"\n"+({en:"Page",ru:"Страница",ar:"الصفحة"})[l]+": https://sharmstayeg.com"+path+"\nRef: "+SRC+"\nhttps://sharmstayeg.com/")}
function waEv(){var l=lang(),n=P?t(P.name):"";return waBase(({en:"Hello! I would like to arrange my evening at "+n+".",ru:"Здравствуйте! Хочу организовать вечер: "+n+".",ar:"أهلاً! عايز أرتب سهرتي في "+n+"."})[l])}
function waCar(){var l=lang(),n=P?t(P.name):"";return waBase(({en:"Hello! I need a car (round trip) to "+n+". Please tell me the options.",ru:"Здравствуйте! Нужна машина туда и обратно: "+n+". Подскажите варианты.",ar:"أهلاً! محتاج عربية رايح جاي لـ "+n+". ممكن تقولولي الخيارات؟"})[l])}
function evTop(){var l=lang();
var crumbs='<li><a href="/">'+ui("home")+'</a></li><li><a href="/#cafe">'+esc(ui("cafe"))+'</a></li><li aria-current="page">'+esc(t(P.name))+'</li>';
var h='<section class="dhero eh'+(P.heroScrim?' scrim-l':'')+'"><div class="hbg" style="background-image:url('+P.hero+')'+(P.heroPos?';background-position:'+P.heroPos:'')+'"></div>'+(P.heroM?'<div class="hbg hbg-m" style="background-image:url('+P.heroM+')"></div>':'')+'<div class="wrap"><ul class="crumbs">'+crumbs+'</ul><p class="eyebrow">'+esc(t(P.loc))+'</p><h1>'+esc(t(P.name))+'</h1><p class="tag">'+esc(t(P.tag))+'</p><div class="hbt"><a class="cta wa" data-bk="svc" href="'+waEv()+'" target="_blank" rel="noopener">'+WA+E("arrange")+'</a> <a class="cta ghost" href="#car">'+E("carbtn")+'</a></div></div></section>';
h+='<main id="main"><section class="sec2 evcar" id="car"><div class="wrap"><div class="carbox"><div class="ct"><p class="kick">'+E("carkick")+'</p><h2>'+esc(E("cartitle")+t(P.name))+'</h2><p>'+esc(E("carlead"))+'</p><a class="cta wa" href="'+waCar()+'" target="_blank" rel="noopener">'+WA+E("carreq")+'</a><p class="sm">'+esc(E("pnote"))+'</p></div><div class="opts"><a class="opt" href="/t/premium-private-car/"><b>'+esc(E("o1"))+'</b><span>'+esc(E("o1s"))+'</span><i>'+esc(E("view"))+' →</i></a><a class="opt" href="/t/family-group-minibus/"><b>'+esc(E("o2"))+'</b><span>'+esc(E("o2s"))+'</span><i>'+esc(E("view"))+' →</i></a><a class="opt all" href="/#tr"><b>'+esc(E("all"))+' →</b></a></div></div></div></section>';
h+='<section class="sec2 intro" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(t(P.name))+'</p><p>'+esc(t(P.intro))+'</p></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(E("exp"))+'</p><ol class="steps">'+P.exp.map(function(x){return '<li><h3>'+esc(t(x))+'</h3></li>'}).join("")+'</ol></div></section>';
return h}
function evBook(){return '<section class="sec2" id="book" style="padding-top:0"><div class="wrap"><div class="book evb"><div><p class="kick">'+esc(t(P.loc))+'</p><h2>'+esc(E("bk"))+'</h2><p class="sm">'+esc(E("bks"))+'</p></div><dl><div><a class="cta wa" data-bk="svc" href="'+waEv()+'" target="_blank" rel="noopener">'+WA+E("arrange")+'</a> <a class="cta ghost" href="'+waCar()+'" target="_blank" rel="noopener">'+E("carreq")+'</a></div></dl></div></div></section>'}
function secName(){return ui(P.sec)}
function areaPage(l){
var A=P.arr[l]||P.arr.en,S=P.steps[l]||P.steps.en,LB=P.lab[l]||P.lab.en,msg=t(P.w);
var wa=waBase(msg);
var h='<section class="dhero eh'+(P.heroScrim?' scrim-l':'')+'"><div class="hbg" style="background-image:url('+P.hero+')'+(P.heroPos?';background-position:'+P.heroPos:'')+'"></div>'+(P.heroM?'<div class="hbg hbg-m" style="background-image:url('+P.heroM+')"></div>':'')+'<div class="wrap"><ul class="crumbs"><li><a href="/">'+ui("home")+'</a></li><li aria-current="page">'+esc(t(P.name))+'</li></ul><p class="eyebrow">'+esc(t(P.loc))+'</p><h1>'+esc(t(P.h1))+'</h1><div class="hbt"><a class="cta wa" href="'+wa+'" target="_blank" rel="noopener">'+WA+esc(t(P.btn))+'</a></div></div></section>';
h+='<main id="main"><section class="sec2 intro"><div class="wrap"><p class="kick">'+esc(t(P.name))+'</p><p>'+esc(t(P.intro))+'</p></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(LB[0])+'</p><h2>'+esc(LB[0])+'</h2><ol class="steps">'+A.map(function(x){return '<li><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></li>'}).join("")+'</ol></div></section>';
var rel=(P.rel||[]).map(function(k){return D.cards[k]}).filter(Boolean);
if(rel.length)h+='<section class="sec2" style="padding-top:0"><div class="wrap"><div class="rel">'+rel.map(function(c){return '<a class="rc" href="'+c.path+'"><div class="im" style="background-image:url('+c.img+')"></div><div class="bd"><h3>'+esc(t(c.name))+'</h3>'+catPrice(c.path)+'<p>'+esc(t(c.desc))+'</p><span>'+esc(ui("view"))+' →</span></div></a>'}).join("")+'</div></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(LB[1])+'</p><h2>'+esc(LB[1])+'</h2><ol class="steps">'+S.map(function(x){return '<li><h3>'+esc(x)+'</h3></li>'}).join("")+'</ol></div></section>';
h+='<section class="sec2" id="book" style="padding-top:0"><div class="wrap"><div class="book evb"><div><p class="kick">'+esc(t(P.loc))+'</p><h2>'+esc(t(P.name))+'</h2></div><dl><div><a class="cta wa" href="'+wa+'" target="_blank" rel="noopener">'+WA+esc(t(P.btn))+'</a></div></dl></div></div></section>';
h+='</main><footer class="credits"><div class="wrap"><p><a href="/credits/">'+esc(ui("credits"))+'</a></p></div></footer>';
document.getElementById("app").innerHTML=h;if(window.SSChip)priceChip();

}
function render(){var l=lang(),cta=P.type==="s"?"bookspa":P.type==="t"?"booktr":"book";
d.setAttribute("dir",l==="ar"?"rtl":"ltr");b.className="dp "+l;
if(P.type==="sm"){smPage(l);return}if(P.type==="a"){areaPage(l);return}
var hero=P.gallery[0].src;
var parent=P.sec==="cafe"?[["/#cafe",ui("cafe")]]:P.type==="e"?[["/#exp",ui("exp")],["/#"+(P.sec==="sea"?"exp":P.sec),secName()]]:P.type==="s"?[["/#spa",ui("spa")]]:[["/#tr",ui("tr")]];
var crumbs='<li><a href="/">'+ui("home")+'</a></li>'+parent.map(function(c){return '<li><a href="'+c[0]+'">'+esc(c[1])+'</a></li>'}).join("")+'<li aria-current="page">'+esc(t(P.name))+'</li>';
var hlk=P.type==="s"?"hl_spa":P.type==="t"?"hl_tr":"hl";
var priceTxt=P.price?t(P.price):"";var durTxt=P.dur?t(P.dur):ui("durtbc");
var EV=P.sec==="cafe"&&!!P.hero;var h;
if(EV){h=evTop()}else{
var h='<section class="dhero" style="background-image:url('+hero+')"><div class="wrap"><ul class="crumbs">'+crumbs+'</ul><p class="eyebrow">'+esc(P.type==="e"?secName():P.type==="s"?ui("spa"):ui("tr"))+'</p><h1>'+esc(t(P.name))+'</h1><p class="tag">'+esc(t(P.tag))+'</p>'+spaPerks()+'<a class="cta" href="#book">'+ui("seemore")+'</a> <a class="cta wa" data-bk="svc" href="'+waLink()+'" target="_blank" rel="noopener">'+WA+ui(cta)+'</a></div></section>';
h+='<main id="main"><section class="sec2 intro"><div class="wrap"><p class="kick">'+esc(t(P.name))+'</p><p>'+esc(t(P.intro))+'</p></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(ui(hlk))+'</p><h2>'+esc(ui(hlk))+'</h2><ol class="steps">'+P.hl.map(function(x){return '<li><h3>'+esc(t(x[0]))+'</h3><p>'+esc(t(x[1]))+'</p></li>'}).join("")+'</ol></div></section>';
}
if(P.gallery.length>=3)h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(ui("gal"))+'</p><h2>'+esc(ui("gal"))+'</h2><div class="car" role="region" aria-roledescription="carousel" aria-label="'+esc(ui("gal"))+'"><div class="trk">'+P.gallery.map(function(g,i){return '<button type="button" class="sl" data-i="'+i+'" aria-label="'+esc(t(g.cap))+'"><img src="'+g.src+'"'+(g.w?' srcset="'+g.src.slice(0,-4)+'-480.jpg 480w, '+g.src.slice(0,-4)+'-720.jpg 720w, '+g.src+' '+g.w+'w" sizes="(max-width:700px) 80vw, 45vw"':'')+' alt="'+esc(t(g.cap))+'" decoding="async"'+(i>1?' loading="lazy"':'')+'><span class="cp">'+esc(t(g.cap))+'</span></button>'}).join("")+'</div><div class="dots">'+P.gallery.map(function(g,i){return '<i data-d="'+i+'"'+(i===0?' class="on"':'')+'></i>'}).join("")+'</div></div></div></section>';
h+='<section class="sec2" style="padding-top:0"><div class="wrap three">';
var inc=(P.inc||[]).map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("");
var exc=(P.exc||[]).map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("");
if(!EV)h+='<div class="card2"><h3>'+esc(ui("inc"))+'</h3><ul>'+inc+'</ul>'+(exc?'<h4 class="subh">'+esc(E("exc"))+'</h4><ul class="exc">'+exc+'</ul>':'')+(P.inc_note?'<p class="note">'+esc(t(P.inc_note))+'</p>':'')+'</div>';
h+='<div class="card2"><h3>'+esc(EV?E("good"):ui("info"))+'</h3><ul>'+(P.info||[]).map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("")+'</ul></div>';
if(!EV&&P.bring&&P.bring.length)h+='<div class="card2"><h3>'+esc(ui("bring"))+'</h3><ul>'+P.bring.map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("")+'</ul><p class="note">'+esc(ui("bring_note"))+'</p></div>';
h+='</div></section>';
if(EV)h+=evBook();else h+='<section class="sec2" id="book" style="padding-top:0"><div class="wrap"><div class="book"><div><p class="kick">'+esc(ui("price"))+'</p><h2>'+esc(t(P.name))+'</h2><p class="sm">'+esc(ui("note"))+'</p>'+spaPerks()+'</div><dl><div><dt>'+esc(ui("pricelabel"))+'</dt><dd>'+(P.price?'<span class="pr">'+esc(t(P.price))+'</span>':esc(priceTxt))+(P.pzi?'<small class="pzi">'+esc(t(P.pzi))+'</small>':'')+'</dd></div>'+(P.type==="t"?'':'<div><dt>'+esc(ui("durlabel"))+'</dt><dd>'+esc(durTxt)+'</dd></div>')+(P.days?'<div><dt>'+esc(E("daysl"))+'</dt><dd>'+esc(t(P.days))+'</dd></div>':'')+(P.pickup?'<div><dt>'+esc(E("pickupl"))+'</dt><dd>'+esc(t(P.pickup))+'</dd></div>':'')+(P.child?'<div><dt>'+esc(E("childl"))+'</dt><dd>'+esc(t(P.child))+'</dd></div>':'')+'<div><a class="cta wa" data-bk="svc" href="'+waLink()+'" target="_blank" rel="noopener">'+WA+ui(cta)+'</a></div></dl></div></div></section>';
var rel=(P.rel||[]).map(function(k){return D.cards[k]}).filter(Boolean);
if(rel.length)h+='<section class="sec2" style="padding-top:0"><div class="wrap"><p class="kick">'+esc(EV?E("rel"):ui("rel"))+'</p><h2>'+esc(EV?E("rel"):ui("rel"))+'</h2><div class="rel">'+rel.map(function(c){return '<a class="rc" href="'+c.path+'"><div class="im" style="background-image:url('+c.img+')"></div><div class="bd"><h3>'+esc(t(c.name))+'</h3>'+catPrice(c.path)+'<p>'+esc(t(c.desc))+'</p><span>'+esc(ui("view"))+' →</span></div></a>'}).join("")+'</div></div></section>';
h+='</main><footer class="credits"><div class="wrap"><p><a href="/credits/">'+esc(ui("credits"))+'</a></p></div></footer>';
h+='<div class="sticky"><div><b>'+esc(shortPrice())+'</b><small>'+esc(t(P.name))+'</small></div><a class="cta wa" data-bk="svc" href="'+(EV?waEv():waLink())+'" target="_blank" rel="noopener">'+esc(EV?E("arrange"):ui("sticky_from"))+'</a></div>';
h+='<div class="lb" id="lb" role="dialog" aria-modal="true"><button class="x" type="button" aria-label="'+ui("close")+'">×</button><button class="pv" type="button" aria-label="'+ui("prev")+'">‹</button><img alt=""><p></p><button class="nx" type="button" aria-label="'+ui("next")+'">›</button></div>';
document.getElementById("app").innerHTML=h;if(window.SSChip)priceChip();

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
var li=0;function bindLb(){var lb=document.getElementById("lb");if(!lb)return;var G=(P&&P.gallery)?P.gallery.map(function(g){return {src:g.src,cap:t(g.cap)}}):[].map.call(document.querySelectorAll(".car .sl img"),function(im){return {src:im.getAttribute("src"),cap:im.getAttribute("alt")||""}});if(!G.length)return;function show(i){li=(i+G.length)%G.length;lb.querySelector("img").src=G[li].src;lb.querySelector("img").alt=G[li].cap;lb.querySelector("p").textContent=G[li].cap}
document.querySelectorAll(".gal button,.car .sl").forEach(function(x){x.onclick=function(){show(+x.getAttribute("data-i"));lb.classList.add("on");d.classList.add("dl")}});
function cl(){lb.classList.remove("on");d.classList.remove("dl")}
lb.querySelector(".x").onclick=cl;lb.querySelector(".pv").onclick=function(){show(li-1)};lb.querySelector(".nx").onclick=function(){show(li+1)};lb.onclick=function(e){if(e.target===lb)cl()};
var sx=0;lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(li+(dx<0?1:-1))});
document.onkeydown=function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")cl();if(e.key==="ArrowRight")show(li+1);if(e.key==="ArrowLeft")show(li-1)}}
var sv=d.lang;if(L.indexOf(sv)<0){try{var st=localStorage.getItem("ss-lang");if(st&&L.indexOf(st)>-1)sv=st}catch(e){}if(L.indexOf(sv)<0)sv="en"}d.lang=sv;
function altHref(l){var a=document.querySelector('link[rel="alternate"][hreflang="'+l+'"]');return a?a.getAttribute("href"):""}
window.SS={lang:lang,setLang:function(l){if(!P){var h=altHref(l);if(h){try{localStorage.setItem("ss-lang",l)}catch(e){}location.href=h;return}}d.lang=l;try{localStorage.setItem("ss-lang",l)}catch(e){}if(P){render()}SS.refresh&&SS.refresh()},key:function(){return P?(P.sec==="cafe"?"cafe":P.type==="e"?"exp":P.type==="s"?"spa":"tr"):"spa"},spy:function(){return SS.key()},waCustom:false,waFn:P?((P.type==="a")?function(){return waBase(t(P.w))}:waLink):null};
if(P){render()}else{if(document.querySelector(".car")){initCar()}if(document.getElementById("lb")){bindLb()}}

function shortPrice(){if(P.pz)return t(P.pz);if(typeof P.price==="string"&&P.price)return P.price;if(P.price)return t(P.price);return t(P.name)}
function catOf(path){var C=window.SS_CAT||[],id=(path||"").replace(/^\//,"").replace(/\/$/,"");for(var i=0;i<C.length;i++){if(C[i].id===id)return C[i]}return null}
function catPrice(path){var e=catOf(path);if(!e)return"";var l=lang(),amt=e.pz&&e.pz[l]?e.pz[l]:(e.p?t(e.p):"");if(!amt)return"";var u=e.pzu&&e.pzu[l]?e.pzu[l]:"",inc=e.pzi&&e.pzi[l]?e.pzi[l]:"";return '<p class="pzline"><b>'+esc(amt)+'</b><span>'+esc(u?"USD · "+u:"USD")+'</span></p>'+(inc?'<p class="pzi">'+esc(inc)+'</p>':"")}
function priceChip(){if(typeof P==="undefined"||!P)return;if(!P.pz&&!P.price)return;var h1=document.querySelector(".dhero h1")||document.querySelector(".hero h1");if(!h1||document.querySelector(".hprice"))return;var d=document.createElement("div");d.className="hprice";d.innerHTML='<b>'+esc(shortPrice())+'</b><small>USD</small>'+(P.pzi?'<span>'+esc(t(P.pzi))+'</span>':"");h1.insertAdjacentElement("afterend",d)}
window.SSChip=priceChip;

function smPage(l){
var I=P.items||[],h="";
h+='<section class="dhero eh'+(P.heroScrim?' scrim-l':'')+'"><div class="hbg" style="background-image:url('+P.hero+')'+(P.heroPos?';background-position:'+P.heroPos:'')+'"></div>'+(P.heroM?'<div class="hbg hbg-m" style="background-image:url('+P.heroM+')"></div>':'')+'<div class="wrap"><ul class="crumbs"><li><a href="/">'+ui("home")+'</a></li><li><a href="/#spa">'+ui("spa")+'</a></li><li aria-current="page">'+esc(t(P.name))+'</li></ul><p class="eyebrow">'+esc(t(P.loc))+'</p><h1>'+esc(t(P.h1))+'</h1><p class="tag">'+esc(t(P.intro))+'</p></div></section>';
h+='<main id="main">';
h+='<section class="sec2 smcombo"><div class="wrap"><div class="smc"><p class="kick">'+esc(t(P.combo.kick))+'</p><h2>'+esc(t(P.combo.label))+'</h2><p class="smcn">'+esc(t(P.combo.note))+'</p><a class="cta wa" data-bk="svc" data-bk-id="'+P.combo.id+'" href="'+waLink()+'" target="_blank" rel="noopener">'+esc(t(P.combo.btn))+'</a></div></div></section>';
I.forEach(function(it){
 h+='<section class="sec2 smsec" id="'+it.anchor+'"><div class="wrap"><h2>'+esc(t(it.name))+'</h2><p class="pzline"><b>'+esc(t(it.price))+'</b><span>'+esc(t(it.pzu))+'</span></p><p class="smdesc">'+esc(t(it.desc))+'</p>';
 if(it.imgs&&it.imgs.length){h+='<div class="smgal">'+it.imgs.slice(0,3).map(function(src){return '<img src="'+src+'" alt="'+esc(t(it.name))+'" loading="lazy">'}).join("")+'</div>'}
 if(it.inc&&it.inc.length){h+='<ul class="sminc">'+it.inc.map(function(x){return '<li>'+esc(t(x))+'</li>'}).join("")+'</ul>'}
 h+='<a class="cta wa" data-bk="svc" data-bk-id="'+it.id+'" href="'+waLink()+'" target="_blank" rel="noopener">'+esc(t(it.btn))+'</a></div></section>';
});
h+='</main><footer class="credits"><div class="wrap"><p><a href="/credits/">'+esc(ui("credits"))+'</a></p></div></footer>';
h+='<div class="sticky"><div><b>'+esc(t(P.combo.price))+'</b><small>'+esc(t(P.combo.label))+'</small></div><a class="cta wa" data-bk="svc" data-bk-id="'+P.combo.id+'" href="'+waLink()+'" target="_blank" rel="noopener">'+esc(ui("bookspa"))+'</a></div>';
document.getElementById("app").innerHTML=h;


}
})();
