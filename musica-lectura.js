(() => {
  'use strict';
  // Paseo tranquilo: instrumental original de Ayuda Inmediata en Japón.
  const anchor = document.querySelector('#inicio #clima-en-japon') || document.querySelector('.aij-course-note') || document.querySelector('h1');
  if (!anchor) return;
  const track = new URL('audio/paseo-tranquilo.mp3', document.currentScript.src).href;
  const control = document.createElement('div');
  control.className = 'aij-music-control';
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Música de lectura: Paseo tranquilo');
  button.setAttribute('aria-pressed', 'false');
  const hint = document.createElement('span');
  hint.className = 'aij-music-status';
  hint.setAttribute('role', 'status');
  hint.hidden = true;
  function label(text, playing, message = '') {
    button.textContent = text;
    button.setAttribute('aria-pressed', String(playing));
    hint.textContent = message;
    hint.hidden = !message;
  }
  label('♫ Música', false);
  control.append(button, hint);
  const secondary = document.querySelector('#inicio .aij-portada-secundaria');
  if (secondary) secondary.append(control);
  else anchor.after(control);
  const css = document.createElement('style');
  css.textContent = '.aij-music-control{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .55rem;margin:.25rem 0 .55rem}.aij-music-control button{font:inherit;font-size:.88rem;font-weight:650;min-height:36px;padding:.28em .8em;background:#f7f4ed;color:#143d33;border:1px solid #548877;border-radius:999px;cursor:pointer}.aij-music-control button:focus-visible{outline:3px solid #429e84;outline-offset:2px}.aij-music-status{font-size:.8rem}#inicio .aij-music-control{justify-content:center;margin:0 auto;max-width:98%}#inicio .aij-music-status{color:#18332e}';
  document.head.append(css);

  let player;
  let pending = false;
  let playbackRequest = 0;
  const videoFrames = 'iframe[src*="youtube.com"],iframe[src*="youtube-nocookie.com"],iframe[src*="vimeo.com"],iframe[src*="tiktok.com/embed"],iframe[src*="facebook.com/plugins/video"]';
  const videosInView = new Set();
  function stop(message = '') {
    playbackRequest++;
    pending = false;
    if (player) player.pause();
    label('♫ Activar música', false, message);
  }
  function mediaWouldOverlap() {
    return videosInView.size > 0 ||
      Array.from(document.querySelectorAll('video,audio')).some(media => !media.paused && !media.ended);
  }
  button.addEventListener('click', async () => {
    if (pending || (player && !player.paused)) { stop(); return; }
    if (mediaWouldOverlap()) {
      stop('No disponible mientras hay un reproductor en pantalla.');
      return;
    }
    if (!player) {
      player = new Audio(track);
      player.loop = true;
      player.preload = 'none';
      player.volume = 0.63;
      player.addEventListener('pause', () => {
        if (!player.paused || pending) return;
        if (button.getAttribute('aria-pressed') === 'true') label('♫ Música', false);
      });
    }
    const req = ++playbackRequest;
    pending = true;
    try {
      await player.play();
      if (req !== playbackRequest) return;
      pending = false;
      if (document.hidden || mediaWouldOverlap()) { stop(); return; }
      label('♫ Pausar música', true);
    } catch {
      if (req === playbackRequest) stop('No se pudo reproducir la música.');
    }
  });
  function stopForVideo() {
    if (pending || (player && !player.paused)) stop('Música pausada para no tapar el video.');
  }
  document.addEventListener('play', e => {
    if (e.target !== player && e.target.matches?.('video,audio')) stopForVideo();
  }, true);
  document.addEventListener('click', e => {
    if (e.target.closest?.('a[href*="youtube.com/watch"],a[href*="youtube.com/shorts"],a[href*="youtu.be/"],a[href*="videoteca.html"]')) stopForVideo();
  }, true);
  window.addEventListener('blur', () => {
    if (document.activeElement?.matches?.(videoFrames)) stopForVideo();
  });
  document.addEventListener('aij:index-view', () => {
    if (pending || (player && !player.paused)) stop();
  });
  window.addEventListener('pagehide', () => stop());
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= .12) videosInView.add(entry.target);
        else videosInView.delete(entry.target);
      }
      if (videosInView.size) stopForVideo();
      else if (hint.textContent === 'No disponible mientras hay un reproductor en pantalla.' ||
               hint.textContent === 'Música pausada para no tapar el video.') {
        hint.hidden = true;
        hint.textContent = '';
      }
    }, { threshold: [.12] });
    const registered = new WeakSet();
    function observeFrames() {
      for (const frame of videosInView) {
        if (!frame.isConnected) videosInView.delete(frame);
      }
      for (const frame of document.querySelectorAll(videoFrames)) {
        if (!registered.has(frame)) { registered.add(frame); io.observe(frame); }
      }
    }
    observeFrames();
    new MutationObserver(records => {
      if (records.some(r => r.type === 'attributes' ||
          [...r.addedNodes, ...r.removedNodes].some(n => n.nodeType === 1))) observeFrames();
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
  }
})();
