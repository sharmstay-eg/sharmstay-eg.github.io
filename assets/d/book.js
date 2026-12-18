(function(){
if(window.__ssBook)return;window.__ssBook=1;
var d=document.documentElement,NUM="201027105615",ORIGIN="https://sharmstayeg.com";
var SAVE_URL="https://rezazgchtwbulnezfmnz.supabase.co/rest/v1/rpc/submit_booking_request_web",SAVE_KEY="sb_publishable_Gpzk45U-kG1Eulj2ZPGKsQ_nNl3nXzJ";
var LG=["en","ru","ar"];
function lang(){var l=d.lang;return LG.indexOf(l)<0?"en":l}
var TX={
en:{title:"Book with Sharm Stay",sub:"Tell us a few details. We prepare your WhatsApp message. You review it and press Send yourself.",
 k:{e:"Excursion",p:"Spa program",s:"Spa treatment",t:"Transfer",v:"Evening out",g:"General inquiry"},
 seg:{e:"Excursion",s:"Spa",t:"Transfer",g:"General inquiry"},
 pick:{e:"Choose your excursion",s:"Choose your spa service",t:"Choose your transfer"},undecided:"Not sure yet, help me choose",
 grpP:"Spa programs",grpS:"Massage and treatments",
 price:"Price",dur:"Duration",name:"Guest name",phone:"WhatsApp number",hotel:"Hotel name",date:"Preferred date",adults:"Adults",children:"Children",room:"Room number (optional)",req:"Special requests (optional)",
 eName:"Please enter your name.",ePhone:"Please add your WhatsApp number, with the country code.",eHotel:"Please enter your hotel.",eDate:"Please choose a date.",ePast:"Please choose today or a later date.",
 submit:"Review my request",rt:"Your request is ready",rn:"WhatsApp opens with this message. Press Send there if you want to send it.",saving:"Saving your request…",saved:"Request saved. Reference: ",saveFailed:"We could not confirm that your request was saved. Try again or send it on WhatsApp.",retry:"Try saving again",edited:"Your original request was saved. Send any changes on WhatsApp.",fine:"This sends your request to Sharm Stay. We may contact you on the number you gave.",go:"Continue to WhatsApp",again:"Open WhatsApp again",edit:"Edit details",copy:"Copy message",copied:"Message copied",
 opened:"WhatsApp is opening. Review the message and press Send there.",chg:"Change service",close:"Close",direct:"Prefer to chat first? Open WhatsApp directly",book:"Book",spaNote:"Free hotel transportation. Pay on arrival at the spa, no online payment.",beautyNote:"Free transfer with any spa service, including a beauty-only visit. Pay on arrival at the spa.",
 extras:"Optional extras",minus:"Fewer",plus:"More",tier:"Option",transfer:"Transfer",trCar:"Small car (round trip)",trVan:"HiAce (round trip)",trBeauty:"Beauty visit transfer (free with any spa treatment)",total:"Total",totalNote:"Confirmed on WhatsApp before you pay.",childNote:"Children are confirmed on WhatsApp.",noTotal:"Confirmed on WhatsApp",perVehicle:"per vehicle"},
ru:{title:"Забронировать в Sharm Stay",sub:"Оставьте несколько данных. Мы подготовим сообщение для WhatsApp, вы проверите его и сами нажмёте «Отправить».",
 k:{e:"Экскурсия",p:"Спа-программа",s:"Спа-процедура",t:"Трансфер",v:"Вечер в городе",g:"Общий вопрос"},
 seg:{e:"Экскурсия",s:"Спа",t:"Трансфер",g:"Общий вопрос"},
 pick:{e:"Выберите экскурсию",s:"Выберите спа-услугу",t:"Выберите трансфер"},undecided:"Пока не выбрал(а), подскажите",
 grpP:"Спа-программы",grpS:"Массаж и процедуры",
 price:"Цена",dur:"Длительность",name:"Имя гостя",phone:"Номер WhatsApp",hotel:"Название отеля",date:"Желаемая дата",adults:"Взрослые",children:"Дети",room:"Номер комнаты (по желанию)",req:"Особые пожелания (по желанию)",
 eName:"Укажите, пожалуйста, ваше имя.",ePhone:"Укажите номер WhatsApp с кодом страны.",eHotel:"Укажите, пожалуйста, отель.",eDate:"Выберите дату.",ePast:"Выберите сегодняшнюю или более позднюю дату.",
 submit:"Проверить заявку",rt:"Ваша заявка готова",rn:"Это сообщение откроется в WhatsApp. Если хотите его отправить, нажмите «Отправить» там.",saving:"Сохраняем заявку…",saved:"Заявка сохранена. Номер: ",saveFailed:"Не удалось подтвердить, что заявка сохранена. Попробуйте ещё раз или отправьте её в WhatsApp.",retry:"Попробовать сохранить ещё раз",edited:"Исходная заявка сохранена. Отправьте изменения в WhatsApp.",fine:"Кнопка отправляет заявку в Sharm Stay. Мы можем связаться с вами по указанному номеру.",go:"Перейти в WhatsApp",again:"Открыть WhatsApp снова",edit:"Изменить данные",copy:"Скопировать текст",copied:"Текст скопирован",
 opened:"WhatsApp открывается. Проверьте сообщение и нажмите «Отправить» там.",chg:"Выбрать другую услугу",close:"Закрыть",direct:"Хотите сначала написать? Открыть WhatsApp",book:"Забронировать",spaNote:"Бесплатный трансфер из отеля. Оплата на месте в спа, без онлайн-оплаты.",beautyNote:"Трансфер бесплатный при любой услуге спа, в том числе если визит только на красоту. Оплата на месте в спа.",
 extras:"Дополнительно",minus:"Меньше",plus:"Больше",tier:"Вариант",transfer:"Трансфер",trCar:"Малый автомобиль (туда и обратно)",trVan:"HiAce (туда и обратно)",trBeauty:"Трансфер на визит красоты (бесплатно с любой спа-процедурой)",total:"Итого",totalNote:"Подтвердим в WhatsApp до оплаты.",childNote:"Стоимость для детей подтвердим в WhatsApp.",noTotal:"Уточняется в WhatsApp",perVehicle:"за автомобиль"},
ar:{title:"احجز مع شرم ستاي",sub:"اكتب لنا بعض التفاصيل. نجهّز لك رسالة واتساب، وتراجعها وتضغط إرسال بنفسك.",
 k:{e:"رحلة",p:"برنامج سبا",s:"جلسة سبا",t:"انتقال",v:"سهرة",g:"استفسار عام"},
 seg:{e:"رحلة",s:"سبا",t:"انتقال",g:"استفسار عام"},
 pick:{e:"اختر الرحلة",s:"اختر خدمة السبا",t:"اختر الانتقال"},undecided:"لم أقرر بعد، ساعدوني في الاختيار",
 grpP:"برامج السبا",grpS:"المساج والجلسات",
 price:"السعر",dur:"المدة",name:"اسم الضيف",phone:"رقم واتساب",hotel:"اسم الفندق",date:"التاريخ المفضل",adults:"البالغون",children:"الأطفال",room:"رقم الغرفة (اختياري)",req:"طلبات خاصة (اختياري)",
 eName:"من فضلك اكتب اسمك.",ePhone:"من فضلك اكتب رقم واتساب مع كود الدولة.",eHotel:"من فضلك اكتب اسم الفندق.",eDate:"من فضلك اختر التاريخ.",ePast:"اختر تاريخ اليوم أو ما بعده.",
 submit:"مراجعة الطلب",rt:"طلبك جاهز",rn:"الرسالة دي هتفتح في واتساب. لو حابب تبعتها، اضغط إرسال هناك.",saving:"بنحفظ طلبك…",saved:"تم حفظ طلبك. رقم الطلب: ",saveFailed:"ماقدرناش نأكد إن طلبك اتحفظ. جرّب تاني أو ابعته على واتساب.",retry:"جرّب الحفظ تاني",edited:"طلبك الأصلي اتحفظ. ابعت أي تعديلات على واتساب.",fine:"الزر يرسل طلبك إلى شرم ستاي، وقد نتواصل معك على الرقم الذي كتبته.",go:"متابعة إلى واتساب",again:"افتح واتساب مرة أخرى",edit:"تعديل البيانات",copy:"نسخ الرسالة",copied:"تم نسخ الرسالة",
 opened:"جارٍ فتح واتساب. راجع الرسالة واضغط إرسال هناك.",chg:"تغيير الخدمة",close:"إغلاق",direct:"تفضّل المحادثة أولاً؟ افتح واتساب مباشرة",book:"احجز",spaNote:"مواصلات الفندق مجانية. الدفع عند الوصول في السبا، من غير دفع أونلاين.",beautyNote:"التوصيل مجاني مع أي خدمة سبا، حتى لو الزيارة بيوتي بس. الدفع في السبا.",
 extras:"إضافات اختيارية",minus:"أقل",plus:"أكثر",tier:"الخيار",transfer:"التوصيل",trCar:"عربية صغيرة (ذهاب وعودة)",trVan:"هاي إس (ذهاب وعودة)",trBeauty:"توصيل زيارة بيوتي (مجاناً مع أي جلسة سبا)",total:"الإجمالي",totalNote:"بنأكده على واتساب قبل الدفع.",childNote:"سعر الأطفال بنأكده على واتساب.",noTotal:"بيتأكد على واتساب",perVehicle:"للعربية"}};
/* message templates */
var MT={
en:{hello:"Hello Sharm Stay,",req:"I would like to request a booking:",inq:"I would like to make an inquiry:",topic:"Topic",
 lab:{e:"Experience",p:"Spa program",s:"Spa treatment",t:"Transfer",v:"Evening out",g:"Topic"},general:"General inquiry",tbd:"Not decided yet, please help me choose",
 price:"Price",dur:"Duration",date:"Date",hotel:"Hotel",guests:"Guests",name:"Guest Name",room:"Room",special:"Special Requests",close:"Please confirm availability.",closeG:"Please get back to me.",thanks:"Thank you.",page:"Page",ref:"Ref",extras:"Extras",tier:"Option",perPerson:"per person",perVehicle:"per vehicle",transfer:"Transfer",trCar:"Small car, round trip",trVan:"HiAce, round trip",trBeauty:"Beauty visit transfer",total:"Total",child:"Children",totalNote:"confirmed on WhatsApp"},
ru:{hello:"Здравствуйте, Sharm Stay!",req:"Хочу оставить заявку на бронирование:",inq:"Хочу задать вопрос:",
 lab:{e:"Экскурсия",p:"Спа-программа",s:"Спа-процедура",t:"Трансфер",v:"Вечер в городе",g:"Тема"},general:"Общий вопрос",tbd:"Пока не выбрал(а), подскажите, пожалуйста",
 price:"Цена",dur:"Длительность",date:"Дата",hotel:"Отель",guests:"Гости",name:"Имя гостя",room:"Номер комнаты",special:"Особые пожелания",close:"Пожалуйста, подтвердите наличие мест.",closeG:"Пожалуйста, свяжитесь со мной.",thanks:"Спасибо.",page:"Страница",ref:"Ref",extras:"Дополнительно",tier:"Вариант",perPerson:"за человека",perVehicle:"за автомобиль",transfer:"Трансфер",trCar:"Малый автомобиль, туда и обратно",trVan:"HiAce, туда и обратно",total:"Итого",child:"Дети",totalNote:"подтвердим в WhatsApp"},
ar:{hello:"مرحباً شرم ستاي،",req:"أرغب في طلب حجز:",inq:"لدي استفسار:",
 lab:{e:"الرحلة",p:"برنامج السبا",s:"جلسة السبا",t:"الانتقال",v:"السهرة",g:"الموضوع"},general:"استفسار عام",tbd:"لم أقرر بعد، أرجو مساعدتي في الاختيار",
 price:"السعر",dur:"المدة",date:"التاريخ",hotel:"الفندق",guests:"عدد الضيوف",name:"اسم الضيف",room:"رقم الغرفة",special:"طلبات خاصة",close:"يرجى تأكيد التوفر.",closeG:"يرجى التواصل معي.",thanks:"شكراً لكم.",page:"الصفحة",ref:"Ref",extras:"الإضافات",tier:"الخيار",perPerson:"للفرد",perVehicle:"للعربية",transfer:"التوصيل",trCar:"عربية صغيرة، ذهاب وعودة",trVan:"هاي إس، ذهاب وعودة",total:"الإجمالي",child:"الأطفال",totalNote:"بيتأكد على واتساب"}};
function plRu(n,a,b,c){var m=n%10,h=n%100;return n+" "+((m===1&&h!==11)?a:(m>=2&&m<=4&&(h<12||h>14))?b:c)}
function guestsTxt(l,a,c){var s=[];
 if(l==="en"){s.push(a+" "+(a===1?"Adult":"Adults"));if(c>0)s.push(c+" "+(c===1?"Child":"Children"));return s.join(", ")}
 if(l==="ru"){s.push(plRu(a,"взрослый","взрослых","взрослых"));if(c>0)s.push(plRu(c,"ребёнок","ребёнка","детей"));return s.join(", ")}
 var A=a===1?"بالغ واحد":a===2?"بالغان":a<=10?a+" بالغين":a+" بالغاً";if(c>0){var C=c===1?"طفل واحد":c===2?"طفلان":c<=10?c+" أطفال":c+" طفلاً";return A+" و"+C}return A}
function fmtDate(v,l){if(!v)return"";var p=v.split("-");if(p.length!==3)return v;var dt=new Date(+p[0],+p[1]-1,+p[2]);
 try{return dt.toLocaleDateString(l==="ru"?"ru-RU":l==="ar"?"ar-EG-u-nu-latn":"en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return v}}
function pick(o,l){return o?(o[l]||o.en||""):""}
function cat(){return window.SS_CAT||[]}
function find(id){var c=cat();for(var i=0;i<c.length;i++)if(c[i].id===id)return c[i];return null}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* state */
/* Online payment (future): hidden switch, disabled by default. Keep false until the Paymob
   merchant account is approved and sandbox testing is complete. When enabled, the drawer will
   offer guests a "pay online in full" choice through the provider's secure hosted checkout.
   While false, nothing payment-related is rendered and no card or wallet method is shown. */
var SS_ONLINE_PAY=false;
var S={svc:null,mode:"fixed",type:"g",step:1,v:{name:"",phone:"",hotel:"",date:"",adults:2,children:0,room:"",req:"",addons:{},tier:"",tr:""}};
var root,dlg,el={},lastF=null,built=false,openedOnce=false;
var save={status:"idle",ref:"",payload:"",job:0};
function waIcon(){var s=document.querySelector("#h-wa svg");return s?s.outerHTML:""}
function build(){if(built)return;built=true;
 root=document.createElement("div");root.className="bk";root.setAttribute("aria-hidden","true");
 root.innerHTML='<div class="bk-bd" data-bkx></div><div class="bk-dlg" role="dialog" aria-modal="true" aria-labelledby="bk-ttl" tabindex="-1">'+
 '<button type="button" class="bk-x" data-bkx>&times;</button><div class="bk-scroll">'+
 '<header class="bk-hd"><p class="bk-kick" id="bk-kick"></p><h2 class="bk-ttl" id="bk-ttl"></h2><p class="bk-meta" id="bk-meta"></p><p class="bk-sub" id="bk-sub"></p><p class="bk-run" id="bk-run" aria-live="polite"></p><button type="button" class="bk-chg" id="bk-chg"></button></header>'+
 '<form class="bk-form" id="bk-form" novalidate><input type="text" id="i-hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'+
 '<div class="bk-seg" id="bk-seg" role="group"></div>'+
 '<label class="bk-f" id="f-svc"><span id="l-svc"></span><select id="i-svc"></select></label>'+
 '<label class="bk-f" id="f-tier" hidden><span id="l-tier"></span><select id="i-tier"></select></label>'+
 '<label class="bk-f" id="f-name"><span id="l-name"></span><input id="i-name" type="text" autocomplete="name" enterkeyhint="next"><b class="bk-e" id="e-name"></b></label>'+
 '<label class="bk-f" id="f-phone"><span id="l-phone"></span><input id="i-phone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next"><b class="bk-e" id="e-phone"></b></label>'+
 '<label class="bk-f" id="f-hotel"><span id="l-hotel"></span><input id="i-hotel" type="text" autocomplete="off" enterkeyhint="next"><b class="bk-e" id="e-hotel"></b></label>'+
 '<label class="bk-f" id="f-date"><span id="l-date"></span><input id="i-date" type="date"><b class="bk-e" id="e-date"></b></label>'+
 '<div class="bk-row"><div class="bk-f"><span class="bk-lbl" id="l-ad"></span><div class="bk-st" role="group" aria-labelledby="l-ad"><button type="button" id="ad-m">&minus;</button><output id="ad-o" aria-live="polite"></output><button type="button" id="ad-p">+</button></div></div>'+
 '<div class="bk-f"><span class="bk-lbl" id="l-ch"></span><div class="bk-st" role="group" aria-labelledby="l-ch"><button type="button" id="ch-m">&minus;</button><output id="ch-o" aria-live="polite"></output><button type="button" id="ch-p">+</button></div></div></div>'+
 '<div class="bk-f" id="f-add" hidden><span class="bk-lbl" id="l-add"></span><div class="bk-adds" id="bk-adds"></div></div>'+
 '<div class="bk-f" id="f-xfer" hidden><span class="bk-lbl" id="l-xfer"></span><div class="bk-adds" id="bk-xfers"></div></div>'+
 '<label class="bk-f"><span id="l-room"></span><input id="i-room" type="text" autocomplete="off" inputmode="text"></label>'+
 '<label class="bk-f"><span id="l-req"></span><textarea id="i-req" rows="3"></textarea></label>'+
 '<div class="bk-foot"><div class="bk-sum" id="bk-sum" hidden><span id="l-sum"></span><b id="v-sum"></b><small id="n-sum"></small></div><button type="submit" class="bk-go" id="bk-sub-btn"></button><button type="button" class="bk-alt" id="bk-direct"></button><p class="bk-note bk-fine" id="bk-fine"></p></div></form>'+
 '<section class="bk-rev" id="bk-rev" hidden><p class="bk-note" id="bk-save" role="status"></p><button type="button" id="bk-retry" class="bk-alt" hidden></button><p class="bk-note" id="bk-rn"></p><pre class="bk-msg" id="bk-msg"></pre>'+
 '<div class="bk-foot"><a class="bk-go" id="bk-wa" target="_blank" rel="noopener"></a><button type="button" class="bk-alt" id="bk-copy"></button><button type="button" class="bk-alt" id="bk-edit"></button><p class="bk-ok" id="bk-ok" hidden></p></div></section>'+
 '<div class="bk-live" id="bk-live" aria-live="polite"></div></div></div>';
 document.body.appendChild(root);dlg=root.querySelector(".bk-dlg");
 [].forEach.call(root.querySelectorAll("[id]"),function(n){el[n.id]=n});
 [].forEach.call(root.querySelectorAll("[data-bkx]"),function(n){n.addEventListener("click",close)});
 el["bk-chg"].addEventListener("click",function(){S.mode="general";S.type=S.svc&&S.svc.k==="v"?"g":kType(S.svc);S.svc=null;render()});
 el["i-svc"].addEventListener("change",function(){S.svc=find(el["i-svc"].value);S.v.tier="";S.v.tr="";S.v.addons={};render(true)});
 el["i-tier"].addEventListener("change",function(){S.v.tier=el["i-tier"].value;render(true)});
 ["name","phone","hotel","date","room","req"].forEach(function(k){el["i-"+k].addEventListener("input",function(){S.v[k]=el["i-"+k].value;var f=el["f-"+k];if(f&&f.classList.contains("bad")){f.classList.remove("bad");el["i-"+k].removeAttribute("aria-invalid")}})});
 el["ad-m"].onclick=function(){S.v.adults=Math.max(1,S.v.adults-1);counts()};el["ad-p"].onclick=function(){S.v.adults=Math.min(100,S.v.adults+1);counts()};
 el["ch-m"].onclick=function(){S.v.children=Math.max(0,S.v.children-1);counts()};el["ch-p"].onclick=function(){S.v.children=Math.min(100,S.v.children+1);counts()};
 el["bk-form"].addEventListener("submit",function(e){e.preventDefault();submit()});
 el["bk-edit"].onclick=function(){if(save.status==="sending")return;S.step=1;render()};
 el["bk-retry"].onclick=function(){if(save.status==="failed")saveReq()};
 el["bk-wa"].addEventListener("click",function(){el["bk-ok"].hidden=false;el["bk-ok"].textContent=TX[lang()].opened;el["bk-wa"].lastChild.textContent=" "+TX[lang()].again;el["bk-live"].textContent=TX[lang()].opened});
 el["bk-copy"].onclick=function(){var m=message();var done=function(){el["bk-ok"].hidden=false;el["bk-ok"].textContent=TX[lang()].copied};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(m).then(done,function(){fallbackCopy(m);done()});else{fallbackCopy(m);done()}};
 el["bk-direct"].onclick=function(){window.open(directLink(),"_blank","noopener")};
 root.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();close();return}if(e.key!=="Tab")return;
  var f=[].filter.call(dlg.querySelectorAll("a[href],button,input,select,textarea"),function(x){return !x.disabled&&x.offsetParent!==null&&!x.closest("[hidden]")});if(!f.length)return;
  var first=f[0],last=f[f.length-1],a=document.activeElement;if(e.shiftKey&&(a===first||a===dlg)){e.preventDefault();last.focus()}else if(!e.shiftKey&&a===last){e.preventDefault();first.focus()}});
 if(window.MutationObserver)new MutationObserver(function(){if(root.classList.contains("on"))render(true)}).observe(d,{attributes:true,attributeFilter:["lang"]});
 if(window.visualViewport){var vv=function(){root.style.setProperty("--bkh",Math.round(window.visualViewport.height*.94)+"px")};window.visualViewport.addEventListener("resize",vv);vv()}
}
function fallbackCopy(t){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove()}
function kType(s){return !s?"g":s.k==="e"?"e":(s.k==="p"||s.k==="s")?"s":s.k==="t"?"t":"g"}
function counts(){updateTotal();el["ad-o"].textContent=S.v.adults;el["ch-o"].textContent=S.v.children;el["ad-m"].disabled=S.v.adults<=1;el["ch-m"].disabled=S.v.children<=0;
 var T=TX[lang()];el["ad-m"].setAttribute("aria-label",T.adults+" - "+T.minus);el["ad-p"].setAttribute("aria-label",T.adults+" + "+T.plus);el["ch-m"].setAttribute("aria-label",T.children+" - "+T.minus);el["ch-p"].setAttribute("aria-label",T.children+" + "+T.plus)}
function today(){var n=new Date();return n.getFullYear()+"-"+("0"+(n.getMonth()+1)).slice(-2)+"-"+("0"+n.getDate()).slice(-2)}
function needsFull(){return !(S.mode==="general"&&S.type==="g")}
function render(keep){var l=lang(),T=TX[l];root.setAttribute("dir",l==="ar"?"rtl":"ltr");root.setAttribute("lang",l);
 el["bk-chg"].hidden=true;el["bk-sub"].hidden=true;el["bk-meta"].hidden=true;
 var svc=S.svc;
 if(svc&&svc.ts&&svc.ts.length&&!svc.ts.some(function(t){return t.id===S.v.tier}))S.v.tier=svc.ts[0].id;
 /* header */
 if(S.mode==="fixed"&&svc){el["bk-kick"].textContent=T.k[svc.k];el["bk-ttl"].textContent=pick(svc.n,l);var m="",pr=priceLabel(l),du=pick(svc.d,l);
  if(pr)m+='<span>'+esc(T.price)+': <b>'+esc(pr)+'</b></span>';if(du)m+='<span>'+esc(T.dur)+': <b>'+esc(du)+'</b></span>';
  el["bk-meta"].innerHTML=m;el["bk-meta"].hidden=!m;el["bk-chg"].textContent=T.chg;el["bk-chg"].hidden=false}
 else{el["bk-kick"].textContent=S.type==="g"?T.k.g:T.seg[S.type];el["bk-ttl"].textContent=svc?pick(svc.n,l):T.title;
  if(svc){var m2="",p2=priceLabel(l),d2=pick(svc.d,l);if(p2)m2+='<span>'+esc(T.price)+': <b>'+esc(p2)+'</b></span>';if(d2)m2+='<span>'+esc(T.dur)+': <b>'+esc(d2)+'</b></span>';el["bk-meta"].innerHTML=m2;el["bk-meta"].hidden=!m2}
  else{el["bk-sub"].textContent=T.sub;el["bk-sub"].hidden=false}}
 var spaSvc=svc?(svc.k==="p"||svc.k==="s"):S.type==="s";
 if(spaSvc){el["bk-sub"].textContent=((S.svc&&S.svc.xfer)?T.beautyNote:T.spaNote);el["bk-sub"].hidden=false}
 /* segmented + select */
 var gen=S.mode==="general";el["bk-seg"].hidden=!gen;el["f-svc"].hidden=!(gen&&S.type!=="g");
 if(gen){el["bk-seg"].innerHTML="";["e","s","t","g"].forEach(function(t){var b=document.createElement("button");b.type="button";b.textContent=T.seg[t];b.setAttribute("aria-pressed",S.type===t);b.onclick=function(){S.type=t;S.svc=null;render()};el["bk-seg"].appendChild(b)});
  if(S.type!=="g"){el["l-svc"].textContent=T.pick[S.type];var sel=el["i-svc"],h='<option value="">'+esc(T.undecided)+'</option>';
   var list=cat().filter(function(c){return kType(c)===S.type});
   if(S.type==="s"){var P=list.filter(function(c){return c.k==="p"}),Q=list.filter(function(c){return c.k!=="p"});
    h+='<optgroup label="'+esc(T.grpP)+'">'+P.map(function(c){return '<option value="'+c.id+'">'+esc(pick(c.n,l))+'</option>'}).join("")+'</optgroup><optgroup label="'+esc(T.grpS)+'">'+Q.map(function(c){return '<option value="'+c.id+'">'+esc(pick(c.n,l))+'</option>'}).join("")+'</optgroup>'}
   else h+=list.map(function(c){return '<option value="'+c.id+'">'+esc(pick(c.n,l))+'</option>'}).join("");
   sel.innerHTML=h;sel.value=svc?svc.id:""}}
 /* labels */
 el["l-name"].textContent=T.name;el["l-phone"].textContent=T.phone;el["l-hotel"].textContent=T.hotel;el["l-date"].textContent=T.date;el["l-ad"].textContent=T.adults;el["l-ch"].textContent=T.children;el["l-room"].textContent=T.room;el["l-req"].textContent=T.req;
 el["e-name"].textContent=T.eName;el["e-hotel"].textContent=T.eHotel;el["bk-sub-btn"].textContent=T.submit;el["bk-direct"].textContent=T.direct;el["bk-fine"].textContent=T.fine;
 el["bk-rn"].textContent=T.rn;el["bk-copy"].textContent=T.copy;el["bk-edit"].textContent=T.edit;el["bk-wa"].innerHTML=waIcon()+'<span> '+esc(T.go)+'</span>';el["bk-ok"].hidden=true;
 el["i-date"].min=today();["name","phone","hotel","date","room","req"].forEach(function(k){el["i-"+k].value=S.v[k]});
 el["bk-x"]=root.querySelector(".bk-x");el["bk-x"].setAttribute("aria-label",T.close);
 var full=needsFull();el["f-hotel"].hidden=false;el["f-date"].hidden=!full&&false;
 el["l-hotel"].textContent=T.hotel;
 var errs=root.querySelectorAll(".bk-f.bad");[].forEach.call(errs,function(f){f.classList.remove("bad")});[].forEach.call(root.querySelectorAll("[aria-invalid]"),function(n){n.removeAttribute("aria-invalid")});
 counts();
 /* option tiers, extras, transfer and live total */
 var ts=(svc&&svc.ts)?svc.ts:[];
 el["f-tier"].hidden=!ts.length;
 if(ts.length){if(!ts.some(function(t){return t.id===S.v.tier}))S.v.tier=ts[0].id;
  el["l-tier"].textContent=T.tier;
  el["i-tier"].innerHTML=ts.map(function(t){return '<option value="'+t.id+'">'+esc(pick(t.n,l))+' \u2014 '+(typeof t.amt==="number"?'$'+t.amt:esc(pick(t.pq,l)))+'</option>'}).join("");
  el["i-tier"].value=S.v.tier}
 else S.v.tier="";
 var ad=(svc&&svc.a)?svc.a:[];
 if(ad.length){var keep={};ad.forEach(function(x){if(S.v.addons[x.id])keep[x.id]=1});S.v.addons=keep}else S.v.addons={};
 el["f-add"].hidden=!ad.length;
 if(ad.length){el["l-add"].textContent=T.extras;el["bk-adds"].innerHTML="";
  ad.forEach(function(x){var id=x.id,on=!!S.v.addons[id];
   var lb=document.createElement("label");lb.className="bk-ad"+(on?" on":"");
   var cb=document.createElement("input");cb.type="checkbox";cb.checked=on;cb.value=id;
   cb.addEventListener("change",function(){if(cb.checked)S.v.addons[id]=1;else delete S.v.addons[id];lb.classList.toggle("on",cb.checked);updateTotal()});
   var sp=document.createElement("span");sp.className="bk-adn";sp.textContent=pick(x.n,l);
   var pp=document.createElement("b");pp.className="bk-adp";pp.textContent=pick(x.p,l);
   lb.appendChild(cb);lb.appendChild(sp);lb.appendChild(pp);el["bk-adds"].appendChild(lb)})}
 var to=[];if(svc&&svc.tr){to=svc.xfer?[{id:"car",p:svc.xfer,n:T.trBeauty}]:[{id:"car",p:25,n:T.trCar},{id:"van",p:35,n:T.trVan}]}
 el["f-xfer"].hidden=!to.length;
 if(!to.length)S.v.tr="";
 if(to.length){el["l-xfer"].textContent=T.transfer;el["bk-xfers"].innerHTML="";
  to.forEach(function(x){var on=S.v.tr===x.id;
   var lb=document.createElement("label");lb.className="bk-ad"+(on?" on":"");
   var cb=document.createElement("input");cb.type="checkbox";cb.checked=on;cb.value=x.id;
   cb.addEventListener("change",function(){S.v.tr=cb.checked?x.id:"";render(true)});
   var sp=document.createElement("span");sp.className="bk-adn";sp.textContent=x.n;
   var pp=document.createElement("b");pp.className="bk-adp";pp.textContent="+$"+x.p+" "+T.perVehicle;
   lb.appendChild(cb);lb.appendChild(sp);lb.appendChild(pp);el["bk-xfers"].appendChild(lb)})}
 updateTotal();
 el["bk-form"].hidden=S.step!==1;el["bk-rev"].hidden=S.step!==2;
 if(SS_ONLINE_PAY){/* "pay online in full" option renders here when enabled; intentionally inert while the switch is off */}
 if(S.step===2){renderSave();var m3=message();el["bk-msg"].textContent=m3;el["bk-msg"].setAttribute("dir",l==="ar"?"rtl":"ltr");el["bk-wa"].href="https://wa.me/"+NUM+"?text="+encodeURIComponent(m3);el["bk-ttl"].textContent=T.rt;el["bk-kick"].textContent=svc?pick(svc.n,l):T.k.g;el["bk-meta"].hidden=true;el["bk-sub"].hidden=true;el["bk-chg"].hidden=true}
}
function tierOf(){var svc=S.svc;if(!svc||!svc.ts)return null;for(var i=0;i<svc.ts.length;i++)if(svc.ts[i].id===S.v.tier)return svc.ts[i];return null}
function unitOf(){var svc=S.svc;if(!svc)return null;var t=tierOf();if(t){if(typeof t.amt!=="number")return null;return {amt:t.amt,camt:t.camt,u:t.u||"p"}};
 if(typeof svc.pa==="number")return {amt:svc.pa,camt:svc.pc,u:"p"};return null}
function priceLabel(l){var svc=S.svc;if(!svc)return "";var t=tierOf();
 if(t)return typeof t.amt==="number"?"$"+t.amt+" "+(t.u==="v"?MT[l].perVehicle:MT[l].perPerson):pick(t.pq,l);
 if(typeof svc.pa==="number")return "$"+svc.pa+" "+MT[l].perPerson+(typeof svc.pc==="number"?" \u00b7 "+MT[l].child+" $"+svc.pc:"");
 return pick(svc.p,l)}
function calc(){var svc=S.svc;if(!svc)return null;var u=unitOf();if(!u)return null;
 var a=+S.v.adults||1,c=+S.v.children||0,num=0,unk=false;
 if(u.u==="v")num=u.amt;else{num=a*u.amt;if(c>0){if(typeof u.camt==="number")num+=c*u.camt;else unk=true}}
 (svc.a||[]).forEach(function(x){if(S.v.addons[x.id])num+=(typeof x.amt==="number"?x.amt:0)*((x.u==="v")?1:(a+c))});
 if(S.v.tr)num+=((S.svc&&S.svc.xfer)?S.svc.xfer:(S.v.tr==="van"?35:25));
 return {num:num,unknownChild:unk}}
function updateTotal(){if(!el["bk-sum"])return;var T=TX[lang()];
 if(!S.svc){el["bk-sum"].hidden=true;return}
 var r=calc();el["bk-sum"].hidden=false;el["l-sum"].textContent=T.total;
 if(!r){el["v-sum"].textContent=T.noTotal;el["n-sum"].textContent="";if(el["bk-run"])el["bk-run"].textContent="";return}
 el["v-sum"].textContent="$"+r.num;el["n-sum"].textContent=r.unknownChild?T.childNote:T.totalNote;
 if(el["bk-run"])el["bk-run"].textContent=T.total+" $"+r.num}
function message(){var l=lang(),M=MT[l],v=S.v,svc=S.svc,L=[],gen=S.mode==="general"&&S.type==="g"&&!svc;
 L.push(M.hello,"");L.push(gen?M.inq:M.req,"");
 if(gen)L.push(M.lab.g+": "+M.general);
 else if(svc){L.push(M.lab[svc.k]+": "+pick(svc.n,l));var t=tierOf();
  if(t)L.push(M.tier+": "+pick(t.n,l)+(typeof t.amt==="number"?" ($"+t.amt+" "+(t.u==="v"?M.perVehicle:M.perPerson)+")":""));
  var pr=priceLabel(l),du=pick(svc.d,l);
  if(pr)L.push(M.price+": "+pr);if(du)L.push(M.dur+": "+du);
  var ex=[];if(svc.a)svc.a.forEach(function(x){if(v.addons&&v.addons[x.id])ex.push(pick(x.n,l)+" ("+pick(x.p,l)+")")});
  if(ex.length)L.push(M.extras+": "+ex.join(", "));
  if(v.tr)L.push(M.transfer+": "+((svc&&svc.xfer)?M.trBeauty:(v.tr==="van"?M.trVan:M.trCar))+" (+$"+((svc&&svc.xfer)?svc.xfer:(v.tr==="van"?35:25))+" "+M.perVehicle+")")}
 else L.push(M.lab[S.type==="e"?"e":S.type==="t"?"t":"s"]+": "+M.tbd);
 if(v.date)L.push(M.date+": "+fmtDate(v.date,l));if(v.hotel.trim())L.push(M.hotel+": "+v.hotel.trim());
 L.push(M.guests+": "+guestsTxt(l,v.adults,v.children));L.push(M.name+": "+v.name.trim());if(v.room.trim())L.push(M.room+": "+v.room.trim());
 if(v.req.trim()){L.push("");L.push(M.special+": "+v.req.trim())}
 var rr=calc();if(rr)L.push("",M.total+": $"+rr.num+" ("+M.totalNote+")");
 L.push("",gen?M.closeG:M.close,"",M.thanks,"",M.page+": "+ORIGIN+location.pathname,M.ref+": "+(window.SRC||"Website"),"https://sharmstayeg.com/");return L.join("\n")}
function directLink(){var l=lang(),svc=S.svc,GR=window.GR||{en:"Hello! I would like to plan my stay in Sharm El Sheikh.",ru:"Здравствуйте! Хочу спланировать отдых в Шарм-эль-Шейхе.",ar:"أهلاً! عايز أخطط رحلتي في شرم الشيخ."};
 var t=(GR[l]||GR.en)+(svc?"\n"+MT[l].lab[svc.k]+": "+pick(svc.n,l):"")+"\n"+MT[l].page+": "+ORIGIN+location.pathname+"\nRef: "+(window.SRC||"Website")+"\nhttps://sharmstayeg.com/";return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
function requestBody(){var v=S.v,svc=S.svc,lg=lang(),t=tierOf();
  var svcType=svc?(svc.k==="t"?"transfer":(svc.k==="p"||svc.k==="s")?"spa":"experience"):(S.type==="t"?"transfer":S.type==="s"?"spa":S.type==="e"?"experience":"other");
  var bits=[];if(svc)bits.push("Service: "+pick(svc.n,lg));if(t)bits.push("Option: "+pick(t.n,lg));
  if(S.v.tr)bits.push("Transfer: "+(S.v.tr==="van"?"HiAce":"Small car"));
  var ex=[];(svc&&svc.a?svc.a:[]).forEach(function(x){if(v.addons&&v.addons[x.id])ex.push(pick(x.n,lg))});if(ex.length)bits.push("Extras: "+ex.join(", "));
  if(v.req.trim())bits.push(v.req.trim());
  return {p_name:v.name,p_whatsapp:(v.phone||null),p_hotel:v.hotel||null,p_date:v.date||null,p_time:null,
   p_guests:(+v.adults||1),p_service:svcType,p_notes:bits.join(" · ").slice(0,1000)||null,
   p_lang:lg,p_hp:((document.getElementById("i-hp")||{}).value||""),p_pickup:null,p_room:v.room||null,p_children:(+v.children||0)};
}
function renderSave(){var T=TX[lang()],state=save.status;
 el["bk-save"].textContent=state==="sending"?T.saving:state==="failed"?T.saveFailed:state==="saved"?T.saved+save.ref:state==="edited"?T.edited:"";
 el["bk-save"].dir="auto";
 el["bk-retry"].textContent=T.retry;el["bk-retry"].hidden=state!=="failed";
 el["bk-edit"].disabled=state==="sending";
}
async function saveReq(){if(save.status==="sending")return;
 var payload=JSON.stringify(requestBody());
 if(save.ref){save.status=save.payload===payload?"saved":"edited";renderSave();return}
 var job=++save.job;save.status="sending";renderSave();
 var ac=typeof AbortController==="function"?new AbortController():null;
 var timer=setTimeout(function(){if(save.job!==job||save.status!=="sending")return;++save.job;if(ac)ac.abort();save.status="failed";renderSave()},15000);
 try{
  var response=await fetch(SAVE_URL,{method:"POST",headers:{"Content-Type":"application/json",apikey:SAVE_KEY,Authorization:"Bearer "+SAVE_KEY},body:payload,signal:ac?ac.signal:undefined});
  if(!response.ok)throw new Error("Request not saved");
  var ref=await response.json();
  if(typeof ref!=="string"||!/^SS-[0-9]{4}-[0-9]+$/.test(ref))throw new Error("Missing booking reference");
  if(save.job===job){save.ref=ref;save.payload=payload;save.status="saved";renderSave();try{if(window.gtag)gtag("event","booking_saved",{reference:ref,service:requestBody().p_service||"other",lang:lang(),form:"popup"})}catch(e){}}
 }catch(e){if(save.job===job){save.status="failed";renderSave()}}
 finally{clearTimeout(timer)}
}
function submit(){var l=lang(),T=TX[l],v=S.v,bad=null,full=needsFull();
 function mark(k,ok){var f=el["f-"+k],i=el["i-"+k];if(!ok){f.classList.add("bad");i.setAttribute("aria-invalid","true");if(!bad)bad=i}else{f.classList.remove("bad");i.removeAttribute("aria-invalid")}}
 mark("name",!!v.name.trim());
 var pd=(v.phone||"").replace(/\D/g,"");el["e-phone"].textContent=T.ePhone;mark("phone",pd.length>=7&&pd.length<=15);
 if(full){mark("hotel",!!v.hotel.trim());var okd=!!v.date;var pastD=okd&&v.date<today();el["e-date"].textContent=!okd?T.eDate:T.ePast;mark("date",okd&&!pastD)}
 else{mark("hotel",true);mark("date",true)}
 if(bad){bad.focus();bad.scrollIntoView({block:"center"});el["bk-live"].textContent=bad.parentNode.querySelector(".bk-e").textContent;return}
 S.step=2;render();saveReq();var sc=root.querySelector(".bk-scroll");sc.scrollTop=0;setTimeout(function(){el["bk-wa"].focus({preventScroll:true})},50)}
function open(svc,mode,type){build();if(save.status==="sending"){root.classList.add("on");root.removeAttribute("aria-hidden");root.style.visibility="visible";d.classList.add("bk-lock");dlg.focus();return}lastF=document.activeElement;S.step=1;save={status:"idle",ref:"",payload:"",job:save.job+1};S.svc=svc||null;S.mode=svc&&mode!=="general"?"fixed":"general";S.type=svc?kType(svc):(type||"g");if(svc&&svc.k==="v"&&mode==="general")S.type="g";
 render();root.classList.remove("on");root.removeAttribute("aria-hidden");root.style.visibility="visible";void root.offsetWidth;root.classList.add("on");d.classList.add("bk-lock");
 setTimeout(function(){dlg.focus({preventScroll:true})},40)}
function close(){if(!root||!root.classList.contains("on"))return;root.classList.remove("on");root.setAttribute("aria-hidden","true");d.classList.remove("bk-lock");
 setTimeout(function(){if(!root.classList.contains("on"))root.style.visibility=""},260);if(lastF&&lastF.focus)try{lastF.focus({preventScroll:true})}catch(e){}}
window.SSBook={open:function(id){open(id?find(id):null,"fixed")},general:function(t){open(null,"general",t)},close:close,message:message,state:S};
/* triggers */
document.addEventListener("click",function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var t=e.target.closest&&e.target.closest("[data-bk],[data-bk-id]");if(!t)return;
 var id=t.getAttribute("data-bk-id"),kind=t.getAttribute("data-bk");
 if(id&&find(id)){e.preventDefault();open(find(id),"fixed");return}
 if(kind==="svc"){var P=window.SS_DATA&&window.SS_DATA.page,key=P?P.type+"/"+P.slug:"",pm=location.pathname.match(/\/(s|e|t)\/([^\/]+)\/?$/);if(!key&&pm)key=pm[1]+"/"+pm[2];if(!key)return;var s=find(key);if(!s)return;e.preventDefault();open(s,"fixed");return}
 if(id){var s2=find(id);if(!s2)return;e.preventDefault();open(s2,"fixed");return}
 if(kind==="general"){e.preventDefault();open(null,"general","g")}});
/* home: inject Book buttons and general triggers */
function homeInit(){if(window.SS_DATA)return;
 [].forEach.call(document.querySelectorAll(".lang a.lk"),function(a){var h=a.getAttribute("href")||"";var m=h.match(/^\/(e|s|t)\/([^/]+)\/$/);if(!m)return;var id=m[1]+"/"+m[2];if(!find(id))return;
  if(a.nextElementSibling&&a.nextElementSibling.classList.contains("bk-mini"))return;
  var lg=(a.closest(".lang")||{}).id||"en";var b=document.createElement("button");b.type="button";b.className="bk-mini";b.setAttribute("data-bk-id",id);b.textContent=TX[lg].book;
  var nm=pick((find(id)||{}).n,lg);b.setAttribute("aria-label",TX[lg].book+": "+nm);a.parentNode.insertBefore(b,a.nextSibling)});
 [].forEach.call(document.querySelectorAll(".sec.cta a.btn.big,.hero a.btn.ghost[data-w]"),function(a){a.setAttribute("data-bk","general")})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",homeInit);else homeInit();
})();

function bkFootPad(){var r=document.querySelector(".bk");if(!r)return;var sc=r.querySelector(".bk-scroll"),ft=r.querySelector(".bk-foot");if(!sc||!ft)return;sc.style.paddingBottom=(ft.offsetHeight+22)+"px"}
window.addEventListener("resize",bkFootPad);
