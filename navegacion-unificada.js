/* Navegación común: dos accesos flotantes, sin controles duplicados. */
(() => {
  'use strict';
  function init() {
    const d=document, body=d.body;
    if(!body || d.getElementById('aij-go-top')) return;
    let search=d.getElementById('aij-return-search');
    if(!search) {
      search=d.createElement('a');search.id='aij-return-search';
      search.href=new URL('index.html?buscar=1#inicio',location.href).href;
      search.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>Buscador</span>';body.append(search);
    }
    if(search.parentElement!==body)body.append(search);
    const top=d.createElement('button');top.id='aij-go-top';top.type='button';
    top.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span class="aij-nav-label">Arriba</span>';top.setAttribute('aria-label','Volver al principio de esta página');top.title='Volver arriba';
    top.dataset.visible='false';body.append(top);
    const style=d.createElement('style');
    style.textContent=[
      'html body > #aij-return-search, html body > #aij-go-top {position:fixed!important;right:max(12px,env(safe-area-inset-right,0px))!important;left:auto!important;top:auto!important;z-index:9991!important;align-items:center!important;justify-content:center!important;gap:7px!important;box-sizing:border-box!important;min-height:44px!important;width:auto!important;max-width:calc(100vw - 24px)!important;padding:8px 12px!important;margin:0!important;border:1px solid #a5c9b9!important;border-radius:24px!important;background:#17312e!important;color:#fff!important;-webkit-text-fill-color:#fff!important;text-decoration:none!important;font:700 14px/1.2 system-ui,-apple-system,sans-serif!important;box-shadow:0 3px 12px #0006!important;transform:none!important;visibility:visible!important;opacity:1!important;cursor:pointer!important}',
      'html body > #aij-return-search {bottom:max(12px,env(safe-area-inset-bottom,0px))!important;display:inline-flex!important}',
      'html body > #aij-go-top {bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 52px)!important;display:none!important}',
      'html body > #aij-go-top[data-visible="true"] {display:inline-flex!important}',
      '#aij-return-search svg{width:18px;height:18px;stroke:currentColor;fill:none;flex:none}',
      'html body > #aij-return-search:focus-visible,html body > #aij-go-top:focus-visible{outline:3px solid #ffd480!important;outline-offset:3px!important}',
      'html body .aij-nav-duplicado{display:none!important}',
      'html body .aij-cortina-retorno{border:1px solid #a5c9b9!important;border-radius:12px!important;background:#17312e!important;color:#fff!important;font:700 15px/1.3 system-ui,sans-serif!important}',
      'html{scroll-padding-bottom:110px}',
      'html body .aij-regreso-espacio{min-height:76px}',
      '@media print{html body > #aij-return-search,html body > #aij-go-top{display:none!important}}'
    ].join('\n');
    d.head.append(style);
    // En móvil, dos controles pequeños en una sola fila dejan libre la lectura.
    search.setAttribute('aria-label','Volver al buscador de toda la guía');
    search.title='Volver al buscador';
    const searchLabel=search.querySelector('span')||search.appendChild(d.createElement('span'));
    searchLabel.textContent='Buscador';searchLabel.classList.add('aij-nav-label');
    const compact=d.createElement('style');
    compact.textContent=[
      'html body > #aij-return-search[data-aij-oculto="true"]{display:none!important}',
      'html body > :is(#aij-return-search,#aij-go-top) svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
      'html body > :is(#aij-return-search,#aij-go-top) .aij-nav-label{position:static!important;width:auto!important;height:auto!important;overflow:visible!important;clip-path:none!important;white-space:nowrap!important;color:#fff!important;-webkit-text-fill-color:#fff!important}',
      'html{scroll-padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))!important}',
      'html body > .aij-nav-reserva-espacio{display:block!important;height:calc(112px + env(safe-area-inset-bottom,0px))!important;clear:both;pointer-events:none}',
      '@media(max-width:600px){html body > #aij-return-search,html body > #aij-go-top{width:auto!important;height:44px!important;min-height:44px!important;padding:8px 10px!important;border-radius:24px!important;bottom:calc(max(10px,env(safe-area-inset-bottom,0px)))!important;box-shadow:0 2px 7px #0005!important;font-size:14px!important}html body > #aij-go-top{right:calc(max(10px,env(safe-area-inset-right,0px)) + 118px)!important}html body > #aij-return-search{right:max(10px,env(safe-area-inset-right,0px))!important}html{scroll-padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))!important}html body > .aij-nav-reserva-espacio{height:calc(64px + env(safe-area-inset-bottom,0px))!important}}',
      '@media print{html body > #aij-return-search,html body > #aij-go-top,html body > .aij-nav-reserva-espacio{display:none!important}}'
    ].join('');
    d.head.append(compact);
    const breathingRoom=d.createElement('div');breathingRoom.className='aij-nav-reserva-espacio';breathingRoom.setAttribute('aria-hidden','true');body.append(breathingRoom);
    const visible=el=>!!el && !!el.getClientRects().length && getComputedStyle(el).visibility!=='hidden' && getComputedStyle(el).display!=='none';
    const firstVisible=sel=>Array.from(d.querySelectorAll(sel)).find(visible);
    function target() {
      const curtain=firstVisible('.aij-cortina-contenido');
      if(curtain)return curtain.querySelector(':scope > summary')||curtain;
      const result=firstVisible('#resultado:not(.oculto)');
      if(result)return result.querySelector('#resultadoContent > h2')||result;
      const focused=firstVisible('#clima-en-japon[open],#aij-indice-portada[open]');
      if(focused)return focused.querySelector(':scope > summary')||focused;
      const panels=firstVisible('main[id^="pantalla"]');
      if(panels)return panels;
      return null; // Página normal: inicio del documento.
    }
    function update() {
      const el=target();
      const distance=el ? -el.getBoundingClientRect().top : window.scrollY;
      top.dataset.visible=String(distance>180);
      const home=d.getElementById('aij-search-home');
      const rect=visible(home)?home.getBoundingClientRect():null;
      search.dataset.aijOculto=String(!!rect && rect.bottom>0 && rect.top<window.innerHeight);
    }
    top.addEventListener('click',()=>{
      const el=target(), smooth=!matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior=smooth?'smooth':'instant';
      if(el)el.scrollIntoView({block:'start',behavior});else window.scrollTo({top:0,behavior});
    });
    function label(el) {
      return (el.textContent||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    }
    function dedupe() {
      for(const el of d.querySelectorAll('a,button')) {
        if(el===search||el===top||el.matches('.aij-cortina-retorno,#volverBtn,#volver-a-temas,#aij-clima-volver,#aij-indice-portada-volver,#aij-tarjetas-volver'))continue;
        const name=label(el);
        const generic=/^(volver al buscador|ir al buscador principal|volver arriba|volver al inicio|volver a la portada)$/.test(name);
        const themeDuplicate=name==='volver al tema' && !!el.closest('#resultadoContent');
        if(!generic && !themeDuplicate)continue;
        // No ocultar controles que restauran un panel propio o navegación jerárquica.
        if(el.closest('.aij-cortina-retorno') || el.hasAttribute('aria-controls') || el.matches('#volverBuscadorApoyo,#volverBuscadorFinal'))continue;
        if(el.tagName==='BUTTON' && !el.closest('#resultadoContent,.btn-row-final,footer,.aij-vida-nav') && !/aijVolverDesdeFicha/.test(el.getAttribute('onclick')||''))continue;
        el.classList.add('aij-nav-duplicado');
      }
    }
    let queued=false;
    function schedule() {
      if(queued)return;queued=true;
      requestAnimationFrame(()=>{queued=false;dedupe();update();});
    }
    dedupe();update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('hashchange',schedule);
    window.addEventListener('popstate',schedule);
    d.addEventListener('toggle',schedule,true);
    new MutationObserver(schedule).observe(body,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();