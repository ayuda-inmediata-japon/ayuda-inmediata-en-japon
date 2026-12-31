/* Ayuda Inmediata en Japón: una sola rama de lectura a la vez. */
(() => {
  'use strict';
  const page = location.pathname.split('/').pop() || 'index.html';
  const doc = document;
  const home = page === 'index.html';
  const excluded = '#medicion-opcional,[data-aij-cortina-excluir]';
  const flat = {
    'seguros.html': 'main > section',
    'tax-free.html': 'main > article',
    'consultar-pension-japon.html': 'main > section',
    'estudiar-trabajar.html': 'main > section',
    'estudiar-japon-gogo-nihon.html': 'main > section',
    'cuadernillo-japones-01.html': 'main > section[id^="ficha-"], main > section#soluciones'
  };
  const english = (doc.documentElement.lang || '').toLowerCase().startsWith('en');
  const words = english ? {back:'← Back to topics',up:'← Back one level'} : {back:'← Volver a los temas',up:'← Volver al apartado anterior'};
  const q = (s, root = doc) => root.querySelector(s);
  const all = (s, root = doc) => Array.from(root.querySelectorAll(s));
  function sectionShell(section) {
    const title = q(':scope > h2, :scope > h3', section);
    if (!title || section.hidden) return;
    const shell = doc.createElement('details');
    shell.className = 'aij-cortina-ficha';
    const summary = doc.createElement('summary');
    summary.textContent = title.textContent.trim();
    section.before(shell);
    shell.append(summary, section);
  }
  if (flat[page]) all(flat[page]).forEach(sectionShell);
  const back = doc.createElement('button');
  back.type = 'button';
  back.className = 'aij-cortina-retorno';
  // El regreso conserva su función de un nivel; solo cambia su presentación.
  const floatingStyle = doc.createElement('style');
  floatingStyle.textContent = `
    html body > button.aij-cortina-retorno {
      position:fixed!important; z-index:9992!important; top:auto!important; left:auto!important;
      right:235px!important; bottom:max(12px,env(safe-area-inset-bottom,0px))!important;
      display:inline-flex!important; align-items:center!important; justify-content:center!important; gap:7px!important;
      box-sizing:border-box!important; width:auto!important; max-width:calc(100vw - 24px)!important;
      min-height:44px!important; height:44px!important; margin:0!important; padding:8px 12px!important;
      border:1px solid #a5c9b9!important; border-radius:24px!important;
      background:#17312e!important; color:#fff!important; -webkit-text-fill-color:#fff!important;
      font:700 14px/1.2 system-ui,-apple-system,sans-serif!important;
      box-shadow:0 3px 12px #0006!important; cursor:pointer!important; white-space:nowrap!important;
    }
    html body > button.aij-cortina-retorno[data-visible="false"] {display:none!important}
    html body > button.aij-cortina-retorno svg {width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
    html body > button.aij-cortina-retorno:focus-visible {outline:3px solid #ffd480!important;outline-offset:3px!important}
    html body > button.aij-cortina-retorno .aij-retorno-corto {display:none}
    html body:has(> button.aij-cortina-retorno[data-visible="true"]) > #aij-go-top {right:125px!important;bottom:max(12px,env(safe-area-inset-bottom,0px))!important}
    @media(max-width:600px) {
      html body > button.aij-cortina-retorno {right:196px!important;bottom:max(10px,env(safe-area-inset-bottom,0px))!important;padding:8px 9px!important;font-size:14px!important;gap:5px!important}
      html body > button.aij-cortina-retorno .aij-retorno-largo {display:none}
      html body > button.aij-cortina-retorno .aij-retorno-corto {display:inline}
      html body:has(> button.aij-cortina-retorno[data-visible="true"]) > #aij-go-top {right:112px!important}
    }
    @media(max-width:350px) {
      html body > button.aij-cortina-retorno {right:max(10px,env(safe-area-inset-right,0px))!important;bottom:calc(max(10px,env(safe-area-inset-bottom,0px)) + 50px)!important}
      html body > button.aij-cortina-retorno .aij-retorno-largo {display:inline}
      html body > button.aij-cortina-retorno .aij-retorno-corto {display:none}
      html:has(body > button.aij-cortina-retorno[data-visible="true"]) {scroll-padding-bottom:120px!important}
      html body:has(> button.aij-cortina-retorno[data-visible="true"]) > .aij-nav-reserva-espacio {height:120px!important}
    }
    @media print {html body > button.aij-cortina-retorno {display:none!important}}
  `;
  doc.head.append(floatingStyle);
  function updateBackVisibility() {
    if (!active || !back.isConnected) return;
    const summary = q(':scope > summary', active);
    // Si el título sigue a la vista, se puede cerrar desde él.
    back.dataset.visible = String(!summary || summary.getBoundingClientRect().bottom < 0);
  }
  window.addEventListener('scroll', updateBackVisibility, {passive:true});
  window.addEventListener('resize', updateBackVisibility, {passive:true});
  let active = null, masked = [], expanded = [], launchers = new WeakMap();
  let externalHash = '';
  const html = doc.documentElement;
  const tag = el => el?.tagName;
  const isDetails = el => tag(el) === 'DETAILS' && !el.closest(excluded);
  function rootFor(el) {
    if (home) return el.closest('main') || (el.closest('#wx-more') ? el.closest('#clima-en-japon') : null);
    return el.closest('main') ? doc.body : null;
  }
  function above(el) {
    if (!el) return null;
    const ancestors = [];
    for(let p=el.parentElement; p && p!==doc.body; p=p.parentElement) {
      if (isDetails(p) || p.matches('section[id]:is(#venir,#residentes,#derechos,#ofertas,#publicar)')) ancestors.push(p);
      if (home && p.matches('#clima-en-japon,main')) break;
    }
    return ancestors.find(p => !(home && p.id === 'clima-en-japon')) || null;
  }
  function unmask() {
    back.remove();
    masked.forEach(el => el.classList.remove('aij-cortina-oculta'));
    expanded.forEach(el => el.classList.remove('aij-cortina-rama'));
    masked = []; expanded = [];
    html.classList.remove('aij-cortina-lectura');
    if (active) active.classList.remove('aij-cortina-contenido');
  }
  function focusStart(panel) {
    const start = q(':scope > summary, :scope > h1, :scope > h2, :scope > h3',panel) || panel;
    if (start.tagName!=='SUMMARY' && !start.hasAttribute('tabindex'))start.setAttribute('tabindex','-1');
    start.focus({preventScroll:true});
    start.scrollIntoView({block:'start',behavior:'instant'});
  }
  function show(panel, opener, jump = true) {
    const root = rootFor(panel);
    if (!root || panel.closest(excluded)) return;
    unmask();
    active = panel;
    if (opener) launchers.set(panel, opener);
    for(let p=panel; p && p!==root; p=p.parentElement){if(isDetails(p))p.open=true;}
    // No se cierran controles de privacidad ni los detalles que pertenecen a la rama escogida.
    for(const d of all('details[open]',root)){
      if(isDetails(d) && d!==panel && !d.contains(panel) && !panel.contains(d)) d.open=false;
    }
    // Al volver a nivel superior muestra el índice de sus hijos, no artículos abiertos.
    for(const d of all('details[open]',panel)){if(isDetails(d))d.open=false;}
    for(let node=panel; node && node!==root; node=node.parentElement) {
      const parent=node.parentElement;
      if(!parent) break;
      if (parent!==root && /grid|flex/.test(getComputedStyle(parent).display)) {
        parent.classList.add('aij-cortina-rama');
        expanded.push(parent);
      }
      for(const sibling of parent.children) {
        if(sibling===node || /^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT|LINK)$/.test(tag(sibling))) continue;
        sibling.classList.add('aij-cortina-oculta');
        masked.push(sibling);
      }
    }
    active.classList.add('aij-cortina-contenido');
    html.classList.add('aij-cortina-lectura');
    const isParent = !!above(panel);
    const full = (isParent ? words.up : words.back).replace(/^← /,'');
    back.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg><span class="aij-retorno-largo"></span><span class="aij-retorno-corto" aria-hidden="true"></span>';
    q('.aij-retorno-largo',back).textContent = full;
    q('.aij-retorno-corto',back).textContent = english ? (isParent?'Back':'Topics') : (isParent?'Anterior':'Temas');
    back.setAttribute('aria-label',full);
    back.title=full;
    back.dataset.visible='false';
    doc.body.append(back);
    if (jump) focusStart(panel);
    updateBackVisibility();
    requestAnimationFrame(updateBackVisibility);
    if (!home) document.dispatchEvent(new Event('aij:index-view'));
  }
  function reset() {unmask();active=null;}
  function leave() {
    const old=active;
    if(!old)return;
    const parent=above(old);
    const trigger=launchers.get(old) || q(':scope > summary',old);
    if(isDetails(old))old.open=false;
    if(old.matches('section[id]:is(#venir,#residentes,#derechos,#ofertas,#publicar)')){
      old.hidden=true;
      all('.tema-btn').forEach(b=>b.setAttribute('aria-expanded','false'));
    }
    if (old.matches('.provider-options')) {
      old.hidden=true;
      if(trigger)trigger.setAttribute('aria-expanded','false');
    }
    if(externalHash && location.hash===externalHash) {
      history.replaceState(history.state,'',location.pathname+location.search);
      externalHash='';
      if (!parent && /^(planifica|turismo)\.html$/.test(page)) doc.body.classList.remove('modo-subtema');
      if (!parent && page === 'descubre-japon.html') window.dispatchEvent(new Event('hashchange'));
    }
    if(parent)show(parent,null,false);else reset();
    if(trigger && trigger.getClientRects().length){
      trigger.focus({preventScroll:true});
      trigger.scrollIntoView({block:'nearest',behavior:'instant'});
    } else if(parent) {
      focusStart(parent);
    } else {
      const fallback = q('main h1, header h1, main h2, h1');
      if(fallback){fallback.setAttribute('tabindex','-1');fallback.focus({preventScroll:true});fallback.scrollIntoView({block:'start',behavior:'instant'});}
    }
  }
  back.addEventListener('click',leave);
  doc.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.defaultPrevented||!active||e.target.closest?.('dialog[open],[role="dialog"]'))return;
    e.preventDefault();leave();
  });
  doc.addEventListener('click',e=>{
    if(e.button||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const el=e.target;
    // En el cuadernillo, volver desde cualquier rama sin dejar el índice oculto.
    const retorno=page==='cuadernillo-japones-01.html' && el.closest?.('a[data-cuadernillo-ir]');
    if(retorno) {
      const id=retorno.getAttribute('href')?.slice(1),destino=id&&doc.getElementById(id);
      if(destino) {
        e.preventDefault();
        reset(); externalHash='';
        all('main details').forEach(d=>{if(isDetails(d))d.open=false;});
        history.pushState(null,'','#'+id);
        destino.setAttribute('tabindex','-1');
        destino.focus({preventScroll:true});
        destino.scrollIntoView({block:'start',behavior:'instant'});
        return;
      }
    }
    const summary=el.closest?.('summary');
    if(summary && !el.closest('a,button,input,select,label')) {
      const panel=summary.parentElement;
      if(!isDetails(panel)||!rootFor(panel))return;
      if (active===panel) {
        e.preventDefault();leave();return;
      }
      requestAnimationFrame(()=>{if(panel.open)show(panel,summary);});
      return;
    }
    const btn=el.closest?.('.options-toggle,.tema-btn');
    if(btn && /^(reservas|trabajo)\.html$/.test(page)) {
      const panel=doc.getElementById(btn.getAttribute('aria-controls')||btn.dataset.target||'');
      if(panel)requestAnimationFrame(()=>{
        if(!panel.hidden && btn.getAttribute('aria-expanded')==='true')show(panel,btn);
        else if(active===panel)leave();
      });
    }
    const a=el.closest?.('a[href^="#"]');
    if(a && a.hash && a.hash===location.hash)requestAnimationFrame(fromHash);
  });
  function fromHash() {
    let id;
    try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
    // Atrás/Adelante desde un tema abierto manualmente también vuelve a una vista limpia.
    if(page==='videoteca.html' && (!id || id==='indice-videos')){
      reset();
      externalHash='';
      all('#indice-videos details[open]').forEach(panel=>{if(isDetails(panel))panel.open=false;});
      return;
    }
    const target=id&&doc.getElementById(id);
    if(!target){if(active&&externalHash){reset();externalHash='';}return;}
    if(!rootFor(target)||target.closest(excluded))return;
    let panel;
    // En las fichas planas se conserva el ancla original dentro del abanico.
    if (target.closest('.aij-cortina-ficha')) panel=target.closest('details');
    else if (isDetails(target)) panel=target;
    else panel=target.closest('details');
    if(!panel && /^(noticias|vida-tramites|seguros|trabajo|descubre-japon)\.html$/.test(page))
      panel=target.closest('section[id],article[id]');
    if(!panel || panel.closest(excluded)){
      if(active && externalHash && !active.contains(target)){reset();externalHash='';}
      return;
    }
    if(page==='trabajo.html'){
      const sector=panel.closest('main > section[id]');
      if(sector){
        for(const b of all('.tema-btn')){
          const s=doc.getElementById(b.dataset.target);
          if(s)s.hidden=s!==sector;
          b.setAttribute('aria-expanded',String(s===sector));
        }
      }
    }
    if (panel.closest('[hidden]')) return;
    externalHash=location.hash;
    show(panel,null,false);
    requestAnimationFrame(()=>{if(active===panel)target.scrollIntoView({block:'start',behavior:'instant'});});
  }
  doc.addEventListener('aij:reservas-tema',e=>{
    if(page!=='reservas.html')return;
    const panel=e.detail?.target?.closest('details');
    if(panel?.open)show(panel,e.detail.opener);
  });
  window.addEventListener('hashchange',()=>requestAnimationFrame(fromHash));
  if (location.hash) requestAnimationFrame(fromHash);
})();