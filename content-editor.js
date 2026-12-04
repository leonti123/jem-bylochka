const PHOTO_SLOTS = [
  ["portrait","Портрет на главной",".hero__photo img","irada"],
  ["cake","Торт на главной",".hero__mat img","hero-flower"],
  ["about","Фото о кондитере",".about__ph img","about"]
];
const initialContent = {catalog:structuredClone(CAT),fillings:structuredClone(FIL),gallery:structuredClone(GAL),
  photos:Object.fromEntries(PHOTO_SLOTS.map(([key,,,id])=>[key,id])), font:"hand", calculator:{...weightRules}};
function resolveContent(content, values) {
  const model = structuredClone({...initialContent,...content});
  for (const product of model.catalog) {
    for (const prop of ["t","s","d","p","l"]) {
      const key = prop === "p" ? "price."+product.id : "copy.product-"+product.id+"-"+prop;
      if (key in values) product[prop] = prop === "l" ? values[key].split("\n").filter(Boolean) : values[key];
    }
  }
  return model;
}
function displayContent(model) {
  CAT.splice(0,CAT.length,...model.catalog);
  FIL.splice(0,FIL.length,...model.fillings);
  Object.assign(GAL,model.gallery);
  for (const [key,label,selector,id] of PHOTO_SLOTS) {
    const image = $(selector);
    if (!image.dataset.originalAlt) image.dataset.originalAlt = image.alt;
    image.src = photoUrl(model.photos[key] || id);
    image.alt = model.photos[key] === id ? image.dataset.originalAlt : label;
  }
  $(".hero__guide").dataset.font = model.font;
  Object.assign(weightRules,model.calculator); calc();
  renderCatalog(); renderFillings(); renderGal(); syncOrderOptions();
  if (dlg.open && cur) {
    cur = CAT.find(item=>item.id === cur.id);
    if (cur) renderProduct(cur); else dlg.close();
  }
}
function createContentEditor(root, model, message) {
  const pending = new Map();
  let processing = false;
  function element(tag,text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }
  function section(title) {
    const details = element("details");
    details.append(element("summary",title)); root.append(details);
    return details;
  }
  function button(parent,title,click) {
    const btn = element("button",title);
    btn.type = "button"; btn.className = "editor-action"; btn.onclick = click; parent.append(btn);
    return btn;
  }
  function labeled(parent,title,input) {
    const label = element("label",title); label.append(input); parent.append(label); return input;
  }
  function field(parent,title,value,change,multi=false) {
    const input = element(multi ? "textarea" : "input");
    input.value = value || ""; input.maxLength = 2000;
    input.oninput = () => change(input.value);
    return labeled(parent,title,input);
  }
  function select(parent,title,options,selected,onchange) {
    const input = element("select");
    for (const [id,label] of options) input.add(new Option(label,id));
    input.value = selected;
    input.onchange = () => onchange(input.value);
    return labeled(parent,title,input);
  }
  function picture(parent,id,folder) {
    if (!id) return;
    const img = element("img"); img.className = "editor-preview";
    img.src = photoUrl(id,folder); img.alt = "Предпросмотр фото"; parent.append(img);
  }
  function upload(parent,title,multiple,onFiles) {
    const input = element("input"); input.type = "file"; input.accept = "image/*"; input.multiple = multiple;
    labeled(parent,title,input);
    input.onchange = async () => {
      if (processing) {input.value = ""; return;}
      processing = true;
      const photos = [];
      message("Подготавливаю фотографии…");
      try {
        for (const file of input.files) {
          const image = new Image(), url = URL.createObjectURL(file);
          try {
            image.src = url; await image.decode();
            const scale = Math.min(1,1400 / Math.max(image.naturalWidth,image.naturalHeight));
            const canvas = element("canvas");
            canvas.width = Math.max(1,Math.round(image.naturalWidth*scale));
            canvas.height = Math.max(1,Math.round(image.naturalHeight*scale));
            const ctx = canvas.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0,0,canvas.width,canvas.height);
            ctx.drawImage(image,0,0,canvas.width,canvas.height);
            const id = "u/"+crypto.randomUUID();
            const data = canvas.toDataURL("image/jpeg",.82);
            previews.set(id,data); pending.set(id,data.split(",")[1]);
            photos.push([id,canvas.width,canvas.height]);
          } finally {URL.revokeObjectURL(url);}
        }
        if (photos.length) onFiles(photos);
        message("Фото подготовлены. Нажмите «Сохранить на сайте».");
      } catch {message("Не удалось открыть фото. Выберите JPEG, PNG или WebP.");}
      finally {input.value = ""; processing = false;}
    };
  }
  function move(list,from,to) { list.splice(to,0,list.splice(from,1)[0]); }
  function itemTools(parent,list,index,refresh,removeLabel) {
    const bar = element("div"); bar.className = "editor-tools"; parent.append(bar);
    button(bar,"Выше",()=>{move(list,index,index-1);refresh(index-1);}).disabled = index === 0;
    button(bar,"Ниже",()=>{move(list,index,index+1);refresh(index+1);}).disabled = index === list.length-1;
    button(bar,removeLabel,()=>{list.splice(index,1);refresh(Math.max(0,index-1));});
  }
  function itemsPanel(parent,title,items,name,edit,create) {
    const pane = element("div"); parent.append(pane);
    function draw(index=0) {
      pane.replaceChildren();
      if (items.length) {
        const chooser = select(pane,title,items.map((item,i)=>[i,name(item,i)]),index,i=>draw(+i));
        itemTools(pane,items,index,draw,"Убрать с сайта");
        edit(pane,items[index],index,()=>draw(index),()=>{chooser.options[index].textContent=name(items[index],index);});
      }
      create(pane,draw);
    }
    draw();
  }
  const gallery = section("Мои работы");
  gallery.open = true;
  let category = TABS[0][0];
  const galleryBody = element("div");
  select(gallery,"Категория работ",TABS,category,id=>{category=id; drawGallery();});
  gallery.append(galleryBody);
  function drawGallery() {
    galleryBody.replaceChildren();
    const works = model.gallery[category];
    itemsPanel(galleryBody,"Работа",works,(work,i)=>work[3] || "Фото "+(i+1),
      (pane,work,index,refresh,rename)=>{
        picture(pane,work[0],"g/");
        field(pane,"Подпись к фото",work[3],text=>{work[3]=text;rename();});
        select(pane,"Перенести в категорию",TABS,category,id=>{
          if(id===category)return;
          works.splice(index,1);model.gallery[id].unshift(work);category=id;
          gallery.querySelector("select").value=id;drawGallery();
        });
        upload(pane,"Заменить это фото",false,([photo])=>{works[index]=[...photo,work[3]||""];refresh();});
      },(pane,draw)=>upload(pane,"Добавить работы с телефона или компьютера",true,photos=>{
        works.unshift(...photos);draw(0);
      }));
  }
  drawGallery();
  const catalog = section("Торты и десерты");
  itemsPanel(catalog,"Карточка товара",model.catalog,p=>p.t||"Новый товар",(pane,p,index,refresh,rename)=>{
    field(pane,"Название товара",p.t,v=>{p.t=v;rename();});
    field(pane,"Цена",p.p,v=>p.p=v);
    field(pane,"Подпись на карточке",p.s,v=>p.s=v);
    field(pane,"Подробное описание",p.d,v=>p.d=v,true);
    field(pane,"Условия, по одному на строку",p.l.join("\n"),v=>p.l=v.split("\n").filter(Boolean),true);
    p.ph.forEach((id,i)=>{
      const row = element("div"); pane.append(row); picture(row,id,"");
      if (i===0) row.append(element("small","Обложка карточки"));
      itemTools(row,p.ph,i,refresh,"Убрать фото");
      upload(row,"Заменить фото",false,([photo])=>{p.ph[i]=photo[0];refresh();});
    });
    upload(pane,"Добавить фото товара",true,photos=>{p.ph.push(...photos.map(p=>p[0]));refresh();});
  },(pane,draw)=>button(pane,"Добавить товар",()=>{
    model.catalog.push({id:"item-"+crypto.randomUUID(),t:"Новый товар",s:"",p:"",d:"",l:[],ph:[]});
    draw(model.catalog.length-1);
  }));
  const fillings = section("Начинки");
  itemsPanel(fillings,"Начинка",model.fillings,f=>f[0]||"Новая начинка",(pane,f,index,refresh,rename)=>{
    field(pane,"Название начинки",f[0],v=>{f[0]=v;rename();});
    field(pane,"Состав, по одному слою на строку",f[2].join("\n"),v=>f[2]=v.split("\n").filter(Boolean),true);
    field(pane,"Примечание",f[4],v=>f[4]=v);
    const filters = element("fieldset"); filters.append(element("legend","Фильтры начинки")); pane.append(filters);
    for(const [key,label] of [["choc","Шоколадные"],["berry","С ягодами"],["kids","Любят дети"],["classic","Классика"]]) {
      const option = element("label"); const box = element("input"); box.type="checkbox";
      box.checked = f[3].split(" ").includes(key);
      box.onchange = ()=>{const keys=new Set(f[3].split(" ").filter(Boolean));if(box.checked)keys.add(key);else keys.delete(key);f[3]=[...keys].join(" ");};
      option.append(box,document.createTextNode(label)); filters.append(option);
    }
    picture(pane,f[1],"gl/");
    upload(pane,"Фото в разрезе",false,([photo])=>{f[1]=photo[0];refresh();});
    if (f[1]) button(pane,"Убрать фото разреза",()=>{f[1]=null;refresh();});
  },(pane,draw)=>button(pane,"Добавить начинку",()=>{model.fillings.push(["Новая начинка",null,[],"classic"]);draw(model.fillings.length-1);}));
  const home = section("Фотографии и шрифт главной");
  for(const [key,title] of PHOTO_SLOTS) {
    const row=element("div");home.append(row);
    function draw(){row.replaceChildren();picture(row,model.photos[key],"");upload(row,title,false,([photo])=>{model.photos[key]=photo[0];draw();});}
    draw();
  }
  select(home,"Шрифт фразы про мир сладостей",[["hand","Рукописный"],["serif","Книжный"],["sans","Простой"]],model.font,v=>model.font=v);
  const calculator = section("Расчёт веса торта");
  const rules = [["minimum","Минимальный вес, кг",.1,100,.1],["adult","На взрослого, г",1,1000,1],["child","На ребёнка, г",1,1000,1],["sweetAdult","На взрослого при других сладостях, г",1,1000,1],["sweetChild","На ребёнка при других сладостях, г",1,1000,1]];
  for (const [key,label,min,max,step] of rules) {
    const input=element("input"); input.type="number"; input.min=min; input.max=max; input.step=step;
    input.required=true; input.value=model.calculator[key]; input.oninput=()=>model.calculator[key]=input.valueAsNumber;
    input.oninvalid=()=>{calculator.open=true;}; labeled(calculator,label,input);
  }
  return {model, payload(){
    if (processing) throw Error("Дождитесь подготовки фотографии.");
    if (model.catalog.some(p=>!p.t.trim()) || model.fillings.some(f=>!f[0].trim())) throw Error("Укажите название для каждого товара и начинки.");
    const used = new Set([...Object.values(model.photos),...model.catalog.flatMap(p=>p.ph),...model.fillings.map(f=>f[1]),...Object.values(model.gallery).flat().map(w=>w[0])]);
    const images = [...pending].filter(([id])=>used.has(id)).map(([id,jpeg])=>({id,jpeg}));
    if (images.length>50 || images.reduce((sum,p)=>sum+p.jpeg.length,0)>8000000) throw Error("Слишком много новых фото за раз. Уберите часть и сохраните их следующим разом.");
    return {content:model,images};
  }, saved(){pending.clear();}};
}
