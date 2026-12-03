/* La ficha, el buscador y los vídeos no se comunican con Analytics. */
(() => {
  'use strict';
  const key = 'aij-videoteca-medicion-v1';
  const panel = document.getElementById('medicion-opcional');
  const status = document.getElementById('estado-medicion');
  const accept = document.getElementById('aceptar-medicion');
  const reject = document.getElementById('rechazar-medicion');
  let frame;
  let alreadyLoaded = false;
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  panel.open = !['si', 'no'].includes(choice);
  function setChoice(value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      choice = 'no';
      render();
      if (value === 'si') status.textContent = 'No se pudo guardar tu elección. La medición sigue desactivada.';
      return;
    }
    choice = value;
    render();
  }
  function render() {
    status.textContent = choice === 'si' ? 'Medición aceptada.' : 'Medición desactivada.';
    accept.setAttribute('aria-pressed', String(choice === 'si'));
    reject.setAttribute('aria-pressed', String(choice === 'no'));
    if (choice !== 'si') {
      if (frame) { frame.remove(); frame = null; }
      clearPilotCookies();
      return;
    }
    if (alreadyLoaded) return;
    alreadyLoaded = true;
    const source = new URL(location.href).searchParams;
    const target = new URL('videoteca-medicion.html', location.href);
    if (['facebook', 'instagram', 'tiktok', 'youtube'].includes(source.get('utm_source')) &&
        source.get('utm_medium') === 'social' && source.get('utm_campaign') === 'guia_desde_redes') {
      for (const param of ['utm_source', 'utm_medium', 'utm_campaign']) {
        target.searchParams.set(param, source.get(param));
      }
      if (['konbini', 'pedir_la_cuenta', 'tramites_municipales', 'manga_anime'].includes(source.get('utm_content'))) {
        target.searchParams.set('utm_content', source.get('utm_content'));
      }
    }
    frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'Medición opcional de visitas';
    frame.referrerPolicy = 'no-referrer';
    frame.src = target.href;
    document.body.append(frame);
  }
  function clearPilotCookies() {
    const path = new URL('.', location.href).pathname;
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (/^aij_videoteca_(?:_?ga)(?:_[A-Za-z0-9]+)?$/.test(name)) {
        document.cookie = name + '=; Max-Age=0; Path=' + path + '; SameSite=Lax';
      }
    }
  }
  accept.addEventListener('click', () => setChoice('si'));
  reject.addEventListener('click', () => setChoice('no'));
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    choice = event.newValue;
    render();
  });
  render();
})();
