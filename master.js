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
  addCopy('intro','О кондитере на главной','.hero__lead');
  addCopy('experience','Стаж — год','.chips li:last-child b');
  addCopy('experience-caption','Стаж — подпись','.chips li:last-child span');
  addCopy('photo-note','Подпись у фотографии','.hero__note');
  addCopy('hero-button','Кнопка заказа','.hero__btns a');
  addCopy('rating','Оценка','.chips strong');
  addCopy('count','Количество начинок','.chips li:nth-child(2) b');
  addCopy('term','Срок заказа','.chips li:nth-child(3) b');
  addSeries('chip','Подпись показателя','.chips li:not(:last-child) span');
  addSeries('perk','Преимущество','.perk b');
  addSeries('perk-text','Описание преимущества','.perk p');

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
  CAT.forEach((item, index) => {
    const card = document.querySelectorAll('#cat .card')[index];
    const section = 'Каталог · ' + item.t;
    for (const [prop,label] of [['t','Название'],['s','Подпись на карточке'],['p','Цена'],['d','Подробное описание'],['l','Условия, по одному на строку']]) {
      const original = prop === 'l' ? item.l.join('\n') : item[prop];
      const key = prop === 'p' ? 'price.' + item.id : 'copy.product-' + item.id + '-' + prop;
      fields.push({key, section, label, original, render(value) {
        item[prop] = prop === 'l' ? value.split('\n').filter(Boolean) : value;
        if (prop === 't') {
          card.querySelector('h3').textContent = value;
          card.querySelector('img').alt = value;
          what.options[index+1].textContent = value;
        }
        if (prop === 'p') card.querySelector('.card__p').textContent = value;
        if (prop === 's') card.querySelector('p').textContent = value;
        if (cur === item) renderProduct(item);
      }});
    }
  });
  const modal = document.querySelector('#master');
  const login = document.querySelector('#master-login');
  const editor = document.querySelector('#master-edit');
  const status = document.querySelector('#master-status');
  const grid = document.querySelector('#master-fields');
  const cacheKey = 'jem-bylochka-public-v1';
  let token = '', revision = -1, values = {}, busy = false;
  function apply(state) {
    if (!Number.isInteger(state?.revision) || state.revision < revision || !state.values) return;
    revision = state.revision;
    values = state.values;
    fields.forEach(f => f.render(values[f.key] ?? f.original));
    try {localStorage.setItem(cacheKey, JSON.stringify(state));} catch {}
  }
  try {apply(JSON.parse(localStorage.getItem(cacheKey)));} catch {}
  fetch('site-content.json?v='+Math.floor(Date.now()/60000),{cache:'no-store'}).then(r => r.json()).then(apply).catch(()=>{});
  function showEditor() {
    grid.replaceChildren();
    const groups = new Map();
    for (const f of fields) {
      if (!groups.has(f.section)) {
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = f.section;
        details.open = groups.size === 0;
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
    document.querySelector('#master-title').textContent = 'Тексты и цены';
  }
  function showLogin() {
    token = ''; editor.hidden = true; login.hidden = false;
    document.querySelector('#master-title').textContent = 'Вход для мастера';
  }
  const errors = {github_access:'Сохранение в GitHub временно недоступно.',password:'Проверьте пароль.',locked:'Попробуйте через 15 минут.',session:'Войдите ещё раз.',size:'Сократите текст.',conflict:'Сайт уже изменился. Откройте редактор заново.',busy:'Попробуйте ещё раз.'};
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const signingIn = event.target === login;
    const changes = {...values};
    if (!signingIn) fields.forEach(f => {
      const value = editor.elements.namedItem(f.key).value.trim();
      if (value === f.original) delete changes[f.key]; else changes[f.key] = value;
    });
    const data = signingIn ? {action:'login',password:login.querySelector('input').value} : {action:'save',revision:editor.dataset.revision*1,token,values:changes};
    busy = true;
    const button = event.target.querySelector('button');
    button.disabled = true;
    status.textContent = signingIn ? 'Проверяю пароль…' : 'Сохраняю…';
    try {
      const result = await fetch(endpoint,{method:'POST',body:JSON.stringify(data),signal:AbortSignal.timeout(30000)}).then(r=>r.json());
      if (result.error) {
        if (result.error === 'session' || result.error === 'conflict') showLogin();
        throw new Error(errors[result.error] || 'Не удалось сохранить.');
      }
      apply(result.state);
      editor.dataset.revision = result.state.revision;
      if (signingIn) { token = result.token; login.reset(); showEditor(); }
      status.textContent = signingIn ? '' : 'Сохранено. Сайт обновится после публикации GitHub Pages.';
    } catch (e) {status.textContent = Object.values(errors).includes(e.message) ? e.message : 'Не удалось связаться с сайтом. Попробуйте ещё раз.';}
    finally {busy = false; button.disabled = false;}
  }
  login.addEventListener('submit',submit);
  editor.addEventListener('submit',submit);
  document.querySelector('#master-open').onclick = () => {if (!busy) {showLogin(); status.textContent=''; modal.showModal();}};
  modal.querySelector('.master-close').onclick = () => modal.close();
})();
