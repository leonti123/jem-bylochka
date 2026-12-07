const GAL = {"fest":[["p712_457240777",520,646],["p696_457240716",520,548],["p703_457240743",520,588],["p669_457240660",520,538],["p648_457240587",520,688],["p187_457239745",520,518],["p113_457239503",520,505],["p729_457240825",520,650],["p741_457240838",520,562],["p728_457240823",520,666],["p731_457240827",520,924],["p739_457240833",520,630],["p651_457240589",520,672],["p639_457240577",520,576],["p723_457240818",520,693],["p656_457240621",520,581],["p633_457240563",520,600],["p647_457240584",520,610],["p170_457239579",520,774],["p184_457239729",520,650],["p657_457240630",520,759],["p626_457240547",520,555],["p173_457239583",520,693],["p124_457239515",520,520]],"kids":[["kids_457240396",520,686],["kids_457240397",520,702],["kids_457240398",520,574],["kids_457240399",520,658],["kids_457240401",520,723],["kids_457240402",520,646],["kids_457240403",520,681],["kids_457240404",520,596],["kids_457240405",520,589],["kids_457240406",520,651],["kids_457240407",520,590],["kids_457240408",520,692],["kids_457240409",520,656],["kids_457240410",520,688],["kids_457240411",520,586],["kids_457240412",520,600],["kids_457240413",520,721],["kids_457240415",520,613],["kids_457240416",520,683],["kids_457240417",520,555],["kids_457240418",520,630],["kids_457240419",520,608],["kids_457240420",520,573],["kids_457240421",520,594],["kids_457240422",520,622],["kids_457240423",520,610],["kids_457240424",520,582],["kids_457240425",520,661],["kids_457240426",520,657],["kids_457240427",520,599],["kids_457240447",520,569],["kids_457240448",520,606],["kids_457240449",520,589]],"wed":[["wed_457239591",520,693],["wed_457239594",520,924],["wed_457239595",520,693],["wed_457239596",520,693],["wed_457239597",520,647],["wed_457239598",520,924],["wed_457239599",520,693],["wed_457239600",520,821],["wed_457239602",520,693],["wed_457239603",520,693],["wed_457239610",520,693],["wed_457239611",520,626],["wed_457239612",520,636],["wed_457239614",520,638],["wed_457239616",520,693],["wed_457239617",520,654],["wed_457239619",520,693],["wed_457239620",520,693],["wed_457239621",520,780],["wed_457239623",520,694],["wed_457239625",520,693],["wed_457239626",520,693],["wed_457239774",520,495],["wed_457239775",520,591],["wed_457239776",520,722],["wed_457239777",520,595],["wed_457239778",520,693],["wed_457239779",520,778],["wed_457239780",520,693],["wed_457239781",520,538],["wed_457240207",520,778],["wed_457240208",520,851],["wed_457240209",520,927],["wed_457240210",520,692]],"pir":[["pir_457239903",520,693],["pir_457239904",520,693],["pir_457239905",520,693],["pir_457239906",520,693],["pir_457239907",520,693],["pir_457239908",520,771],["pir_457239909",520,693],["pir_457239910",520,693],["pir_457239911",520,693],["pir_457239912",520,693],["pir_457239913",520,948],["pir_457239914",520,693],["pir_457239915",520,693],["pir_457239916",520,693],["pir_457239917",520,924],["pir_457239918",520,848],["pir_457239919",438,1040],["pir_457239920",520,693],["pir_457239921",520,693],["pir_457239922",520,693],["pir_457239923",520,693],["pir_457239924",520,733],["pir_457239925",520,870],["pir_457239926",520,812],["pir_457239927",520,693],["pir_457239928",520,693],["pir_457239929",520,693],["pir_457239930",520,693],["pir_457239932",520,693],["pir_457239933",520,693],["pir_457239934",520,693]],"rul":[["rul_457240211",520,774],["rul_457240212",520,924],["rul_457240213",481,1040],["rul_457240214",520,871],["rul_457240215",520,762],["rul_457240216",520,756],["rul_457240217",481,1040],["rul_457240218",481,1040],["rul_457240219",481,1040],["rul_457240220",520,840],["rul_457240221",520,665],["rul_457240222",520,693],["rul_457240223",520,769],["rul_457240224",520,735],["rul_457240225",520,924],["rul_457240226",520,693],["rul_457240227",520,693],["rul_457240228",520,693],["rul_457240229",520,693],["rul_457240230",520,641],["rul_457240231",520,693],["rul_457240232",520,694],["rul_457240233",520,821],["rul_457240234",520,717],["rul_457240235",520,630],["rul_457240236",520,650],["rul_457240237",520,772],["rul_457240238",520,693]]};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* ---------- catalog ---------- */
const CAT = [
  {id:"torty", t:"Торт по поводу и без", s:"Классический торт от 2 кг.", p:"от 2 600 ₽ за кг", ph:["c-torty","d-torty2"], d:"Классические торты. Выберите начинку из ассортимента.", l:["Минимальный вес 2 кг","Одноярусный торт весом 2 кг: диаметр 16–18 см","Надпись кремом входит в цену"]},
  {id:"kids", t:"Детские торты", s:"Декор по увлечениям ребёнка.", p:"от 2 600 ₽ за кг", ph:["c-kids","kids-fairy"], d:"Торты вызывают восторг у детей, потому что при выборе декора мы ориентируемся на интересы ребёнка: его хобби, спортивные увлечения, любимых героев или мультфильмы.", l:["Фигурки из мастики","«Сладкая печать»","Леденцы"]},
  {id:"wed", t:"Свадебные торты", s:"Ярусные торты, живые цветы, монограммы.", p:"от 3 000 ₽ за кг", ph:["c-wed","wedding-second"], d:"Продумаем форму и декор под стиль свадьбы и рассчитаем вес с запасом на памятный разрез. В сезон даты бронируют за несколько месяцев.", l:["Заказ за 2–3 недели, в сезон раньше","Доставка и установка на площадке"]},
  {id:"figure", t:"НЕОБЫЧНЫЕ ТОРТЫ", s:"Когда хочется эффекта «ВАУ»!", p:"от 3 000 ₽ за кг", ph:["cola-classic","cola-cut","unusual-berries","unusual-birthday"], d:"Когда хочется эффекта «ВАУ»! Даже бутылка колы на фото — это торт.", l:["Заказ минимум за неделю","Вес от 2,5 кг","Внутри любая начинка из меню"]},
  {id:"rulet", t:"Меренговый рулет", s:"Мягкий, как облачко. Нежный, как мамин поцелуй.", p:"от 3 000 ₽", ph:["roll-main","roll-slice","meringue-cake"], d:"Мягкий, как облачко. Нежный, как мамин поцелуй. Меренговым может быть не только рулет, но и торт.", l:["Вес 1,1–1,3 кг","Большой ассортимент. Можно собрать авторский рулет по вашим предпочтениям","Красивая подарочная упаковка"]},
  {id:"pir", t:"Корпусные десерты", s:"Тот самый хруст! Заказ от 4 штук.", p:"от 450 ₽ за штуку", ph:["shell-main","d-pir2"], d:"Тот самый хруст!", l:["Заказ от 4 штук","Идеальный десерт для комплимента или приятного вечера"]},
  {id:"trifles", t:"Трайфлы", s:"Десерт в стакане.", p:"от 400 ₽ за штуку", ph:["trifle-berry","trifle-chocolate","trifle-box"], d:"Десерт в стакане.", l:[]},
  {id:"cupcakes", t:"Капкейки", s:"Небольшой порционный десерт.", p:"от 350 ₽ за штуку", ph:["cupcakes","cupcake-cut"], d:"Небольшой порционный десерт, который доставит большое удовольствие.", l:["Минимальный заказ — 6 штук"]},
  {id:"bomb", t:"Шоу-торт «Бомба»", s:"Торт в шоколадном корпусе.", p:"4 500 ₽ за кг", ph:["show-bomb","show-bomb-detail"], d:"Для самых верных любителей шоколада. Торт в шоколадном корпусе.", l:["Вес 2–2,2 кг"]},
  {id:"ptichka", t:"Птичье молоко", s:"Коробочки с суфле, моно и ассорти.", p:"от 750 ₽", ph:["c-ptichka","d-pti2"], d:"Универсальный подарок себе, коллегам или на корпоратив. Вкусы: классическая сливочная птичка, фундук с шоколадом, фисташка, крем-брюле.", l:["Коробочка с одним вкусом или ассорти","Отличный комплимент к празднику","Можно заказать несколько коробочек"]},
  {id:"box", t:"Сладкие боксы", s:"Подарочные коробки с американским печеньем кукис.", p:"от 1 000 ₽", ph:["c-box","d-box2","d-box3"], d:"Подарочные коробки с американским печеньем кукис: с ягодами, орехами, шоколадом, карамелью или сыром.", l:["Можно дополнить домашней сливочной или апельсиновой карамелью"]},
];
const escapeText = text => String(text ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const previews = new Map();
function photoUrl(id, folder = "") {
  if (!id || !/^(?:u\/)?[\w-]+$/.test(id)) return "";
  return previews.get(id) || "img/" + (id.startsWith("u/") ? "" : folder) + id + ".jpg";
}
function renderCatalog() {
  $("#cat").innerHTML = CAT.map((c,i) => `<button class="card" type="button" data-i="${i}">${c.ph[0] ? `<img src="${photoUrl(c.ph[0])}" alt="${escapeText(c.t)}" loading="lazy" width="700" height="740">` : ""}<span class="card__b"><h3>${escapeText(c.t)}</h3><p>${escapeText(c.s)}</p><span class="card__p">${escapeText(c.p)}</span></span></button>`).join("");
}
renderCatalog();
const dlg = $("#dlg"); let cur = null;
$("#cat").addEventListener("click", e => {
  const b = e.target.closest(".card"); if (!b) return; cur = CAT[+b.dataset.i];
  renderProduct(cur);
  dlg.showModal();
});
function renderProduct(product) {
  $("#dlgPh").replaceChildren(...product.ph.map(photo => {
    const image = document.createElement("img");
    image.src = photoUrl(photo);
    image.alt = product.t;
    return image;
  }));
  $("#dlgT").textContent = product.t;
  $("#dlgP").textContent = product.p;
  $("#dlgD").textContent = product.d;
  $("#dlgL").replaceChildren(...product.l.map(text => {
    const line = document.createElement("li");
    line.textContent = text;
    return line;
  }));
}
$("#dlgGo").addEventListener("click", () => { dlg.close(); setWhat(cur.t); location.hash = "order"; });
$$("dialog").forEach(d => { d.querySelector(".dlg__x").addEventListener("click", () => d.close()); d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

/* ---------- table calculator ---------- */
const st = {ad: 8, ch: 4};
const weightRules = {minimum:2, adult:180, child:115, sweetAdult:150, sweetChild:90};
const board = $("#board"), cake = $("#cake");
const fmtKg = x => String(x).replace(".", ",");
let shown = {ad: 0, ch: 0};
function calc() {
  const sweet = $("#t-sweet").checked, wed = $("#t-wed").checked, sum = $("#t-sum").checked;
  let kg = (st.ad * (sweet ? weightRules.sweetAdult : weightRules.adult) + st.ch * (sweet ? weightRules.sweetChild : weightRules.child)) / 1000;
  if (wed) kg *= 1.15; if (sum) kg *= .9;
  kg = Math.ceil(kg * 2) / 2;
  let fmt, note = "";
  if (kg <= 0) { fmt = "Добавьте гостей за столом"; }
  else {
    kg = Math.max(kg, weightRules.minimum);
    const cm = Math.round(Math.sqrt(kg) * 12.5 / 2) * 2;
    if (kg === 2) fmt = "Одноярусный торт, 16–18 см в диаметре";
    else if (kg <= 4.5) fmt = `Одноярусный торт, около ${cm} см в диаметре`;
    else if (kg <= 8) fmt = "Высокий одноярусный или двухъярусный торт";
    else if (kg <= 14) fmt = "Двухъярусный торт";
    else fmt = "Трёхъярусный торт или торт с капкейками";
    note = wed ? "Вес уже с запасом на памятный разрез." : kg >= 3 ? "Можно собрать две разные начинки в одном торте." : "Перевес в подарок.";
  }
  const k = fmtKg(kg);
  $("#resKg").textContent = k; $("#cakeKg").textContent = kg > 0 ? k + " кг" : "";
  $("#resFmt").textContent = fmt; $("#resNote").textContent = note;
  $("#resBtn").textContent = kg > 0 ? `Заказать торт на ${k} кг` : "Оставить заявку";
  $("#resBtn").dataset.kg = kg > 0 ? `${k} кг (${st.ad} взр., ${st.ch} дет.)` : "";
  cake.style.width = kg > 0 ? Math.min(48, 17 + Math.sqrt(kg) * 8) + "%" : "14%";
  cake.classList.toggle("tier2", kg > 4.5);
  $("#ad").textContent = st.ad; $("#ch").textContent = st.ch;
  seats();
}
function seats() {
  $$(".seat").forEach(s => s.remove());
  const n = st.ad + st.ch; if (!n) return;
  const r = n > 26 ? 44 : 41, scale = Math.min(1, 22 / Math.max(n, 1));
  for (let i = 0; i < n; i++) {
    const isAd = i < st.ad, a = -Math.PI / 2 + i * 2 * Math.PI / n;
    const s = document.createElement("span");
    s.className = "seat " + (isAd ? "seat--ad" : "seat--ch");
    if ((isAd && i >= shown.ad) || (!isAd && i - st.ad >= shown.ch)) s.classList.add("new");
    s.style.left = 50 + r * Math.cos(a) + "%"; s.style.top = 50 + r * Math.sin(a) + "%";
    s.style.width = (isAd ? 12 : 8.5) * Math.max(scale, .55) + "%";
    board.appendChild(s);
  }
  shown = {ad: st.ad, ch: st.ch};
}
$$(".step button").forEach(b => b.addEventListener("click", () => {
  const k = b.dataset.k; st[k] = Math.max(0, Math.min(k === "ad" ? 40 : 30, st[k] + +b.dataset.d)); calc();
}));
$$(".tgl input").forEach(i => i.addEventListener("change", calc));
$("#resBtn").addEventListener("click", () => { if ($("#resBtn").dataset.kg) $("#weight").value = $("#resBtn").dataset.kg; });
calc();

/* ---------- fillings ---------- */
const FIL = [
  ["Шоколадная девочка", "nach_457240187", ["бисквит на сгущёнке с какао","крем из сливок, сгущёнки и маскарпоне","можно добавить ягоды"], "choc kids"],
  ["Молочный ломтик", "nach_457240188", ["шоколадные коржи с мёдом","сливочный мусс со сгущёнкой"], "kids choc", "самый детский торт, как известный десерт Kinder"],
  ["Клубника в облаках", "nach_457240189", ["лёгкий ванильный бисквит","клубника","сливочный мусс со сгущёнкой"], "berry kids"],
  ["Пряный медовик", "nach_457240190", ["медовые коржи","сметанно-сливочный крем","лимонный курд"], "classic"],
  ["Сникерс", "nach_457240191", ["шоколадный бисквит","шоколадный сливочно-сырный крем","солёная карамель с арахисом","крем с арахисовой пастой"], "choc kids"],
  ["Карамельная груша", "nach_457240192", ["ванильный бисквит с карамельной пропиткой","крем на маскарпоне","пряная томлёная груша","жареный кедровый орех","взбитая карамель"], "classic"],
  ["Морковный", "nach_457240193", ["бисквит со специями, морковью и грецким орехом","сметанно-сливочный крем","апельсиновая карамель"], "classic"],
  ["Клубника в шоколаде", "nach_457240195", ["насыщенный шоколадный бисквит","крем на молочном шоколаде","клубничный конфи"], "choc berry"],
  ["Молочная девочка", "nach_457240196", ["тонкие коржи на сгущёнке","сливочный крем с маскарпоне и сгущёнкой","персики"], "kids classic", "нежный, воздушный, в меру сладкий"],
  ["Яркое лето", "nach_457240199", ["бисквит на шпинате","мусс с лаймом","конфи из клубники","сливочный кремчиз"], "berry"],
  ["Кофе Черри", "nach_457240200", ["кофейный бисквит","вишня","сливочная карамель","кремчиз"], "berry choc"],
  ["Дуэт", "nach_457240202", ["кофейный бисквит","абрикос","малина","кремчиз на сливочной карамели"], "berry"],
  ["Красный бархат", "nach_457240203", ["коржи с шоколадным послевкусием","сливочно-сырный крем","ягодная начинка на выбор"], "classic berry", "американская классика"],
  ["Медовик классический", "classic-honey", ["нежные, тончайшие, ароматные медовые коржи","сметанно-сливочный крем","по желанию — ягоды или фрукты, карамель или орехи"], "classic", "Вкус из детства"],
  ["Наполеон", null, [], "classic"],
  ["Милка", "nach_457240446", ["ультрашоколадный бисквит","сливочный крем-мусс с белым шоколадом","ганаш на молочном шоколаде"], "choc kids", "нравится всем без исключения"],
];
function renderFillings() {
$("#fmenu").innerHTML = FIL.map(([rawTitle, ph, layers, c, rawTag], index) => {
  const t = escapeText(rawTitle), tag = escapeText(rawTag);
  const title = `<h3>${t}</h3>`;
  const heading = ph ? `<button type="button" data-cut="${index}" aria-label="${t}: фото в разрезе">${title}<span class="mi__cut">в разрезе</span></button>` : title;
  const details = layers.length ? `<ul>${layers.map(x => `<li>${escapeText(x)}</li>`).join("")}</ul>` : "";
  return `<div class="mi" data-c="${escapeText(c)}">${heading}${tag ? `<span class="mi__tag">${tag}</span>` : ""}${details}</div>`;
  }).join("");
  const filter = $("#fillings .fil .on")?.dataset.f || "all";
  $$(".mi").forEach(m => m.hidden = filter !== "all" && !m.dataset.c.split(" ").includes(filter));
  const cut = filter === "all" && !$("#fmenu").dataset.open && FIL.length > 8;
  $("#fmenu").classList.toggle("cut",cut);
  $("#fmore").hidden = !cut;
  $("#fmore").textContent = "Показать все начинки (" + FIL.length + ")";
}
renderFillings();
$$("#fillings .fil button").forEach(b => b.addEventListener("click", () => {
  $$("#fillings .fil button").forEach(x => x.classList.toggle("on", x === b));
  renderFillings();
}));
$("#fmore").addEventListener("click", () => { $("#fmenu").dataset.open = 1; $("#fmenu").classList.toggle("cut", false); $("#fmore").hidden = true; });

/* ---------- lightbox ---------- */
const lb = $("#lb"), lbImg = $("#lbImg"); let LIST = [], li = 0;
const lbShow = i => { li = (i + LIST.length) % LIST.length; const [src, cap] = LIST[li]; lbImg.src = src; lbImg.alt = cap; $("#lbCap").textContent = cap; };
$("#fmenu").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const cuts = FIL.filter(f => f[1]);
  LIST = cuts.map(f => [photoUrl(f[1],"gl/"), "Начинка «" + f[0] + "»"]); lbShow(cuts.indexOf(FIL[Number(b.dataset.cut)])); lb.showModal();
});
$(".lb__prev").addEventListener("click", () => lbShow(li - 1));
$(".lb__next").addEventListener("click", () => lbShow(li + 1));
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lbShow(li - 1); if (e.key === "ArrowRight") lbShow(li + 1); });

