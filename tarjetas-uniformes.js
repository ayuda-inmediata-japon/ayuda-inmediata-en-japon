/* Índices compactos: no modifica textos, destinos ni contenido de lectura. */
(() => {
  'use strict';
  const menuSelector = (location.pathname.endsWith('/vida-tramites.html') ? 'section > details,' : '') + 'details.jpn-indice-panel,details.turismo-tarjeta,details.planifica-tarjeta,details.category,details.provider,details.video-entry,details.aij-noticias-tema,details.aij-llegada-tarjeta,details.aij-cortina-ficha,nav > details';
  const linkGroups = '#aij-accesos-portada,.jpn-accesos-principales,.turismo-atajos-portada,.cards-wrap,.index';
  const iconFor = text => {
    const t=text.toLocaleLowerCase('es');
    const rules=[[/emergenc|ambulancia|bombero|policía|policia/,'🚨'],[/japonés|japones|idioma|frases|curso|jlpt/,'📚'],[/video|vídeo|cine/,'🎬'],[/llegada|aeropuerto/,'✈️'],[/transporte|tren|taxi/,'🚆'],[/turismo|destino|ciudad|prefectura|viaje/,'🗾'],[/hotel|alojamiento|vivienda/,'🏠'],[/dinero|pago|precio|reserva/,'🎟️'],[/salud|hospital|médic/,'🏥'],[/trabajo|empleo/,'💼'],[/trámite|tramite|documento/,'📋'],[/noticia|aviso/,'📰'],[/clima|tiempo/,'🌤️'],[/juego|práctica|practica/,'🎮'],[/cultura|música|musica/,'🎶'],[/guía|guia|recurso/,'📖']];
    return rules.find(([r])=>r.test(t))?.[1] || '▦';
  };
  const emojiStart=/^\s*(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/u;
  function decorateSummary(summary) {
    if(summary.querySelector('.aij-menu-icon'))return;
    const first=summary.firstChild;
    if(first?.nodeType===3 && emojiStart.test(first.textContent))return;
    if(first?.nodeType===1 && first.matches('span[aria-hidden],img,svg'))return;
    const icon=document.createElement('span');
    icon.className='aij-menu-icon';icon.setAttribute('aria-hidden','true');
    icon.textContent=iconFor(summary.textContent);
    summary.prepend(icon);
  }
  function menus() {
    const candidates=Array.from(document.querySelectorAll(menuSelector)).filter(d=>{
      if(d.closest('[data-aij-no-compactar]') || d.id==='clima-en-japon')return false;
      return !!d.querySelector(':scope > summary');
    });
    const set=new Set(candidates);
    for(const d of candidates) {
      // Turismo ya tiene su propia cuadrícula: no envolver sus tarjetas en otra.
      if(d.parentElement?.matches(".turismo-accesos"))continue;
      if(d.parentElement?.classList.contains('aij-menu-grid'))continue;
      const run=[d];let n=d.nextElementSibling;
      while(n && set.has(n)){run.push(n);n=n.nextElementSibling;}
      if(run.length<2)continue;
      const parent=d.parentElement;
      if(!parent || parent.matches('summary,form') || parent.closest('[data-aij-no-compactar]'))continue;
      let grid;
      if(Array.from(parent.children).every(x=>set.has(x)||x.matches('script,style,template'))) {
        grid=parent;grid.classList.add('aij-menu-grid');
      } else {
        grid=document.createElement('div');grid.className='aij-menu-grid';
        parent.insertBefore(grid,d);run.forEach(x=>grid.append(x));
      }
      run.forEach(x=>{x.classList.add('aij-menu-tile');decorateSummary(x.querySelector(':scope > summary'));});
    }
  }
  function links() {
    for(const group of document.querySelectorAll(linkGroups)){
      const children=Array.from(group.children).filter(x=>x.matches('a.aij-tarjeta-principal,a.card-link,a.jpn-acceso-tarjeta,a.jpn-fichas-estudio,.turismo-atajos-portada > a,.index > a.tile'));
      if(children.length<2)continue;
      group.classList.add('aij-compact-links');
      for(const a of children){
        a.classList.add('aij-compact-link');
        if(a.classList.contains('tile')&&!a.querySelector('.aij-menu-icon')){
          const icon=document.createElement('span');icon.className='aij-menu-icon';icon.setAttribute('aria-hidden','true');icon.textContent=iconFor(a.textContent);a.prepend(icon);
        }
        const sub=a.querySelector('small,.card-desc');
        if(sub&&!a.title)a.title=sub.textContent.trim();
      }
    }
  }
  function init(){
    const bg=getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g);
    if(bg && bg.length>=3 && (Number(bg[3]??1)>.5) && (Number(bg[0])+Number(bg[1])+Number(bg[2]))/3>170)
      document.documentElement.dataset.aijLightTiles='';
    menus();links();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
  let scheduled=false;
  new MutationObserver(records=>{
    if(!records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1 && (n.matches(menuSelector)||n.querySelector(menuSelector)))))return;
    if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;menus();links();});}
  }).observe(document.documentElement,{childList:true,subtree:true});
})();
