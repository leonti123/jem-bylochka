(() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbxyCZiQDCyJikqE_0m6gROV9tf_E57os2ehPmEcZgs23vTSZndLAmcrVarVxZzL5wuyUQ/exec';
  const fields = [];
  function addCopy(key, label, selector) {
    const node = document.querySelector(selector);
    fields.push({key:'copy.' + key, label, original:node.textContent, render:value => { node.textContent = value; }});
  }
  addCopy('name','Подпись на главной','.hero__who span');
  addCopy('intro','О кондитере на главной','.hero__lead');
  addCopy('delivery','Условия доставки','#delivery .dlc p');
  addCopy('pickup','Самовывоз','#delivery .dlc:nth-child(3) p');
  CAT.forEach((item, index) => {
    fields.push({key:'price.' + item.id, label:item.t, original:item.p, render:value => {
      item.p = value;
      document.querySelectorAll('#cat .card__p')[index].textContent = value;
      if (cur === item) document.querySelector('#dlgP').textContent = value;
    }});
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
    for (const f of fields) {
      const label = document.createElement('label');
      label.textContent = f.label;
      const input = document.createElement(f.key.startsWith('price.') ? 'input' : 'textarea');
      input.name = f.key; input.required = true; input.maxLength = 1200;
      input.value = values[f.key] ?? f.original;
      label.append(input); grid.append(label);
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