/* ---------- works gallery ---------- */
const TABS = [["fest", "Праздничные"], ["kids", "Детские"], ["wed", "Свадебные"], ["pir", "Пирожные"], ["rul", "Меренговые рулеты"]];
let tab = "fest", lim = 12;
$("#wtabs").innerHTML = TABS.map(([k, t]) => `<button type="button" data-k="${k}" class="${k === tab ? "on" : ""}">${t}</button>`).join("");
const capOf = () => TABS.find(t => t[0] === tab)[1] + " торты и десерты Ирады";
function renderGal() {
  const items = GAL[tab];
  $("#gal").innerHTML = items.slice(0, lim).map(([s, w, h, caption], i) => `<button type="button" data-i="${i}"><img src="${photoUrl(s,"g/")}" width="${Number(w)}" height="${Number(h)}" alt="${escapeText(caption || capOf())}" loading="lazy"></button>`).join("");
  $("#more").hidden = items.length <= lim;
  $("#more").textContent = `Показать ещё ${Math.min(12, items.length - lim)}`;
}
$("#wtabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; tab = b.dataset.k; lim = 12;
  $$("#wtabs button").forEach(x => x.classList.toggle("on", x === b)); renderGal();
});
$("#more").addEventListener("click", () => { lim += 12; renderGal(); });
$("#gal").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  LIST = GAL[tab].map(([s,,,caption]) => [photoUrl(s,"gl/"), caption || capOf()]); lbShow(+b.dataset.i); lb.showModal();
});
renderGal();

