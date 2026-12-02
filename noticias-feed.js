/* Noticias automáticas: enlaces a fuentes, sin traducciones inventadas. */
(async function () {
  // Dates use the end of the last day in Japan, regardless of visitor timezone.
  for (const notice of document.querySelectorAll('[data-aviso-hasta]')) {
    const end = Date.parse(notice.dataset.avisoHasta);
    notice.hidden = !Number.isFinite(end) || Date.now() >= end;
  }
  const root = document.getElementById('noticias-automaticas');
  const status = document.getElementById('estado-noticias-automaticas');
  if (!root) return;
  try {
    const response = await fetch('data/noticias.json', {cache:'no-store'});
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];
    const updated = new Date(data.updated_at);
    const stamp = document.getElementById('fecha-noticias-automaticas');
    if (stamp) stamp.textContent = !isNaN(updated.getTime()) ? 'Última consulta registrada: ' + updated.toLocaleString('es-ES',{timeZone:'Asia/Tokyo',dateStyle:'medium',timeStyle:'short'}) + ' (JST)' : 'Fecha de actualización no disponible';
    root.replaceChildren();
    // Only the generator classifies headlines. Do not guess from the name of a publisher.
    const relevant = items.filter(item => item && item.category_es);
    function render(container, list) {
      if (!container) return;
      container.replaceChildren();
      for (const item of list) {
      if (!item || typeof item.title !== 'string' || typeof item.url !== 'string') continue;
      let url;
      try { url = new URL(item.url); } catch { continue; }
      if (url.protocol !== 'https:') continue;
      const article = document.createElement('article');
      article.className = 'noticia-automatica';
      const a = document.createElement('a');
      a.href = url.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = item.title;
      const info = document.createElement('p');
      info.className = 'fecha';
      const date = item.published_at ? new Date(item.published_at) : null;
      const dateText = date && !isNaN(date.getTime()) ? date.toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tokyo'}) : 'Fecha no disponible';
      info.textContent = (item.source || 'Fuente externa') + ' · ' + dateText + ' · Titular original en japonés';
      const category = document.createElement('p');
      category.className = 'etiqueta';
      category.textContent = item.category_es;
      article.append(category, a, info);
      container.append(article);
      }
      if (!container.children.length) container.textContent = 'No hay titulares disponibles en esta sección.';
    }
    render(root, relevant.slice(0, 12));
    render(document.getElementById('archivo-noticias-automaticas'), Array.isArray(data.archive) ? data.archive : []);
    status.textContent = 'Titulares automáticos en japonés; no son avisos de vigencia verificada.';
  } catch (error) {
    const stamp = document.getElementById('fecha-noticias-automaticas');
    if (stamp) stamp.textContent = 'Fecha de actualización no disponible';
    status.textContent = 'No fue posible cargar los titulares automáticos. Las noticias explicadas siguen disponibles abajo.';
  }
})();