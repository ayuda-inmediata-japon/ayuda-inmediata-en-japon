/* Compartir y apoyar: un solo control por sección abierta. */
(() => {
  'use strict';
  const style=document.createElement('style');
  style.textContent=`
    .aij-compartir-guia{margin:18px 0 10px!important;border:1px solid #83ae9e!important;border-radius:12px!important;background:#152c26!important;color:#f0faf4!important;overflow:hidden;text-align:left!important}
    .aij-compartir-guia>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:46px;padding:10px 13px;font:700 1rem/1.3 system-ui,sans-serif;color:#f0faf4!important;background:#152c26!important}
    .aij-compartir-guia>summary::after{content:"⌄";color:#b4e3cd}
    .aij-compartir-guia[open]>summary::after{content:"⌃"}
    .aij-compartir-guia .aij-compartir-acciones{display:flex;gap:8px;flex-wrap:wrap;padding:10px 13px}
    .aij-compartir-guia :is(button,a){display:inline-flex;align-items:center;min-height:42px;padding:8px 12px;border:1px solid #83ae9e;border-radius:9px;background:#203d34;color:#fff!important;font:700 .95rem/1.3 system-ui,sans-serif;text-decoration:none;cursor:pointer}
    .aij-compartir-guia :is(button,a,summary):focus-visible{outline:3px solid #ffd480;outline-offset:2px}
    .aij-compartir-guia .aij-compartir-estado{display:block;padding:0 13px 9px;font:500 .9rem/1.4 system-ui,sans-serif;color:#d6ebdf}
    .aij-compartir-guia .aij-compartir-estado:empty{display:none}
  `;
  document.head.append(style);
  function mount(host){
    if(!host || host.querySelector(':scope > .aij-compartir-guia'))return;
    const box=document.createElement('details');box.className='aij-compartir-guia';
    const summary=document.createElement('summary');summary.textContent='Compartir y apoyar la guía';box.append(summary);
    const actions=document.createElement('div');actions.className='aij-compartir-acciones';
    const share=document.createElement('button');share.type='button';share.textContent='↗ Compartir';
    const support=document.createElement('a');support.href=new URL('apoyo.html',document.baseURI).href;support.textContent='❤️ Apoyar';
    const status=document.createElement('span');status.className='aij-compartir-estado';status.setAttribute('role','status');
    share.addEventListener('click',async()=>{
      const url=location.href;
      try{
        if(navigator.share){await navigator.share({title:document.title,url});return;}
        if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);status.textContent='Enlace copiado.';return;}
      }catch(error){if(error.name==='AbortError')return;}
      window.prompt('Copia este enlace para compartir la guía:',url);
    });
    const save=document.createElement('button');save.type='button';save.textContent='⭐ Guardar';save.setAttribute('aria-expanded','false');
    save.addEventListener('click',()=>{
      const open=save.getAttribute('aria-expanded')==='true';
      save.setAttribute('aria-expanded',String(!open));
      status.textContent=open?'':'Para guardar: en iPhone o iPad usa Compartir → Añadir a favoritos o a pantalla de inicio. En Android usa el menú del navegador. En computadora, Ctrl + D o la estrella del navegador.';
    });
    actions.append(share,save,support);box.append(actions,status);
    const footer=Array.from(host.children).find(el=>el.tagName==='FOOTER');
    host.insertBefore(box,footer||null);
  }
  function init(){
    const home=document.getElementById('inicio');
    if(home){
      ['#pantallaMovilidad .panel','#pantallaVidaDiaria .panel','#aij-clima-portada','#resultado','#pantallaAprende .panel','#pantallaTurismoGuia .panel']
        .forEach(sel=>mount(document.querySelector(sel)));
    }else{
      const main=document.querySelector('main');
      if(main&&!document.getElementById('jpn-compartir'))mount(main);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