/* ---------- burger ---------- */
const nav = $(".nav"), burger = $(".burger");
burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* ---------- form ---------- */
const what = $("#what");
function syncOrderOptions() {
  for (const [select, names] of [[what,CAT.map(c=>c.t)],[$("#filling"),FIL.map(f=>f[0])]]) {
    const chosen = select.value;
    select.replaceChildren(...["Помогите выбрать",...names].map(name=>new Option(name,name)));
    if (names.includes(chosen)) select.value = chosen;
  }
}
syncOrderOptions();
function setWhat(t) { what.value = t; }
const LEAD_URL = "https://script.google.com/macros/s/AKfycbzpfOLcdyY-uodUyfm1l5TLb14BmL5gcxdNSqJlL11HoOeqvPssruhsdXwWMPtqodo6WA/exec";
const form = $("#form"), sent = $("#sent"), failed = $("#failed"), sendBtn = form.querySelector('[type="submit"]');
form.addEventListener("input", e => { if (e.target.setCustomValidity) e.target.setCustomValidity(""); sent.hidden = failed.hidden = true; });
form.addEventListener("submit", async e => {
  e.preventDefault(); if (sendBtn.disabled) return;
  const f = form.elements;
  if (f.name.value.trim().length < 2) f.name.setCustomValidity("Укажите имя.");
  if (!/^(?:[78]\d{10}|\d{10})$/.test(f.phone.value.replace(/\D/g, ""))) f.phone.setCustomValidity("Проверьте номер телефона.");
  if (!form.reportValidity()) return;
  const comment = f.comment.value.trim().replace(/\s*\n\s*/g, "; ");
  const details = ["Сайт джембулочка.рф", "что: " + f.what.value, f.when.value.trim() && "когда: " + f.when.value.trim(), f.weight.value.trim() && "вес: " + f.weight.value.trim(), "начинка: " + f.filling.value, "связь: " + f.contact.value, comment].filter(Boolean).join(", ");
  const payload = {site: location.hostname, name: f.name.value.trim(), phone: f.phone.value.trim(), details, comment, website: f.website.value};
  sendBtn.disabled = true; sendBtn.textContent = "Отправляем…"; sent.hidden = failed.hidden = true;
  try {
    const r = await fetch(LEAD_URL, {method: "POST", headers: {"Content-Type": "text/plain;charset=utf-8"}, body: JSON.stringify(payload), signal: AbortSignal.timeout(20000)});
    if (!r.ok || (await r.json()).ok !== true) throw new Error("lead");
    if (!payload.website) window.ym?.(114933702, "reachGoal", "lead");
    form.reset(); sent.hidden = false;
  } catch { failed.hidden = false; }
  finally { sendBtn.textContent = "Отправить заявку"; sendBtn.disabled = false; }
});

/* ---------- floating button ---------- */
const fab = $(".fab");
const fabTick = () => { const o = $("#order").getBoundingClientRect(); fab.classList.toggle("show", scrollY > 900 && o.top > innerHeight * .6); };
addEventListener("scroll", fabTick, {passive: true}); fabTick();

/* ---------- contact clicks ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest?.('a[href^="tel:"], a[href*="vk.me/"], a[href*="t.me/"], a[href*="wa.me/"], a[href*="max.ru/"]');
  if (a) window.ym?.(114933702, "reachGoal", "contact");
});
