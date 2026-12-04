(() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbxyCZiQDCyJikqE_0m6gROV9tf_E57os2ehPmEcZgs23vTSZndLAmcrVarVxZzL5wuyUQ/exec';
  const fields = [];
  let section = 'Главная';
  function addCopy(key, label, selector) {
    const node = typeof selector === 'string' ? document.querySelector(selector) : selector;
    const original = Array.from(node.childNodes, child => child.nodeName === 'BR' ? '\n' : child.textContent).join('');
    fields.push({key:'copy.' + key, section, label, original, render(value) {
      node.replaceChildren();
      value.split('\n').forEach((line, index) => {
        if (index) node.append(document.createElement('br'));
        node.append(line);
      });
    }});
  }
  function addSeries(key, label, selector) {
    document.querySelectorAll(selector).forEach((node, i) => addCopy(key + '-' + (i+1), label + ' ' + (i+1), node));
  }
  addCopy('name','Подпись на главной','.hero__who span');
  addCopy('headline','Заголовок','.hero h1');
  addCopy('guide','Фраза про мир сладостей','.hero__guide');
  addCopy('intro','О кондитере на главной','.hero__lead');
  addCopy('experience','Стаж — год','.chips li:last-child b');
  addCopy('experience-caption','Стаж — подпись','.chips li:last-child span');
  addCopy('hero-button','Кнопка заказа','.hero__btns a');
  addCopy('rating','Оценка','.chips strong');
  addCopy('count','Количество начинок','.chips li:nth-child(2) b');
  addCopy('term','Срок заказа','.chips li:nth-child(3) b');
  addSeries('chip','Подпись показателя','.chips li:not(:last-child) span');
  addSeries('perk','Преимущество','.perk b');

  section = 'Разделы сайта';
  document.querySelectorAll('main section[id] h2').forEach(node => {
    const id = node.closest('section').id;
    const title = node.textContent;
    addCopy(id + '-heading', title + ' — заголовок',node);
    if (node.nextElementSibling?.matches('p') && id !== 'about') {
      addCopy(id + '-intro',title + ' — вступление',node.nextElementSibling);
    }
  });
  addSeries('about','О кондитере — абзац','.about__txt p');
  addCopy('about-photo','Подпись под портретом','.about__ph figcaption');
  section = 'Доставка и самовывоз';
  addSeries('delivery-title','Заголовок карточки','.dlc h3');
  addCopy('delivery','Условия доставки','#delivery .dlc p');
  addCopy('flowers','Цветы и открытка','#delivery .dlc:nth-child(2) p');
  addCopy('pickup','Самовывоз','#delivery .dlc:nth-child(3) p');
  addCopy('storage','Хранение','#delivery .dlc:nth-child(4) p');
  section = 'Частые вопросы';
  document.querySelectorAll('.faq details').forEach((node,i) => {
    addCopy('question-'+i,'Вопрос '+(i+1),node.querySelector('summary'));
    addCopy('answer-'+i,'Ответ '+(i+1),node.querySelector('p'));
  });
  section = 'Контакты';
  const phoneLinks = [...document.querySelectorAll('a[href^="tel:"]')];
  fields.push({key:'copy.phone',section,label:'Номер телефона',original:phoneLinks[0].textContent.trim(),render(value){
    const digits = value.replace(/[^+0-9]/g,'');
    for (const link of phoneLinks) {
      link.href = 'tel:'+digits;
      const text = link.querySelector('span') || [...link.childNodes].find(n=>n.nodeType===3);
      if (text) text.textContent = value;
    }
  }});
  for (const [key,label,host] of [['telegram','Telegram','t.me'],['vk-chat','Сообщения ВКонтакте','vk.me'],['vk-group','Группа ВКонтакте','vk.ru']]) {
    const links = [...document.querySelectorAll('a[href^="https://'+host+'/"]')];
    fields.push({key:'copy.'+key,section,label,original:links[0].href,render(value) {
      try {const url=new URL(value);if(url.protocol==='https:') links.forEach(a=>a.href=url.href);}catch{}
    }});
  }
  const modal = document.querySelector('#master');
  const login = document.querySelector('#master-login');
  const editor = document.querySelector('#master-edit');
  const status = document.querySelector('#master-status');
  const grid = document.querySelector('#master-fields');
  const cacheKey = 'jem-bylochka-public-v1';
  let token = '', revision = -1, values = {}, busy = false;
  let content = {}, contentEditor;
  function apply(state) {
    if (!Number.isInteger(state?.revision) || state.revision < revision || !state.values) return;
    revision = state.revision;
    values = state.values;
    content = state.content || {};
    const model = resolveContent(content,values);
    fields.forEach(f => f.render(values[f.key] ?? f.original));
    displayContent(model);
    if (!Object.hasOwn(values,'copy.count')) document.querySelector('.chips li:nth-child(2) b').textContent = FIL.length;
    try {localStorage.setItem(cacheKey, JSON.stringify(state));} catch {}
  }
  try {apply(JSON.parse(localStorage.getItem(cacheKey)));} catch {}
  fetch('site-content.json?v='+Math.floor(Date.now()/60000),{cache:'no-store'}).then(r => r.json()).then(apply).catch(()=>{});
  function showEditor() {
    grid.replaceChildren();
    contentEditor = createContentEditor(grid,resolveContent(content,values),text=>{status.textContent=text;});
    const groups = new Map();
    for (const f of fields) {
      if (!groups.has(f.section)) {
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = f.section;
        details.open = false;
        details.append(summary);
        grid.append(details);
        groups.set(f.section,details);
      }
      const label = document.createElement('label');
      label.textContent = f.label;
      const input = document.createElement(f.key.startsWith('price.') ? 'input' : 'textarea');
      input.name = f.key;  input.maxLength = 1200;
      input.value = values[f.key] ?? f.original;
      label.append(input); groups.get(f.section).append(label);
    }
    login.hidden = true; editor.hidden = false;
    document.querySelector('#master-title').textContent = 'Управление сайтом';
  }
  function showLogin() {
    token = ''; editor.hidden = true; login.hidden = false;
    document.querySelector('#master-title').textContent = 'Вход для мастера';
  }
  const errors = {github_access:'Сохранение в GitHub временно недоступно.',password:'Проверьте пароль.',locked:'Попробуйте через 15 минут.',session:'Войдите ещё раз.',image:'Проверьте размер и формат фотографии.',size:'Слишком много данных для одного сохранения.',conflict:'Сайт уже изменился. Откройте редактор заново.',busy:'Попробуйте ещё раз.'};
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const signingIn = event.target === login;
    const changes = {...values};
    if (!signingIn) fields.forEach(f => {
      const value = editor.elements.namedItem(f.key).value.trim();
      if (value === f.original) delete changes[f.key]; else changes[f.key] = value;
    });
    let media;
    if (!signingIn) {
      const phone = changes['copy.phone'];
      if (phone !== undefined && !/^\+?[0-9]{10,15}$/.test(phone.replace(/[ ()-]/g,''))) {status.textContent='Проверьте номер телефона в контактах.';return;}
      try {media = contentEditor.payload();} catch (error) {status.textContent=error.message;return;}
      for (const key of Object.keys(changes)) {
        if (key.startsWith('price.') || key.startsWith('copy.product-')) delete changes[key];
      }
      for (const key of ['telegram','vk-chat','vk-group']) {
        const value = changes['copy.'+key];
        if (value !== undefined && !/^https:\/\/[^\s/]+\/.+/.test(value)) {status.textContent='Укажите полную ссылку контакта с https://';return;}
      }
    }
    const data = signingIn ? {action:'login',password:login.querySelector('input').value} : {action:'save',revision:editor.dataset.revision*1,token,values:changes,...media};
    busy = true;
    const button = event.target.querySelector('button.btn--jam');
    button.disabled = true; editor.inert = true;
    status.textContent = signingIn ? 'Проверяю пароль…' : 'Сохраняю…';
    try {
      const result = await fetch(endpoint,{method:'POST',body:JSON.stringify(data),signal:AbortSignal.timeout(150000)}).then(r=>r.json());
      if (result.error) {
        if (result.error === 'session' || result.error === 'conflict') showLogin();
        throw new Error(errors[result.error] || 'Не удалось сохранить.');
      }
      if (!signingIn && !result.state?.content) throw new Error('Сервер не подтвердил сохранение фотографий.');
      apply(result.state);
      if (!signingIn) contentEditor.saved();
      editor.dataset.revision = result.state.revision;
      if (signingIn) { token = result.token; login.reset(); showEditor(); }
      status.textContent = signingIn ? '' : 'Сохранено. Сайт обновится после публикации GitHub Pages.';
    } catch (e) {status.textContent = Object.values(errors).includes(e.message) ? e.message : 'Не удалось связаться с сайтом. Попробуйте ещё раз.';}
    finally {busy = false; button.disabled = false; editor.inert = false;}
  }
  login.addEventListener('submit',submit);
  editor.addEventListener('submit',submit);
  document.querySelector('#master-open').onclick = () => {if (!busy) {showLogin(); status.textContent=''; modal.showModal();}};
  modal.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
  modal.querySelector('.master-close').onclick = () => {if(!busy)modal.close();};
})();
