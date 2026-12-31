document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  
  const resultado = document.getElementById("resultado");
  const resultadoContent = document.getElementById("resultadoContent");
  const volverBtn = document.getElementById("volverBtn");
  const arrowDown = document.getElementById("arrowDown");

  // ======= NAVEGACIÓN ENTRE PORTADA Y BUSCADOR =======
  const inicio = document.getElementById("inicio");
  const buscador = document.getElementById("buscador");
  const botonesInicio = document.querySelectorAll('a[href="#inicio"]');

  const mostrarBuscador = () => {
    if (inicio) inicio.style.display = "none";
    if (buscador) buscador.style.display = "block";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const mostrarInicio = (evento) => {
    if (evento) evento.preventDefault();
    if (buscador) buscador.style.display = "none";
    if (inicio) inicio.style.display = "flex";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (inicio) inicio.style.display = "flex";
  if (buscador) buscador.style.display = "none";

  if (arrowDown) {
    arrowDown.addEventListener("click", mostrarBuscador);
  }

  botonesInicio.forEach((boton) => {
    boton.addEventListener("click", mostrarInicio);
  });

  // ======= Normalizar: minúsculas + sin acentos =======
  const normalizar = (txt) => {
    return (txt || "")
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  // ======= RESPUESTAS (clave -> HTML) =======
  // Puedes ampliar con calma luego.
  const respuestas = {
   

llegada: `

<h2 id="llegada-japon">✈️ Llegada a Japón</h2>
<figure id="lamina-llegada" style="margin:12px 0 18px;max-width:720px">
  <img decoding="async" src="Img/llegada.webp" alt="Guía visual del proceso completo de llegada al aeropuerto de Japón" style="display:block;width:100%;height:auto;border-radius:12px;">
</figure>

<p><strong>Al llegar a Japón:</strong></p>

<p>Después de bajar del avión, sigue con calma los letreros de <strong>Arrivals / 到着 (Touchaku)</strong>.</p>

<p>Dirígete directamente a la zona de <strong>migración</strong>, donde realizarás el control de pasaporte y entrada al país.</p>

<p>Si te sientes mareado, débil o tienes algún problema de salud, avisa de inmediato al personal del aeropuerto.</p>
<p style="background:#111;border:1px solid #333;border-radius:16px;padding:14px 16px;color:#dcdcdc;font-weight:bold;line-height:1.6;">
📌 Recomendación: sigue los temas en orden, de arriba hacia abajo, para completar todo el proceso de llegada a Japón paso a paso.
</p>
<div style="display:grid;gap:12px;margin:18px auto;max-width:100%;"></div>

<section class="aij-ampliacion"><h3>🛬 Del avión a la salida del aeropuerto</h3><p>La ruta general se parece para visitantes y residentes, pero los documentos y controles dependen de tu situación.</p>






</section>
<div class="subtemas-box aij-pasos-llegada">
<h3 class="aij-pasos-titulo">Pasos principales</h3>
<details class="subtema-card">
<summary><span class="aij-paso-num">1</span><span class="aij-paso-titulo">🛬 Arribo al aeropuerto</span></summary>

<div class="subtema-content">

<Img src="Img/llegada1.webp"
style="width:100%; border-radius:18px;"
alt="Llegada a Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Al bajar del avión sigue los letreros de <strong>Arrivals / 到着</strong>.</li>
<li>No te apresures; normalmente el camino está bien indicado.</li>
<li>Ten a mano tu pasaporte y la dirección de tu alojamiento.</li>
</ol>

</div>
</details>
<details class="subtema-card">
<summary><span class="aij-paso-num">2</span><span class="aij-paso-titulo">🛂 Migración / control de pasaporte</span></summary>

<div class="subtema-content"><img loading="lazy" decoding="async" src="Img/llegada2.webp" alt="Migración y control de pasaporte en Japón" style="display:block;width:100%;max-width:600px;height:auto;border-radius:12px;margin:8px 0;">



<p><strong>Qué hacer:</strong></p>

<ol>
<li>Dirígete a la fila de migración.</li>
<li>Presenta tu pasaporte y responde con calma si te preguntan algo.</li>
<li>En muchos casos tomarán foto y huellas.</li>
<li>Ten lista la dirección del hotel o alojamiento.</li>
</ol>

<div class="aij-llegada-detalle"><p>Sigue los letreros de Arrivals / 到着 y prepara tu pasaporte. Si entras como visitante, comprueba antes de viajar si necesitas visado según tu nacionalidad y motivo. Si vuelves a Japón como residente, revisa las condiciones de reingreso y lleva tu tarjeta de residencia cuando corresponda.</p><p>Visit Japan Web permite preparar datos de inmigración y aduanas; sigue las instrucciones oficiales y ten disponibles tus documentos.</p><p class="aij-guia-fuentes"><a href="https://services.digital.go.jp/en/visit-japan-web" target="_blank" rel="noopener noreferrer">Visit Japan Web: guía oficial ↗</a> · <a href="https://www.mofa.go.jp/j_info/visit/visa/index.html" target="_blank" rel="noopener noreferrer">Visados · MOFA ↗</a> · <a href="https://www.moj.go.jp/isa/publications/faq/newimmiact_4_port-city.html" target="_blank" rel="noopener noreferrer">Procedimientos de entrada ↗</a></p></div>
<div class="aij-llegada-detalle"><h4>Si vienes a vivir a Japón</h4><p>Los trámites de residencia no terminan necesariamente en el aeropuerto. Si te conviertes en residente de medio o largo plazo, la Agencia de Inmigración indica registrar tu domicilio en el municipio dentro de los 14 días desde que estableces tu residencia. Si aún no recibiste la tarjeta, consulta qué documento llevar.</p><p class="aij-guia-fuentes"><a href="#ayuda-tramites">Trámites y documentos</a> · <a href="https://www.moj.go.jp/isa/support/guidance/index.html?hl=en" target="_blank" rel="noopener noreferrer">Orientación oficial para nuevos residentes ↗</a></p></div>
</div>
</details>
<details class="subtema-card">
<summary><span class="aij-paso-num">3</span><span class="aij-paso-titulo">🧳 Recoger equipaje en la cinta correcta</span></summary>

<div class="subtema-content">

<Img src="Img/llegada4.webp"
style="width:100%; border-radius:18px;"
alt="Equipaje Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Revisa las pantallas y busca tu número de vuelo.</li>
<li>Ve a la cinta correspondiente.</li>
<li>Espera unos minutos si tu maleta no sale de inmediato.</li>
<li>Confirma que estás en la cinta correcta.</li>
</ol>

</div>
</details>
<details class="subtema-card">
<summary><span class="aij-paso-num">4</span><span class="aij-paso-titulo">🧾 Aduana</span></summary>

<div class="subtema-content">

<Img src="Img/llegada5.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Aduana Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Después de recoger tus maletas dirígete a aduana.</li>
<li>Sigue la fila que corresponda.</li>
<li>Entrega o muestra lo que te soliciten con calma.</li>
</ol>

<div class="aij-llegada-detalle"><p>Consulta la pantalla para localizar la cinta de tu vuelo. Si falta una maleta, acude al mostrador de equipajes de la aerolínea antes de salir. Después sigue la señal de Aduana / 税関 y declara lo que corresponda; la inspección puede ser necesaria aunque hayas usado el código digital.</p><p class="aij-guia-fuentes"><a href="https://www.customs.go.jp/english/summary/passenger.htm" target="_blank" rel="noopener noreferrer">Guía oficial de aduanas ↗</a> · <a href="#ayuda-enviar-maletas">Enviar equipaje al hotel</a></p></div>
</div>
</details>
<details class="subtema-card">
<summary><span class="aij-paso-num">5</span><span class="aij-paso-titulo">🚪 Salida del aeropuerto</span></summary>
<div class="subtema-content">

<Img src="Img/llegada7.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Salida aeropuerto">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Al salir encontrarás trenes, buses, taxis y servicios.</li>
<li>Antes de moverte resuelve internet y algo de efectivo.</li>
<li>Ten lista la dirección de tu hotel en japonés.</li>
</ol>

</div>
</details>
<h3 class="aij-pasos-titulo aij-pasos-opcionales">Guías y servicios opcionales</h3>
<p class="aij-pasos-nota">Desde aquí, consulta solo lo que necesites. El orden es orientativo.</p>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">6</span><span class="aij-paso-titulo">📌 Guía esencial para tu llegada a Japón</span></summary>
<div class="subtema-content">
<Img src="Img/llegada12.webp" alt="Llegada a Japón">
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">7</span><span class="aij-paso-titulo">📌 Guía visual rápida del proceso de llegada</span></summary>
<div class="subtema-content">
<p><a href="#lamina-llegada">Ver la lámina general al inicio</a></p>
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">8</span><span class="aij-paso-titulo">🛒 Cómo usar carritos para equipaje</span></summary>

<div class="subtema-content">

<Img src="Img/llegada3.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Carritos equipaje">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Busca los carritos cerca de la zona de equipaje.</li>
<li>Úsalos para mover tus maletas dentro del aeropuerto.</li>
<li>No bloquees el paso ni abandones el carrito.</li>
</ol>

</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">9</span><span class="aij-paso-titulo">📋 Revisión y documentos de Aduana</span></summary>

<div class="subtema-content">

<Img src="Img/llegada6.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Documentos Aduana">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Ten listo tu pasaporte y declaración de aduanas.</li>
<li>Mantén la calma si te seleccionan para revisión.</li>
<li>Sigue las instrucciones del personal.</li>
<li>Utiliza un traductor si no entiendes japonés.</li>
</ol>

</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">10</span><span class="aij-paso-titulo">💱 Cambiar dinero o retirar efectivo</span></summary>

<div class="subtema-content">

<Img src="Img/llegada9.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Cambio dinero">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Puedes cambiar dinero en el aeropuerto o retirar en ATM.</li>
<li>Conviene tener algo de efectivo desde el inicio.</li>
<li>Úsalo para transporte, comida y pequeños gastos.</li>
</ol>

<div class="aij-llegada-detalle"><p>Puedes cambiar divisas o buscar un cajero que acepte tu tarjeta. Compara el importe final y las comisiones; lleva algo de efectivo para lugares que no acepten tarjeta. Si transportas valores sujetos a declaración, consulta las reglas de Aduanas.</p><p class="aij-guia-fuentes"><a href="#ayuda-dinero">Dinero, cajeros y pagos</a> · <a href="https://www.japan.travel/es/plan/currency/" target="_blank" rel="noopener noreferrer">Cambio de divisas · JNTO ↗</a></p></div>
<div class="aij-llegada-refuerzo"><p>Compara el importe final y las comisiones. Si usas un cajero, verifica que acepte tu tarjeta y guarda el comprobante.</p><p><a href="#ayuda-dinero">Ver dinero, cajeros y pagos</a></p></div>
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">11</span><span class="aij-paso-titulo">📶 Comprar chip / SIM / eSIM</span></summary>

<div class="subtema-content">

<Img src="Img/llegada8.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="SIM Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Puedes comprar SIM o activar eSIM en el aeropuerto.</li>
<li>También puedes alquilar Wi-Fi portátil.</li>
<li>Internet será importante para mapas y traductor.</li>
</ol>

<div class="aij-llegada-detalle"><p>Comprueba si tu teléfono admite eSIM y si está desbloqueado para otra compañía. Compara cobertura, datos y duración antes de pagar. Puedes buscar mostradores o máquinas en el aeropuerto; su horario varía. Descarga la información de tu destino antes de salir.</p><p class="aij-guia-fuentes"><a href="#ayuda-sim-internet">Guía de SIM y eSIM</a></p></div>
<div class="aij-llegada-refuerzo"><p>Compara cobertura, datos y duración antes de pagar. Guarda la dirección de tu destino y los mapas necesarios antes de salir del aeropuerto.</p></div>
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">12</span><span class="aij-paso-titulo">📦 Enviar equipaje (Kuroneko / Takkyubin)</span></summary>

<div class="subtema-content"><details id="art-maletas" class="aij-video-art"><summary>Enviar maletas (takkyūbin)</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Enviar maletas (takkyūbin)</h3>
<p>Puedes enviar maletas entre ciudades con Yamato Transport (Kuroneko TA-Q-BIN), por ejemplo de Tokio a Osaka. Si el hotel no recibe equipaje en recepción, elige una de estas alternativas antes de despachar.</p>
<h4>Si el hotel permite que la recibas personalmente</h4>
<p>Pregunta al hotel si puedes reunirte con el repartidor en el vestíbulo y qué datos debes poner en la guía de envío. Si el hotel y Yamato confirman que es viable, solicita al despachar una fecha y una franja en la que ya estés en el alojamiento. La franja es una ventana de entrega y la cita exacta con el repartidor no está garantizada.</p>
<h4>Si el hotel no acepta entregas o no podrás esperar</h4>
<p>Pide al despachar que la maleta vaya a una oficina de Yamato en la ciudad de destino para recogerla allí (<span lang="ja">営業所受け取り</span>). Confirma con Yamato el nombre y código de la oficina, su horario y cuánto tiempo guardarán el equipaje. Pon tu nombre tal como aparece en tu pasaporte y lleva una identificación, como el pasaporte, y el número de seguimiento. Comprueba que la maleta llegó antes de ir.</p>
<p>¿Tu destino es el aeropuerto? <a href="reservas.html#equipaje-yamato-haneda-t3">Consulta dónde recoger o enviar equipaje con Yamato en Haneda T3</a>.</p>
<h4>Dónde enviarla y qué revisar</h4>
<p>Despacha en una oficina de Yamato, en un hotel que ofrezca el servicio o en un konbini participante si acepta el tamaño de tu maleta. Para coordinar el retiro en otra ciudad, es más directo hacerlo en una oficina de Yamato. Enviar desde un konbini y recoger en uno son servicios con condiciones diferentes. Confirma la elegibilidad antes de contar con una tienda como destino.</p>
<p>El precio depende de la ruta y del tamaño o peso. Comprueba el plazo según el origen, el destino y la hora de despacho. Si la necesitas al día siguiente, confírmalo antes de pagar. Conserva el recibo y lleva contigo los documentos, medicamentos y lo esencial de la primera noche.</p>
<p><strong>Frase para mostrar en Yamato:</strong> <span lang="ja">この荷物を大阪のヤマト運輸の営業所で受け取りたいです。</span> («Quiero recoger esta maleta en una oficina de Yamato en Osaka»).</p>
<p><a href="https://www.kuronekoyamato.co.jp/ytc/en/send/preparations/ta-q-bin.html" target="_blank" rel="noopener noreferrer">Yamato: cómo enviar y elegir franja</a> · <a href="https://faq.kuronekoyamato.co.jp/app/answers/detail/a_id/3105/p/32" target="_blank" rel="noopener noreferrer">Yamato: solicitar retiro en oficina</a> · <a href="https://faq-en.kuronekoyamato.co.jp/app/answers/detail/a_id/5591" target="_blank" rel="noopener noreferrer">Qué llevar para recoger</a> · <a href="https://faq-en.kuronekoyamato.co.jp/app/answers/detail/a_id/2824/c/553" target="_blank" rel="noopener noreferrer">Consultar tarifas y plazos</a></p>
<p><a style="color:#ffffff" href="https://www.youtube.com/watch?v=Qjcmb_Qqkeg" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-maletas">← Videoteca</a></p></div></details>

<Img src="Img/llegada10.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Enviar equipaje">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Confirma si tu alojamiento recibe maletas o permite que las recibas personalmente.</li>
<li>Si no, pide entregarlas en una oficina de Yamato en la ciudad de destino. Consulta las alternativas en la ficha de arriba.</li>
</ol>

<div class="aij-llegada-refuerzo"><p>Confirma que el alojamiento acepta entregas y la fecha antes de despachar. Si no las acepta, consulta la recogida en una oficina de Yamato.</p></div>
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">13</span><span class="aij-paso-titulo">🚆 Trenes y metro desde el aeropuerto</span></summary>
<div class="subtema-content">
<img loading="lazy" decoding="async" src="Img/tren.webp" alt="Trenes y metro en Japón" style="width:100%;max-width:600px;height:auto;border-radius:12px;">
<p>Comprueba la estación de destino, la línea, el sentido y el andén. Algunos servicios requieren un billete o suplemento aparte de la tarjeta IC.</p>
<p>Si dudas, enseña al personal el nombre de tu destino antes de subir. Revisa también los horarios del operador, sobre todo si llegas tarde.</p>
<p><a href="#ayuda-trenes">Ver guía de trenes y metro</a></p>
</div></details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">14</span><span class="aij-paso-titulo">🚕 Taxi o transporte al hotel</span></summary>

<div class="subtema-content">

<Img src="Img/llegada11.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Taxi Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Usa paraderos oficiales de taxi o sigue señales de tren y bus.</li>
<li>Muestra la dirección exacta de tu hotel.</li>
<li>Confirma línea y estación si vas en tren.</li>
</ol>

<div class="aij-llegada-detalle"><h4>Primera tarjeta IC</h4><p>Si la necesitas al salir del aeropuerto, consulta qué tarjeta vende el operador y dónde comprarla. PASMO y Suica tienen modalidades distintas; comprueba la vigencia y el reembolso antes de elegir una tarjeta para visitantes.</p><p class="aij-guia-fuentes"><a href="#transporte-y-alojamiento">Transporte y alojamiento</a> · <a href="https://www.japan.travel/es/plan/ic-card/" target="_blank" rel="noopener noreferrer">Tarjetas IC · JNTO ↗</a></p></div>
<div class="aij-llegada-refuerzo"><p>En una parada oficial, muestra la dirección escrita en japonés. La puerta trasera del taxi suele abrirse y cerrarse automáticamente. Compara el coste con el tren o autobús.</p><p><a href="#ayuda-taxi">Ver guía para tomar un taxi</a></p></div>
</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">15</span><span class="aij-paso-titulo">🏨 Cómo llegar a mi hotel</span></summary>

<div class="subtema-content">

<Img src="Img/llegada13.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Hotel Japón">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Guarda la dirección en japonés.</li>
<li>Muéstrala si necesitas ayuda.</li>
<li>Usa Google Maps o pregunta al personal.</li>
</ol>

</div>
</details>
<details class="subtema-card aij-paso-opcional">
<summary><span class="aij-paso-num">16</span><span class="aij-paso-titulo">🏨 Check-in, Check-out y normas del hotel</span></summary>

<div class="subtema-content">

<Img src="Img/llegada14.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Normas Hotel">

<p><strong>Qué hacer:</strong></p>

<ol>
<li>Presenta pasaporte o tarjeta de residencia.</li>
<li>Respeta horarios y normas del hotel.</li>
<li>Separa correctamente la basura.</li>
<li>Deja la habitación ordenada al salir.</li>
</ol>

<div class="aij-llegada-refuerzo"><p>Ten a mano la reserva, comprueba los horarios y avisa si llegarás tarde. Confirma con el alojamiento qué documento de identificación solicita.</p><p><a href="#ayuda-hoteles">Ver guía de hoteles y alojamientos</a></p></div>
</div>
</details>
</div>

<div style="max-width:900px; margin: 0 auto; padding: 0 15px;">

<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Acabo de llegar a Japón y necesito ayuda para orientarme.</span></div><div><small>Romaji</small><span>Nihon ni tsuita bakari de, michi annai no tasuke ga hitsuyou desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">日本に着いたばかりで、案内の助けが必要です。</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está migración?</span></div><div><small>Romaji</small><span>Nyuukoku shinsa wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">入国審査はどこですか？</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está la cinta de equipaje de este vuelo?</span></div><div><small>Romaji</small><span>Kono bin no nimotsu uketori reen wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">この便の荷物受取レーンはどこですか？</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Me siento mal.</span></div><div><small>Romaji</small><span>Taichou ga warui desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">体調が悪いです。</span></span></div></div></li>

</ul>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator" target="_blank">Traductor español → japonés (DeepL)</a></p>

<p>🟡 <a href="https://translate.google.com/" target="_blank">Traductor español → japonés (Google)</a></p>

<p>🟢 <a href="https://chat.openai.com/" target="_blank">Asistente y traductor (ChatGPT)</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Acabo de llegar a Japón</span></div><div><small>Romaji</small><span>Nihon ni tsuita bakari desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">日本に着いたばかりです</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está la estación?</span></div><div><small>Romaji</small><span>Eki wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">駅はどこですか？</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero ir a este hotel</span></div><div><small>Romaji</small><span>Kono hoteru ni ikitai desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">このホテルに行きたいです</span></span></div></div></li>

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero enviar esta maleta al hotel</span></div><div><small>Romaji</small><span>Kono nimotsu o hoteru ni okuritai desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">この荷物をホテルに送りたいです</span></span></div></div></li>
</ul>

<div style="background:#2a2112;border:2px solid #f0c24b;border-radius:18px;padding:16px 18px;margin-top:18px;box-shadow:0 0 16px rgba(240,194,75,.18);">
<h3 style="color:#f0c24b;margin-top:0;">💡 Consejo importante</h3>
<p style="margin-bottom:0;">Primero resuelve: internet, transporte, hotel y efectivo.</p>
</div>
<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<a href="index.html?vista=buscador&amp;rev=114#buscador" style="flex:1;display:inline-flex;align-items:center;justify-content:center;background:#25D366;color:#10271b;padding:10px;border-radius:8px;text-decoration:none;font-weight:700;">⬅️ Volver al buscador</a>

<button type="button" onclick="document.getElementById('llegada-japon')?.scrollIntoView({behavior:'smooth',block:'start'})"
style="flex:1;background:#25D366;color:#10271b;padding:10px;border:none;border-radius:8px;font-weight:700;">
⬆️ Volver al tema
</button>
</div>
`,
salud: `
<h2 id="salud">🏥 Salud en Japón</h2>
<Img src="Img/salud general s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="salud general">
<p><strong>En Japón puedes ir directamente a una clínica o a un hospital.</strong></p>

<p>Su función es atenderte, orientarte y ayudarte según tus síntomas, aunque no hables bien japonés.</p>

<p><strong>Importante:</strong> en Japón muchas veces conviene ir primero a una <strong>clínica</strong> si no es una urgencia grave.</p>

<p><strong>Clínica (クリニック)</strong>: atiende síntomas comunes, fiebre, dolor, resfrío, malestar general y consultas normales.</p>

<p><strong>Si necesitas ayuda médica urgente:</strong></p>

<p><strong>Ambulancia / Bomberos: <a href="tel:119" aria-label="Llamar al 119 para ambulancia o bomberos">119</a></strong></p>
<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<div class="subtemas-box">
<details class="subtema-card"><summary>🏥 Prestaciones médicas y ayudas de salud</summary><div class="subtema-content"><p>Devolución por operaciones y gastos médicos elevados, deducción fiscal, subsidios por enfermedad y maternidad, discapacidad y ayudas públicas.</p><p><a href="vida-tramites.html#prestaciones-medicas">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>

<details class="subtema-card">
    <summary>🛡️ Salud y seguros en Japón</summary>
    <div class="subtema-content">
      <p>Consulta qué cubren los seguros médicos, de desempleo, accidentes laborales, pensiones, cuidados de larga duración, automóvil y otros seguros; cuánto se paga y dónde hacer trámites.</p>
      <p><a href="seguros.html">📖 Abrir guía completa de Salud y seguros</a></p>
    </div>
  </details>


  <details class="subtema-card">
    <summary>🏥 Quiero ir a una clínica</summary>
    <div class="subtema-content">
    <Img src="Img/clinica s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="clinica s">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Busca una clínica cercana o pregunta en tu hotel.</li>
        <li>Lleva pasaporte y seguro si tienes.</li>
        <li>Explica tus síntomas con calma.</li>
        <li>Si no hablas japonés, usa un traductor.</li>
      </ol>

      <p><strong>Información útil para la consulta:</strong></p>
      <ul>
        <li>Qué sientes</li>
        <li>Desde cuándo empezó</li>
        <li>Si tienes fiebre</li>
        <li>Si tomaste alguna medicina</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>具合が悪いです<br>Guai ga warui desu<br>Me siento mal</p>
      <p>熱があります<br>Netsu ga arimasu<br>Tengo fiebre</p>
      <p>ここが痛いです<br>Koko ga itai desu<br>Me duele aquí</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>🚑 Es una emergencia grave</summary>
    <div class="subtema-content">
    <Img src="Img/emergencia grave.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="emergencia a grave">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Llama al <strong>119</strong>.</li>
        <li>Di tu ubicación con calma.</li>
        <li>Explica si hay dolor fuerte, sangrado, desmayo o dificultad para respirar.</li>
        <li>Espera la ambulancia.</li>
      </ol>

      <p><strong>Información importante:</strong></p>
      <ul>
        <li>Dirección o lugar donde estás</li>
        <li>Qué pasó</li>
        <li>Edad aproximada de la persona</li>
        <li>Si está consciente o no</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>救急車を呼んでください<br>Kyuukyuusha o yonde kudasai<br>Llame a una ambulancia por favor</p>
      <p>息が苦しいです<br>Iki ga kurushii desu<br>Me cuesta respirar</p>
      <p>強い痛みがあります<br>Tsuyoi itami ga arimasu<br>Tengo un dolor fuerte</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>💊 Quiero comprar medicina</summary>
    <div class="subtema-content">
    <Img src="Img/comprar medicina s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="comprar medicina s">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Busca una farmacia o drugstore.</li>
        <li>Explica tu síntoma al personal.</li>
        <li>Para síntomas leves muchas medicinas se compran sin receta.</li>
        <li>Si el problema parece serio, te dirán que vayas a una clínica.</li>
      </ol>

      <p><strong>Información útil:</strong></p>
      <ul>
        <li>Fiebre</li>
        <li>Dolor de garganta</li>
        <li>Tos</li>
        <li>Dolor de cabeza</li>
        <li>Dolor estomacal</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>薬がほしいです<br>Kusuri ga hoshii desu<br>Quiero medicina</p>
      <p>風邪です<br>Kaze desu<br>Estoy resfriado</p>
      <p>頭が痛いです<br>Atama ga itai desu<br>Me duele la cabeza</p>
      <p><strong>🏪 ¿Dónde se compra en Japón?</strong> Entre las cadenas de droguerías más conocidas están <strong>Matsumoto Kiyoshi (マツモトキヨシ)</strong>, <strong>Welcia (ウエルシア)</strong> y <strong>Tsuruha Drug (ツルハドラッグ)</strong>. Venden productos de higiene, cuidado personal y, según el establecimiento y personal disponible, medicamentos sin receta.</p>
      <p><strong>Importante:</strong> una droguería (ドラッグストア) no siempre dispone de mostrador para surtir recetas. Para medicamentos recetados busca una <strong>farmacia de dispensación (調剤薬局・chōzai yakkyoku)</strong> o un local con ese servicio.</p>
      <p><a href="seguros.html#farmacias-medicamentos">📖 Guía detallada: farmacias, medicamentos, recetas y frases para pedir ayuda</a></p>
      <p><a href="videoteca.html">🎬 Ver vídeos educativos de salud en nuestra Videoteca</a></p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>🏥 Necesito ir a un hospital grande</summary>
    <div class="subtema-content">
    <Img src="Img/hospital grande s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="hospital grande s">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Ve si tu caso necesita hospital y no solo clínica.</li>
        <li>Algunos hospitales piden referencia.</li>
        <li>Puede haber más espera y más costo.</li>
        <li>Lleva tus documentos y explica bien el problema.</li>
      </ol>

      <p><strong>También debes saber:</strong></p>
      <ul>
        <li>Si no es urgencia, puede convenir clínica primero</li>
        <li>Un hospital grande puede cobrar más</li>
        <li>Algunos no tienen personal que hable español</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>病院に行きたいです<br>Byouin ni ikitai desu<br>Quiero ir a un hospital</p>
      <p>紹介状は必要ですか？<br>Shoukaijou wa hitsuyou desu ka?<br>¿Necesito referencia?</p>
      <p>診察を受けたいです<br>Shinsatsu o uketai desu<br>Quiero una consulta médica</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>💴 No tengo seguro</summary>
    <div class="subtema-content">
    <Img src="Img/no tengo seguro medico s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="no tengo seguro medico s">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Igual pueden atenderte.</li>
        <li>Explica que no tienes seguro.</li>
        <li>Prepárate para pagar el costo completo.</li>
        <li>Pregunta el monto aproximado antes si es posible.</li>
      </ol>

      <p><strong>También debes saber:</strong></p>
      <ul>
        <li>Una clínica suele costar menos que un hospital</li>
        <li>La urgencia puede costar más</li>
        <li>Normalmente se paga el mismo día</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>保険がありません<br>Hoken ga arimasen<br>No tengo seguro</p>
      <p>いくらぐらいかかりますか？<br>Ikura gurai kakarimasu ka?<br>¿Cuánto costará aproximadamente?</p>
      <p>現金で払えます<br>Genkin de haraemasu<br>Puedo pagar en efectivo</p>
    </div>
  </details>
  <details class="subtema-card">
    <summary>🛡️ Seguro de viaje para turistas</summary>

    <div class="subtema-content">

      <p>
        <strong>El seguro de viaje no es obligatorio para la mayoría de los turistas que visitan Japón, pero es muy recomendable.</strong>
      </p>

      <p>
        Una enfermedad, accidente, consulta de emergencia u hospitalización puede generar gastos médicos elevados si el visitante no tiene cobertura.
      </p>

      <div style="
      border:2px solid #25D366;
      border-radius:12px;
      padding:14px;
      margin:18px 0;
      background:#151515;
      ">

        <p style="margin-top:0;">
          <strong>✅ Recomendación:</strong>
        </p>

        <p style="margin-bottom:0;">
          Contrata el seguro antes de comenzar el viaje y lleva en tu teléfono el número de asistencia, el certificado y el número de póliza.
        </p>

      </div>

      <h3>📄 Requisitos habituales</h3>

      <p>Generalmente te pedirán:</p>

      <ul>
        <li>Nombre completo del viajero</li>
        <li>Fecha de nacimiento y edad</li>
        <li>Número de pasaporte o documento de identidad</li>
        <li>País de residencia</li>
        <li>Destino: Japón</li>
        <li>Fecha de salida y regreso</li>
        <li>Duración total del viaje</li>
        <li>Información sobre enfermedades preexistentes, si la compañía la solicita</li>
        <li>Una tarjeta u otro medio de pago</li>
      </ul>

      <p>
        Para un viaje turístico normal, muchas compañías permiten contratarlo por internet y normalmente no exigen un examen médico.
      </p>

      <h3>📱 Cómo contratarlo</h3>

      <ol>
        <li>Compara varias compañías y coberturas.</li>
        <li>Selecciona Japón como destino.</li>
        <li>Indica correctamente las fechas del viaje.</li>
        <li>Declara tu edad y cualquier condición médica solicitada.</li>
        <li>Revisa las coberturas y exclusiones.</li>
        <li>Paga la póliza.</li>
        <li>Guarda el certificado, número de póliza y teléfono de asistencia.</li>
      </ol>

      <p>
        Puedes contratarlo mediante una aseguradora de tu país, una agencia de viajes, una aerolínea, una tarjeta de crédito que incluya cobertura o una empresa especializada en seguros de viaje.
      </p>

      <h3>💴 Precio aproximado</h3>

      <p>
        Los siguientes valores son solamente una referencia general. El precio puede variar considerablemente según el país, la edad, la duración, las coberturas y las condiciones médicas del viajero.
      </p>

      <div style="overflow-x:auto;margin:16px 0;">

        <table style="
        width:100%;
        border-collapse:collapse;
        min-width:300px;
        background:#181818;
        ">

          <thead>
            <tr>
              <th style="border:1px solid #444;padding:10px;text-align:left;">
                Duración
              </th>

              <th style="border:1px solid #444;padding:10px;text-align:left;">
                Precio orientativo
              </th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style="border:1px solid #444;padding:10px;">
                7 días
              </td>

              <td style="border:1px solid #444;padding:10px;">
                ¥2,000 a ¥6,000
              </td>
            </tr>

            <tr>
              <td style="border:1px solid #444;padding:10px;">
                15 días
              </td>

              <td style="border:1px solid #444;padding:10px;">
                ¥4,000 a ¥10,000
              </td>
            </tr>

            <tr>
              <td style="border:1px solid #444;padding:10px;">
                30 días
              </td>

              <td style="border:1px solid #444;padding:10px;">
                ¥7,000 a ¥20,000 o más
              </td>
            </tr>
          </tbody>

        </table>

      </div>

      <p>
        <strong>Importante:</strong> las personas mayores, quienes tengan enfermedades preexistentes o quienes elijan coberturas más amplias pueden pagar una cantidad mayor.
      </p>

      <h3>✅ Qué conviene que cubra</h3>

      <ul>
        <li>Consultas médicas por enfermedad o accidente</li>
        <li>Atención de emergencia</li>
        <li>Hospitalización y operaciones</li>
        <li>Medicamentos recetados</li>
        <li>Pruebas, análisis y estudios médicos</li>
        <li>Traslado médico cuando sea necesario</li>
        <li>Repatriación sanitaria al país de residencia</li>
        <li>Asistencia telefónica durante las 24 horas</li>
        <li>Responsabilidad civil por daños a otras personas</li>
        <li>Pérdida, robo o retraso del equipaje, según el plan</li>
        <li>Cancelación o interrupción del viaje, si está incluida</li>
      </ul>

      <h3>💰 Cobertura médica recomendada</h3>

      <p>
        Busca una póliza con una cobertura médica suficientemente alta para hospitalización, tratamientos y una posible repatriación.
      </p>

      <p>
        No elijas únicamente por el precio. Comprueba el límite máximo, el deducible o franquicia y si la compañía puede pagar directamente al hospital.
      </p>

      <h3>⚠️ Qué puede no estar cubierto</h3>

      <ul>
        <li>Enfermedades preexistentes no declaradas</li>
        <li>Tratamientos médicos planificados antes del viaje</li>
        <li>Deportes peligrosos sin cobertura adicional</li>
        <li>Accidentes relacionados con alcohol o drogas</li>
        <li>Objetos perdidos por descuido</li>
        <li>Gastos que no fueron comunicados o autorizados</li>
        <li>Cancelaciones por motivos no incluidos en la póliza</li>
      </ul>

      <p>
        Cada compañía establece sus propias condiciones. Lee cuidadosamente la póliza antes de contratarla.
      </p>

      <h3>🏥 Cómo utilizar el seguro en Japón</h3>

      <ol>
        <li>En una emergencia grave, llama primero al <strong>119</strong>.</li>
        <li>Cuando sea posible, comunícate con la central de asistencia del seguro.</li>
        <li>Indica tu nombre, número de póliza, ubicación y síntomas.</li>
        <li>Pregunta a qué clínica u hospital debes acudir.</li>
        <li>Confirma si la aseguradora pagará directamente o si tendrás que pagar primero.</li>
        <li>Guarda facturas, recibos, recetas, informes médicos y comprobantes.</li>
        <li>Solicita el reembolso siguiendo las instrucciones de la aseguradora.</li>
      </ol>

      <h3>📲 Documentos que debes guardar</h3>

      <ul>
        <li>Certificado del seguro</li>
        <li>Número de póliza</li>
        <li>Teléfono internacional de asistencia</li>
        <li>Pasaporte</li>
        <li>Facturas y recibos originales</li>
        <li>Recetas médicas</li>
        <li>Informe o certificado médico</li>
        <li>Denuncia policial si hubo robo o pérdida</li>
      </ul>

      <h3>💳 Pago directo o reembolso</h3>

      <p>
        Algunas aseguradoras pueden coordinar el pago directamente con determinados hospitales. En otros casos, el turista debe pagar primero y solicitar el reembolso después.
      </p>

      <p>
        Antes de recibir atención, pregunta:
      </p>

      <p>
        キャッシュレスで診察を受けられますか？<br>
        Kyasshuresu de shinsatsu o ukeraremasu ka?<br>
        ¿Puedo recibir atención sin pagar directamente?
      </p>

      <h3>🗣️ Frases útiles</h3>

      <p>
        旅行保険があります<br>
        Ryokou hoken ga arimasu<br>
        Tengo seguro de viaje
      </p>

      <p>
        保険会社に連絡したいです<br>
        Hoken gaisha ni renraku shitai desu<br>
        Quiero comunicarme con mi aseguradora
      </p>

      <p>
        領収書をください<br>
        Ryoushuusho o kudasai<br>
        Por favor, deme un recibo
      </p>

      <p>
        診断書をください<br>
        Shindansho o kudasai<br>
        Por favor, deme un certificado médico
      </p>

      <h3>🌐 Información oficial</h3>

      <p>
        🟢
        <a href="https://www.japan.travel/en/plan/travel-insurance-in-japan/"
        target="_blank"
        rel="noopener noreferrer">
          Información oficial sobre seguros de viaje en Japón – JNTO
        </a>
      </p>

      <p>
        La Organización Nacional de Turismo de Japón recomienda comprobar cuidadosamente qué cubre y qué no cubre la póliza. El Ministerio de Asuntos Exteriores de Japón también recomienda contratar un seguro médico internacional para afrontar posibles emergencias. [oai_citation:0‡Japan Travel](https://www.japan.travel/en/plan/travel-insurance-in-japan/?utm_source=chatgpt.com)
      </p>
      <h3>🇯🇵 Opciones de seguro disponibles en Japón</h3>

      <p>
        Además de contratar un seguro en tu país antes de viajar, existen opciones japonesas dirigidas a visitantes extranjeros.
      </p>

      <div style="
      border:2px solid #25D366;
      border-radius:12px;
      padding:14px;
      margin:16px 0;
      background:#151515;
      ">

        <h4 style="margin-top:0;color:#25D366;">
          🛡️ Tokio Marine & Nichido
        </h4>

        <p>
          Compañía aseguradora japonesa que ofrece una opción para visitantes extranjeros que se encuentran temporalmente en Japón.
        </p>

        <p><strong>Puede incluir, según las condiciones del producto:</strong></p>

        <ul>
          <li>Atención por enfermedad o accidente durante la estancia</li>
          <li>Orientación para encontrar clínicas u hospitales</li>
          <li>Servicio de interpretación durante la atención médica</li>
          <li>Atención y asistencia telefónica</li>
          <li>Servicio médico sin pago directo en determinados hospitales</li>
        </ul>

        <p>
          Esta opción puede contratarse incluso después de llegar a Japón, siempre que la persona cumpla las condiciones establecidas.
        </p>

        <p>
          🔵
          <a href="https://www.japan.travel/en/practical-coronavirus-information/travelers/"
          target="_blank"
          rel="noopener noreferrer">
            Consultar información para visitantes – JNTO
          </a>
        </p>

        <p>
          🔵
          <a href="https://www.tokiomarine-nichido.co.jp/en/"
          target="_blank"
          rel="noopener noreferrer">
            Sitio oficial de Tokio Marine & Nichido
          </a>
        </p>

      </div>

      <div style="
      border:2px solid #4da6ff;
      border-radius:12px;
      padding:14px;
      margin:16px 0;
      background:#151515;
      ">

        <h4 style="margin-top:0;color:#ffffff;">
          🌐 Portal oficial para contratar después de llegar
        </h4>

        <p>
          La Agencia de Turismo de Japón ofrece información para visitantes que necesitan contratar un seguro después de haber ingresado al país.
        </p>

        <p>
          El portal permite consultar opciones disponibles para cubrir enfermedades o accidentes ocurridos durante la estancia en Japón.
        </p>

        <p>
          🟢
          <a href="https://www.jnto.go.jp/emergency/eng/mi_guide.html"
          target="_blank"
          rel="noopener noreferrer">
            Guía médica y seguros para visitantes – JNTO
          </a>
        </p>

      </div>

      <h3>🏢 Otras aseguradoras japonesas conocidas</h3>

      <p>
        En Japón también operan grandes compañías como:
      </p>

      <ul>
        <li>Sompo Japan</li>
        <li>Mitsui Sumitomo Insurance</li>
        <li>Aioi Nissay Dowa Insurance</li>
      </ul>

      <p>
        <strong>Atención:</strong> no todos sus seguros están disponibles para turistas extranjeros.
        Algunos productos son únicamente para personas residentes en Japón que viajan al exterior.
      </p>

      <p>
        Antes de contratar, confirma directamente con la compañía:
      </p>

      <ul>
        <li>Si acepta visitantes extranjeros</li>
        <li>Si puede contratarse después de llegar a Japón</li>
        <li>Cuál es la edad máxima permitida</li>
        <li>Cuántos días puede durar la cobertura</li>
        <li>Si cubre enfermedades preexistentes</li>
        <li>Si dispone de asistencia en español o inglés</li>
        <li>Si ofrece atención médica sin pago directo</li>
      </ul>

      <div style="
      border:3px solid #f5c542;
      border-radius:10px;
      padding:14px;
      margin:20px 0;
      background:#1c1c1c;
      box-shadow:0 0 8px rgba(245,197,66,0.4);
      ">

        <h4 style="color:#f5c542;margin-top:0;">
          ⚠️ Antes de elegir una compañía
        </h4>

        <p>
          Que una aseguradora sea japonesa no significa automáticamente que pueda vender una póliza a cualquier turista.
        </p>

        <p style="margin-bottom:0;">
          Revisa siempre la disponibilidad, el precio, el límite médico, las exclusiones y las condiciones vigentes en el sitio oficial.
        </p>

      </div>
      <div style="
      border:3px solid #f5c542;
      border-radius:10px;
      padding:14px;
      margin-top:22px;
      background:#1c1c1c;
      box-shadow:0 0 8px rgba(245,197,66,0.4);
      ">

        <h3 style="color:#f5c542;margin-top:0;">
          💡 Consejo importante
        </h3>

        <p>
          No esperes a enfermarte para revisar tu seguro.
        </p>

        <p>
          Antes de viajar, guarda el número de asistencia y verifica si la atención puede ser pagada directamente por la aseguradora.
        </p>

        <p style="margin-bottom:0;">
          Los precios mostrados son orientativos y no representan una tarifa oficial ni una cotización garantizada.
        </p>

      </div>

    </div>
  </details>
  <details class="subtema-card">
    <summary>🌐 No hablo bien japonés</summary>
    <div class="subtema-content">
    <Img src="Img/no hablo bien japonés s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="no hablo bien japones s">
      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Habla despacio y con calma.</li>
        <li>Muestra frases escritas.</li>
        <li>Usa traductor si es necesario.</li>
        <li>Pide ayuda en recepción o en tu hotel.</li>
      </ol>

      <p><strong>Frase útil:</strong></p>
      <p>翻訳アプリを使ってもいいですか？<br>Honyaku apuri o tsukatte mo ii desu ka?<br>¿Puedo usar un traductor para explicarme?</p>
    </div>
  </details>

</div>

<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Disculpe, no hablo mucho japonés.</span></div><div><small>Romaji</small><span>Sumimasen, nihongo ga amari hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">すみません、日本語があまり話せません。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puedo usar un traductor para explicarme?</span></div><div><small>Romaji</small><span>Honyaku apuri o tsukatte setsumei shite mo ii desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">翻訳アプリを使って説明してもいいですか？</span></span></div></div></li>

</ul>

<p>
Si no puedes comunicarte bien en japonés, usa frases cortas y claras.<br>
No es necesario instalar una aplicación. Puedes mostrar este texto directamente.
</p>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator" target="_blank">
Traductor español → japonés (DeepL)
</a></p>

<p>🟡 <a href="https://translate.google.com/" target="_blank">
Traductor español → japonés (Google)
</a></p>

<p>🟢 <a href="https://chat.openai.com" target="_blank">
ChatGPT (explicar o traducir una situación médica)
</a></p>

<h3>🗣️ Frases útiles para hablar con personal médico</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Ayuda por favor</span></div><div><small>Romaji</small><span>Tasukete kudasai</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">助けてください</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Me siento mal</span></div><div><small>Romaji</small><span>Guai ga warui desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">具合が悪いです</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Tengo fiebre</span></div><div><small>Romaji</small><span>Netsu ga arimasu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">熱があります</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Me duele aquí</span></div><div><small>Romaji</small><span>Koko ga itai desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">ここが痛いです</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito un doctor</span></div><div><small>Romaji</small><span>Isha ga hitsuyou desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">医者が必要です</span></span></div></div></li>

</ul>

<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
En Japón, si no es una emergencia grave, muchas veces es mejor ir primero a una clínica.
</p>

<p>
Los hospitales grandes pueden costar más, pedir referencia y tardar más.
</p>

<p>
Si puedes explicar tus síntomas con calma, todo será más fácil.
</p>

</div>
<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬅ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆️ Volver al inicio
</button>

</div>
`,
emergencia: `

<h2 id="emergencia">🚨 Emergencia en Japón</h2>

<div class="subtema-content">

<Img src="Img/emergencia1.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Emergencias en Japón">

<p><strong>Qué hacer:</strong></p>

<p>
En Japón existen servicios especializados para cada tipo de emergencia.
Saber a quién llamar puede ayudarte a actuar rápido y correctamente.
</p>

<p><strong>☎️ Números importantes:</strong></p>

<p><strong>🚑 Ambulancia / 🔥 Bomberos: <a href="tel:119" aria-label="Llamar al 119 para ambulancia o bomberos">119</a></strong></p>
<p><strong>🚓 Policía: <a href="tel:110" aria-label="Llamar al 110 para emergencias policiales">110</a></strong></p>

<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<section class="aij-ampliacion"><h3>🚨 Ayuda urgente: elige la situación</h3>
<details class="subtema-card aij-practica-ampliada"><summary>🚑 Hospital / necesito ambulancia · 119</summary><div class="subtema-content"><p>Ante una urgencia médica grave, llama al 119 y di tu ubicación, qué ocurre y un teléfono de contacto. No esperes a completar un formulario. Si no puedes comunicarte, pide a alguien cercano que llame. Para atención no urgente, consulta la guía de hospitales y clínicas.</p><p><strong>救急車を呼んでください</strong> · Kyūkyūsha o yonde kudasai · Por favor, llame a una ambulancia.</p><p class="aij-guia-fuentes"><a href="#ayuda-hospital">Hospitales y atención médica</a> · <a href="https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_spanish.pdf" target="_blank" rel="noopener noreferrer">Guía oficial de ambulancias en español ↗</a></p><p><a href="tel:119" aria-label="Llamar al 119">Llamar al 119</a></p>
<details id="art-ambulancia" class="aij-video-art"><summary>Cómo pedir una ambulancia</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Cómo pedir una ambulancia</h3><p>Ante una emergencia médica llama al 119. Indica que necesitas una ambulancia: 救急車をお願いします (Kyūkyūsha o onegai shimasu). Comunica tu ubicación, el estado de la persona y sigue las instrucciones del operador.</p><p><a style="color:#ffffff" href="https://www.japan.travel/es/plan/hotline/" target="_blank" rel="noopener noreferrer">Fuente oficial y más información</a></p><p><a style="color:#ffffff" href="https://www.fdma.go.jp/publication/portal/items/portal001_pamphiet_spanish.pdf#page=2" target="_blank" rel="noopener noreferrer">Guía oficial de ambulancias en español (PDF)</a> · <a style="color:#ffffff" href="videoteca.html#video-ambulancia">← Videoteca</a></p></div></details>

<Img src="Img/emergencia2.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Ambulancia en Japón">
</div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🔥 Incendio o rescate · 119</summary><div class="subtema-content"><p>Aléjate del peligro y llama al 119. Indica si hay fuego o alguien necesita rescate y da la dirección o una referencia clara. Sigue las instrucciones del personal de emergencia.</p><p class="aij-guia-fuentes"><a href="https://www.japan.travel/es/plan/hotline/" target="_blank" rel="noopener noreferrer">Números de emergencia · JNTO ↗</a></p><p><a href="tel:119" aria-label="Llamar al 119">Llamar al 119</a></p>
<Img src="Img/emergencia4.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Incendio o rescate en Japón">
</div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🚓 Policía / necesito a la policía · 110</summary><div class="subtema-content"><img loading="lazy" decoding="async" src="Img/policia1.webp" alt="Policía en Japón" style="width:100%;max-width:440px;height:auto;border-radius:12px;"><p>Si hay un delito o peligro inmediato, llama al 110. Para objetos perdidos u otras consultas no urgentes, busca un kōban (puesto de policía). La ficha completa explica robos, pérdidas y accidentes.</p><p class="aij-guia-fuentes"><a href="#ayuda-policia">Información completa de Policía</a> · <a href="https://www.japan.travel/es/plan/emergencies/" target="_blank" rel="noopener noreferrer">Seguridad en Japón · JNTO ↗</a></p><p><a href="tel:110" aria-label="Llamar al 110">Llamar al 110</a></p>
<details id="art-policia" class="aij-video-art"><summary>Policía en Japón</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Policía en Japón</h3><p>Para delitos o accidentes que requieren ayuda urgente llama al 110. Indica qué sucede, dónde estás y si hay heridos. Para una pérdida o consulta no urgente puedes acudir a un kōban, puesto de policía.</p><p>Frase útil: 助けてください (Tasukete kudasai): por favor, ayúdeme.</p><p><a style="color:#ffffff" href="https://www.japan.travel/en/plan/emergencies/" target="_blank" rel="noopener noreferrer">Fuente oficial y más información</a></p><p><a style="color:#ffffff" href="https://www.youtube.com/shorts/bxM-150FkhY" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-policia">← Videoteca</a></p></div></details>

<Img src="Img/emergencia3.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policía en Japón">
</div></details>
<details class="subtema-card aij-practica-ampliada">
<summary>🌊 Terremoto o tsunami</summary>

<div class="subtema-content"><details id="art-terremoto" class="aij-video-art"><summary>Qué hacer durante un terremoto</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Qué hacer durante un terremoto</h3><p>Durante el temblor protege la cabeza y aléjate de objetos que puedan caer. No corras hacia la salida mientras dure. Después sigue los avisos oficiales; si estás en la costa y hay riesgo de tsunami, evacúa inmediatamente a un lugar elevado.</p><p><a style="color:#ffffff" href="https://www.japan.travel/en/japan-safe-travel-information/earthquake/" target="_blank" rel="noopener noreferrer">Fuente oficial y más información</a></p><p><a style="color:#ffffff" href="https://www.youtube.com/shorts/_SaU0AqVsEg" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-terremoto">← Videoteca</a></p></div></details>

<Img src="Img/emergencia5.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Terremoto y tsunami en Japón">

</div>
</details>
</section>
<h3>🌐 Si tienes dificultad con el idioma</h3>

<p>
Si no puedes comunicarte bien en japonés, puedes usar un traductor desde tu teléfono
o mostrar esta guía a una persona cercana.
</p>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">
Traductor español → japonés (DeepL)
</a></p>

<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja" target="_blank">
Traductor español → japonés (Google)
</a></p>

<p>🟢 <a href="https://chatgpt.com" target="_blank">
ChatGPT (explicar o traducir una situación)
</a></p>

<h3>📱 Apps y recursos útiles</h3>

<p>📍 <a href="https://maps.google.com" target="_blank">
Google Maps
</a></p>

<p>🇯🇵 <a href="https://www.japan.travel/es/" target="_blank">
Japan Official Travel App / Información turística
</a></p>

<p>🚨 <a href="https://www.jma.go.jp/bosai/" target="_blank">
Agencia Meteorológica de Japón / Alertas
</a></p>

<h3>🗣️ Frases útiles en una emergencia</h3>
<ul class="aij-idioma-lista aij-emergencia-frases">
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Ayuda por favor.</span></div><div><small>Romaji</small><span>Tasukete kudasai.</span></div><div><small>日本語</small><span class="aij-frase-jp">助けてください。</span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>No hablo japonés.</span></div><div><small>Romaji</small><span>Nihongo ga hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp">日本語が話せません。</span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Por favor, llame al 119.</span></div><div><small>Romaji</small><span>Hyaku jū kyū ban ni denwa shite kudasai.</span></div><div><small>日本語</small><span class="aij-frase-jp">119番に電話してください。</span></div></div></li>
</ul>

<div style="
border:3px solid #f5c542;
border-radius:16px;
padding:18px;
margin-top:25px;
background:linear-gradient(145deg,#1a1a1a,#111);
box-shadow:0 0 12px rgba(245,197,66,0.4);
">

<h3 style="
color:#f5c542;
font-size:20px;
margin-bottom:12px;
">
💡 Consejo importante
</h3>

<p style="line-height:1.6;">
En Japón los servicios de emergencia son rápidos y confiables. No dudes en usarlos si realmente lo necesitas.
</p>

<p style="line-height:1.6;">
Si es una emergencia médica real, es mejor llamar una ambulancia que usar taxi.
</p>

<p style="line-height:1.6;">
En caso de desastre, busca los puntos de evacuación señalizados:
<strong>避難場所</strong> / Hinan basho.
</p>

</div>

<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:8px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:8px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:8px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<a href="index.html?vista=buscador#buscador" style="flex:1;display:inline-flex;align-items:center;justify-content:center;background:#25D366;color:#10271b;padding:10px;border-radius:8px;text-decoration:none;font-weight:700;">⬅️ Volver al buscador</a>

<button onclick="document.getElementById('emergencia').scrollIntoView({behavior:'smooth'})"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆️ Volver al tema
</button>

</div>

</div>

`,
policia: `
<h2 id="policia">🚓 Policía en Japón</h2>

<p><strong>En Japón la policía forma parte del sistema nacional conocido como Keisatsuchō (警察庁).</strong></p>
<Img src="Img/policia1.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

<p>Su función es ayudar, orientar y proteger a las personas. Puedes acercarte con tranquilidad si necesitas ayuda.</p>

<p><strong>Importante:</strong> en Japón la policía no acepta dinero ni favores. Las leyes se respetan y los procedimientos son formales.</p>

<p><strong>Koban (交番)</strong>: pequeñas estaciones de policía que se encuentran en barrios, estaciones de tren y zonas comerciales.</p>


<p><strong>Si necesitas ayuda de la policía, busca un Koban.</strong> Puedes pedir orientación o ayuda.</p>

<p><strong>Policía: <a href="tel:110" aria-label="Llamar al 110 para emergencias policiales">110</a></strong></p>
<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>
<details class="subtema-card">
<summary>🚗 Accidente de tráfico: qué hacer y cómo reclamar al seguro</summary>
<div class="subtema-content">
<h3>1. Primero, protege a las personas</h3>
<p>Detén el vehículo inmediatamente. Enciende las luces de emergencia y evita nuevos accidentes. Muévete a un lugar seguro cuando sea posible; no te expongas al tráfico para fotografiar. Si hay heridos, llama al <strong>119</strong> y sigue las instrucciones de emergencias. No muevas innecesariamente a personas con lesiones graves.</p>
<p><strong>Llama siempre al 110 para informar del accidente, aunque sea pequeño o parezca que solo hay daños materiales.</strong> Sigue las instrucciones de la policía y no abandones el lugar sin cumplir tus obligaciones.</p>
<h3>2. Datos que debes intercambiar</h3>
<ul><li>Nombre completo, dirección y teléfono del otro conductor.</li><li>Matrícula (número de placa), marca y modelo del vehículo; nombre del propietario si es diferente.</li><li>Compañía y datos de la póliza del seguro obligatorio (自賠責保険, jibaiseki hoken) y del seguro voluntario (任意保険, nin'i hoken), si existe.</li><li>Si conducía por trabajo: nombre y contacto de la empresa.</li><li>Nombres y teléfonos de testigos, si aceptan facilitarlos.</li></ul>
<p>Intercambia también tus datos. Puedes pedir la presencia del policía al hacerlo; solicita permiso antes de fotografiar documentos personales.</p>
<h3>3. Pruebas que conviene conservar</h3>
<ul><li>Fecha, hora y ubicación exacta (calle, intersección, punto del mapa).</li><li>Fotografías generales del lugar y de ambos vehículos, matrículas, daños, señales, semáforos, marcas de frenado y posición de los vehículos, solo si es seguro.</li><li>Grabación original de la cámara del coche (ドライブレコーダー); guárdala antes de que se sobrescriba.</li><li>Descripción de cómo ocurrió, dirección de circulación y condiciones de la vía y el clima.</li><li>Contacto de testigos, documentos médicos, facturas, recibos de grúa y reparación.</li></ul>
<h3>4. Avisa a la aseguradora cuanto antes</h3>
<p>Llama al teléfono de accidentes de tu compañía, explica lo sucedido y pide un número de expediente. Consulta antes de encargar reparaciones, grúa o vehículo de sustitución; conserva presupuestos y facturas. Si es un coche alquilado, llama también a la empresa de alquiler y sigue las condiciones de su contrato.</p>
<p><strong>No prometas pagar una cantidad ni firmes un acuerdo de indemnización en el lugar sin consultar primero con tu aseguradora.</strong> La responsabilidad y el importe dependen de los hechos, las coberturas y la evaluación del caso.</p>
<h3>5. Certificado oficial del accidente</h3>
<p>Pregunta por el <strong>交通事故証明書 (kōtsū jiko shōmeisho)</strong>, certificado de accidente de tráfico emitido por el Centro de Conducción Segura de Japón (自動車安全運転センター). Se solicita después de que la policía haya registrado el accidente; no es un documento que el agente necesariamente entregue en el lugar. Muchas aseguradoras ayudan a obtenerlo. Es importante para reclamar indemnizaciones.</p>
<p>Si tienes molestias o lesiones, consulta pronto a un médico, aunque inicialmente te sientas bien. Guarda los informes y consulta a la policía y a tu aseguradora sobre el registro de lesiones (人身事故, jinshin jiko).</p>
<h3>6. ¿Qué cubre el seguro?</h3>
<p>El <strong>seguro obligatorio (自賠責)</strong> protege a víctimas por lesiones o fallecimiento dentro de sus límites; <strong>no paga la reparación de los automóviles</strong>. El seguro voluntario puede cubrir daños a terceros, lesiones y daños al propio vehículo según la póliza. La existencia de un parte policial <strong>no garantiza por sí sola el pago</strong>: se revisan la responsabilidad, las exclusiones, la cobertura y los documentos.</p>
<h3>Frases útiles en japonés</h3>
<ul><li><strong>交通事故です (Kōtsū jiko desu)</strong> — Ha ocurrido un accidente de tráfico.</li><li><strong>警察を呼んでください (Keisatsu o yonde kudasai)</strong> — Por favor, llamen a la policía.</li><li><strong>救急車をお願いします (Kyūkyūsha o onegaishimasu)</strong> — Necesito una ambulancia.</li><li><strong>スペイン語の通訳をお願いします (Supeingo no tsūyaku o onegaishimasu)</strong> — Necesito interpretación en español.</li><li><strong>保険会社に連絡します (Hoken gaisha ni renraku shimasu)</strong> — Voy a contactar a mi aseguradora.</li></ul>
<p><strong>110:</strong> emergencia policial. <strong>119:</strong> ambulancia/bomberos. <strong>#9110:</strong> consultas policiales no urgentes; no sustituye el 110 para informar un accidente.</p>
<p>Fuentes oficiales: <a href="https://www.mlit.go.jp/jidosha/jibaiseki/en/accident/correspondence/index.html" target="_blank" rel="noopener noreferrer">Ministerio de Transporte de Japón (MLIT)</a> · <a href="https://www.sonpo.or.jp/report/publish/bousai/koutuu/article/1/" target="_blank" rel="noopener noreferrer">Asociación de Seguros Generales de Japón</a> · <a href="https://english.jaf.or.jp/driving-in-japan/emergencymeasures" target="_blank" rel="noopener noreferrer">JAF</a>.</p>
</div></details>
<div class="subtemas-box">

  <details class="subtema-card">
    <summary>🚨 Me robaron algo o fui víctima de estafa</summary>
    <div class="subtema-content">
    <Img src="Img/policia2.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Mantén la calma.</li>
        <li>Busca un Koban cercano o llama al <strong>110</strong>.</li>
        <li>Explica lo ocurrido con la mayor claridad posible.</li>
        <li>Si fue una estafa, guarda mensajes, capturas, comprobantes o cualquier prueba.</li>
      </ol>

      <p><strong>Información útil para la policía:</strong></p>
      <ul>
        <li>Hora aproximada</li>
        <li>Lugar donde ocurrió</li>
        <li>Descripción del objeto robado</li>
        <li>Pruebas, fotos o capturas si existen</li>
      </ul>

      <p><strong>Frases útiles:</strong></p>
      <p>盗まれました<br>Nusumaremashita<br>Me robaron</p>

      <p>詐欺にあったかもしれません<br>Sagi ni atta kamo shiremasen<br>Creo que fui víctima de una estafa</p>

      <p>警察に相談したいです<br>Keisatsu ni soudan shitai desu<br>Quiero consultar con la policía</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>📄 Perdí mi billetera o documentos</summary>
    <div class="subtema-content">
    <Img src="Img/policia3.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Mantén la calma.</li>
        <li>Busca un Koban cercano.</li>
        <li>Explica qué perdiste y dónde crees que ocurrió.</li>
        <li>Da la mayor cantidad de detalles posible.</li>
      </ol>

      <p><strong>Información que conviene recabar:</strong></p>
      <ul>
        <li>Color y tamaño del objeto</li>
        <li>Marca o características</li>
        <li>Qué contenía dentro</li>
        <li>Lugar aproximado donde lo perdiste</li>
        <li>Hora aproximada</li>
        <li>Fotos del objeto o del lugar, si las tienes</li>
      </ul>

      <p><strong>Importante:</strong> en Japón los objetos perdidos no siempre aparecen el mismo día.</p>

      <p>Muchas veces alguien entrega el objeto en un Koban y luego es trasladado al centro policial de objetos perdidos, por lo que puede tardar varios días en aparecer.</p>

      <p>Si no aparece ese día, vuelve a preguntar más adelante.</p>

      <p><strong>¿Qué documento perdiste?</strong> <a href="vida-tramites.html#reponer-tarjeta-residencia">Tarjeta de residencia: pedir otra en Inmigración</a> · <a href="index.html#faq-pasaporte">Pasaporte: policía y embajada o consulado</a>.</p>

      <p><a href="videoteca.html#video-billetera-koban">Ver el vídeo y practicar cómo reportar una pérdida en el kōban</a>.</p>

      <p><strong>También debes saber:</strong> a veces el Koban puede estar temporalmente vacío porque el oficial salió a atender otro caso. Si eso ocurre, espera unos minutos o busca otro Koban cercano.</p>

      <p><strong>Gratificación:</strong> en Japón la persona que encontró y devolvió el objeto puede recibir una gratificación, generalmente entre 5% y 20% del valor, o un pequeño obsequio de agradecimiento.</p>

      <p><strong>Frases útiles:</strong></p>
      <p>財布を落としました<br>Saifu o otoshimashita<br>Perdí mi billetera</p>

      <p>パスポートをなくしました<br>Pasupooto o nakushimashita<br>Perdí mi pasaporte</p>

      <p>落とし物を探しています<br>Otoshimono o sagashite imasu<br>Estoy buscando un objeto perdido</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>🚗 Tuve un accidente</summary>
    <div class="subtema-content">
    <Img src="Img/policia4.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Si hay heridos, llama al <strong>119</strong>.</li>
        <li>Si es un accidente de tránsito, llama al <strong>110</strong>.</li>
        <li>Espera la llegada de la policía.</li>
        <li>Si puedes, toma fotos del lugar y de los vehículos o daños.</li>
      </ol>

      <p><strong>Frase útil:</strong></p>
      <p>事故です<br>Jiko desu<br>Es un accidente</p>

      <p>助けてください<br>Tasukete kudasai<br>Ayuda por favor</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>🧭 Estoy perdido</summary>
    <div class="subtema-content">
    <Img src="Img/policia5.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

      <p><strong>Qué hacer:</strong></p>
      <ol>
        <li>Busca un Koban o una estación de tren cercana.</li>
        <li>Muestra la dirección de tu hotel o destino.</li>
        <li>Pide orientación con calma.</li>
      </ol>

      <p><strong>Frases útiles:</strong></p>
      <p>道に迷いました<br>Michi ni mayoimashita<br>Estoy perdido</p>

      <p>この場所はどこですか？<br>Kono basho wa doko desu ka?<br>¿Dónde estoy?</p>

      <p>この場所に行きたいです<br>Kono basho ni ikitai desu<br>Quiero ir a este lugar</p>
    </div>
  </details>

  <details class="subtema-card">
    <summary>📍 Cómo encontrar un Koban</summary>
    <div class="subtema-content">
    <Img src="Img/policia6.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Policia en Japón">

      <p>Los Koban suelen estar cerca de:</p>
      <ul>
        <li>Estaciones de tren</li>
        <li>Zonas comerciales</li>
        <li>Intersecciones importantes</li>
        <li>Barrios residenciales</li>
      </ul>

      <p>Busca el letrero <strong>KOBAN</strong> o el símbolo de policía.</p>

      <p><strong>Frase útil:</strong></p>
      <p>交番はどこですか？<br>Koban wa doko desu ka?<br>¿Dónde está el Koban?</p>
    </div>
  </details>

</div>

<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje al policía:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Disculpe, no hablo mucho japonés.</span></div><div><small>Romaji</small><span>Sumimasen, nihongo ga amari hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">
すみません、日本語があまり話せません。
</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puedo usar un traductor para explicarme?</span></div><div><small>Romaji</small><span>Honyaku apuri o tsukatte setsumei shite mo ii desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">
翻訳アプリを使って説明してもいいですか？
</span></span></div></div></li>

</ul>


<p>
Si no puedes comunicarte bien en japonés, puedes utilizar cualquier traductor desde tu teléfono o dispositivo.
No es necesario instalar una aplicación. Puedes abrir un traductor directamente desde tu navegador y mostrar el texto al policía.
</p>


<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">
Traductor español → japonés (DeepL)
</a></p>

<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja" target="_blank">
Traductor español → japonés (Google)
</a></p>

<p>🟢 <a href="https://chat.openai.com" target="_blank">
ChatGPT (explicar o traducir una situación)
</a></p>


<h3>🗣️ Frases útiles para hablar con la policía</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Ayuda por favor</span></div><div><small>Romaji</small><span>Tasukete kudasai</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;color:#ff4d4d;">
助けてください
</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está la policía?</span></div><div><small>Romaji</small><span>Keisatsu wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">
警察はどこですか？
</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está el Koban?</span></div><div><small>Romaji</small><span>Koban wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">
交番はどこですか？
</span></span></div></div></li>

</ul>


<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
En Japón muchas personas entregan objetos perdidos a la policía o a oficinas de objetos perdidos.
</p>

<p>
Los objetos no siempre aparecen el mismo día. A veces primero se entregan en un <strong>Koban</strong> y luego se registran en el sistema central.
</p>

<p>
Si no aparece ese mismo día, vuelve a preguntar más adelante.
</p>

</div>


<hr style="margin-top:35px;border:none;border-top:1px solid #333;">


<p>
🙏Si esta información te fue útil, puedes:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:15px">

<button onclick="compartirPagina({title:'Ayuda Inmediata en Japón',url:window.location.href})"
style="padding:8px 14px;border-radius:6px;border:1px solid #444;background:#1e1e1e;color:#ddd;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="padding:8px 14px;border-radius:6px;border:1px solid #444;background:#1e1e1e;color:#ddd;">
• Guardar
</button>

<button onclick="irAApoyo()" style="padding:8px 14px;border-radius:6px;border:1px solid #444;background:#1e1e1e;color:#fff;">
  ❤️ Apoyar
</button>
<div id="guardar-pagina" style="display:none;margin-top:18px;padding:12px;border-radius:8px;background:#1c1c1c;border:1px solid #333;color:#ddd">

<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>En iPhone / iPad:</b><br>
Pulsa el botón compartir del navegador y elige <b>"Añadir a favoritos"</b> o <b>"Añadir a pantalla de inicio"</b>.
</p>

<p><b>En Android:</b><br>
Pulsa el menú del navegador (⋮) y selecciona <b>"Añadir a favoritos"</b> o <b>"Añadir a pantalla de inicio"</b>.
</p>

<p><b>En computadora:</b><br>
Pulsa la estrella ⭐ del navegador o presiona <b>Ctrl + D</b>.
</p>

</div>

</div>

<p style="font-size:12px;color:#777;margin-top:8px">
También es posible colaborar utilizando tarjeta de crédito o débito a través de estas plataformas.
</p>

</div>

</div>

<div style="margin-top:30px;display:flex;gap:10px;flex-wrap:wrap">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="padding:10px 14px;border-radius:8px;border:none;background:#2ecc71;color:white;font-weight:bold;">
⬅ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="padding:10px 14px;border-radius:8px;border:none;background:#3498db;color:white;font-weight:bold;">
⬆️ Volver al inicio
</button>

</div>
`,
transporte: `
<h2 id="transporte">🚄 Transporte en Japón</h2>

<p><strong>En Japón el transporte es muy puntual y organizado, pero al principio puede confundir.</strong></p>

<p>Si no sabes cómo moverte, aquí encontrarás orientación práctica para tren, metro, shinkansen, taxi, bus y bicicleta.</p>

<p><strong>Importante:</strong> muchas veces la forma más fácil es usar Google Maps y una tarjeta IC como <strong>Suica</strong> o <strong>Pasmo</strong>.</p>

  <Img src="Img/transporte.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="transporte en Japón">


<p><strong>Si necesitas moverte y no sabes qué hacer, presiona una situación:</strong></p>

<section class="aij-ampliacion"><h3>🚌 Cómo moverte paso a paso</h3>
<details class="subtema-card aij-practica-ampliada"><summary>🚌 Autobús de barrio y estación</summary><div class="subtema-content"><img loading="lazy" decoding="async" src="Img/Bus.webp" alt="Autobús en Japón" style="width:100%;max-width:440px;height:auto;border-radius:12px;"><p>Busca la parada / バス停 (basutei) cerca de casa u hotel. Confirma el destino y el sentido en el poste o en el horario; los recorridos y la frecuencia cambian según la zona. No todas las calles tienen servicio.</p><ol><li>Comprueba si se sube delante o detrás y si se paga al subir o al bajar.</li><li>Si el bus usa tarifa por distancia, toma el boleto numerado o acerca la IC al lector indicado.</li><li>Pulsa el botón de parada cuando anuncien tu parada. Paga según el visor o toca el lector cuando corresponda.</li></ol><p>Algunos buses no aceptan IC. Lleva monedas o consulta el método de pago antes de subir. Para el último servicio, revisa al operador local.</p><p class="aij-guia-fuentes"><a href="https://www.japan.travel/es/guide/how-to-travel-by-train-and-bus-in-japan/" target="_blank" rel="noopener noreferrer">Guía de tren y autobús · JNTO ↗</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>💳 Comprar, recargar y devolver tarjetas IC</summary><div class="subtema-content"><p>En estaciones participantes, busca la máquina de billetes / 券売機 (kenbaiki) o la ventanilla. Elige la tarjeta, revisa el depósito si lo hay y añade saldo. Para recargar, utiliza una máquina compatible y comprueba el saldo mostrado.</p><p>En tren y metro toca el lector al entrar y salir. Si sale una luz roja, consulta al personal. No todas las líneas aceptan IC; los suplementos y reservas pueden requerir otro billete. Para devolver una tarjeta normal, consulta al emisor las condiciones y posibles cargos. Las tarjetas turísticas tienen reglas distintas.</p><p><strong>TOURIST PASMO:</strong> para visitantes internacionales, se vende en puntos indicados de Haneda y Narita; su validez es de 28 días y no se reembolsa el saldo por desistimiento. Revisa puntos de venta y condiciones oficiales antes de ir.</p><p class="aij-guia-fuentes"><a href="https://www.pasmo.co.jp/en/use/" target="_blank" rel="noopener noreferrer">PASMO normal ↗</a> · <a href="https://www.pasmo.co.jp/en/tourist-pasmo/" target="_blank" rel="noopener noreferrer">TOURIST PASMO ↗</a> · <a href="https://www.jreast.co.jp/en/multi/welcomesuica/purchase.html" target="_blank" rel="noopener noreferrer">Welcome Suica ↗</a> · <a href="https://www.japan.travel/es/plan/ic-card/" target="_blank" rel="noopener noreferrer">Guía IC · JNTO ↗</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🚕 Taxi, tren y trayectos largos</summary><div class="subtema-content"><p>Para un taxi, muestra la dirección en japonés y confirma si necesitas reserva. En la estación, comprueba la línea, el andén y si el servicio es local o rápido. En shinkansen y buses de larga distancia revisa si necesitas billete o asiento reservado aparte.</p><p class="aij-guia-fuentes"><a href="#ayuda-alojamiento">Cómo llegar al alojamiento</a> · <a href="https://www.japan.travel/es/guide/how-to-travel-by-train-and-bus-in-japan/" target="_blank" rel="noopener noreferrer">Guía oficial de transporte ↗</a></p></div></details>
</section>
<div class="subtemas-box">

<details class="subtema-card">
<summary>🚖 Necesito tomar un taxi</summary>
<div class="subtema-content">

  <Img src="Img/taxi.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" taxi en Japón">


<p><strong>Qué hacer:</strong></p>
<ol>
<li>Busca una parada de taxi o taxis con luz disponible.</li>
<li>Si puedes, muestra la dirección en japonés.</li>
<li>Entra y dile al conductor a dónde vas.</li>
<li>No intentes abrir la puerta trasera: muchas veces se abre sola.</li>
</ol>

<p><strong>Dónde tomar:</strong></p>
<ul>
<li>Paradas oficiales de taxi</li>
<li>Estaciones grandes</li>
<li>Aeropuertos</li>
<li>Hoteles</li>
</ul>

<p><strong>Importante:</strong></p>
<ul>
<li>No se deja propina.</li>
<li>Es cómodo, pero más caro que tren o bus.</li>
<li>De noche puede costar bastante más.</li>
</ul>

<p><strong>Frases útiles:</strong></p>
<p>ここに行ってください<br>Koko ni itte kudasai<br>Lléveme a este lugar</p>

<p>このホテルまでお願いします<br>Kono hoteru made onegaishimasu<br>Por favor, hasta este hotel</p>

</div>
</details>

<details class="subtema-card">
<summary>🚆 No entiendo el tren o el metro</summary>
<div class="subtema-content"><details id="art-estacion" class="aij-video-art"><summary>Qué hacer si te pierdes en una estación</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Qué hacer si te pierdes en una estación</h3><p>Si te pierdes, no sigas avanzando al azar. Identifica el nombre de la estación, línea, dirección y número de andén. Enseña tu destino al personal.</p><p>Pregunta: すみません、ここへ行きたいです (Sumimasen, koko e ikitai desu): disculpe, quiero ir aquí.</p><p><a style="color:#ffffff" href="https://www.japan.travel/en/guide/how-to-travel-by-train-and-bus-in-japan/" target="_blank" rel="noopener noreferrer">Fuente oficial y más información</a></p><p><a style="color:#ffffff" href="https://www.youtube.com/watch?v=EbrwKr2Qvxc" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-estacion">← Videoteca</a></p></div></details><details id="art-ic" class="aij-video-art"><summary>Tarjetas IC y la luz roja</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Tarjetas IC y la luz roja</h3><p>Suica, PASMO e ICOCA son tarjetas recargables de transporte compatibles con numerosas redes. Toca al entrar y al salir cuando el sistema lo requiera. Si la barrera muestra una luz roja, detente y consulta al personal: puede faltar saldo o haber un registro pendiente.</p><p>Recarga en máquinas compatibles. No todas las rutas aceptan tarjeta IC ni cubren suplementos de trenes especiales.</p><p><a style="color:#ffffff" href="https://www.japan.travel/en/plan/ic-card/" target="_blank" rel="noopener noreferrer">Fuente oficial y más información</a></p><p><a style="color:#ffffff" href="https://www.youtube.com/watch?v=9OC7oR_DWTg" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-ic">← Videoteca</a></p></div></details>

  <Img src="Img/tren.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="tren en Japón">


<p><strong>Qué hacer:</strong></p>
<ol>
<li>Abre Google Maps.</li>
<li>Escribe tu destino.</li>
<li>Revisa línea, plataforma y horario.</li>
<li>Sigue los colores, números y carteles en la estación.</li>
</ol>

<p><strong>Cómo usar:</strong></p>
<ul>
<li>Entra a la estación.</li>
<li>Toca con tu tarjeta IC al entrar.</li>
<li>Sigue la línea correcta.</li>
<li>Al salir, vuelve a tocar la tarjeta.</li>
</ul>

<p><strong>Importante:</strong></p>
<ul>
<li>Tren y metro son muy puntuales.</li>
<li>No hables fuerte ni hagas ruido.</li>
<li>Muchas estaciones tienen nombres en inglés.</li>
</ul>

<p><strong>Frases útiles:</strong></p>
<p>この駅はどこですか<br>Kono eki wa doko desu ka<br>¿Dónde está esta estación?</p>

<p>この電車は〇〇に行きますか<br>Kono densha wa 〇〇 ni ikimasu ka<br>¿Este tren va a 〇〇?</p>

</div>
</details>

<details class="subtema-card">
<summary>🎫 Cómo comprar ticket</summary>
<div class="subtema-content">

  <Img src="Img/boleto.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="boleto en Japón">


<p><strong>Qué hacer:</strong></p>
<ol>
<li>Busca una máquina de tickets en la estación.</li>
<li>Cambia el idioma a inglés si está disponible.</li>
<li>Selecciona destino o tarifa.</li>
<li>Paga con efectivo o tarjeta si la máquina lo permite.</li>
<li>Guarda el ticket hasta salir.</li>
</ol>

<p><strong>Consejo:</strong></p>
<p>Si vas a usar transporte varias veces, es mucho más fácil comprar una <strong>Suica / Pasmo</strong> que sacar ticket cada vez.</p>

<p><strong>Frases útiles:</strong></p>
<p>切符を買いたいです<br>Kippu o kaitai desu<br>Quiero comprar un ticket</p>

<p>英語はありますか<br>Eigo wa arimasu ka<br>¿Hay inglés?</p>

</div>
</details>

<details class="subtema-card">
<summary>🚄 Cómo usar Shinkansen</summary>
<div class="subtema-content">

  <Img src="Img/shinkansen.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="shinkansen en Japón">


<p><strong>Qué hacer:</strong></p>
<ol>
<li>Ve a una estación JR grande.</li>
<li>Busca la zona de Shinkansen.</li>
<li>Compra ticket en máquina o ventanilla JR.</li>
<li>Revisa tu andén y tu vagón.</li>
<li>Llega con tiempo porque sale puntual.</li>
</ol>

<p><strong>Asiento:</strong></p>
<ul>
<li><strong>自由席</strong> = sin reserva, más barato</li>
<li><strong>指定席</strong> = asiento reservado</li>
</ul>

<p><strong>Equipaje:</strong></p>
<ul>
<li>Maletas pequeñas suelen ir contigo.</li>
<li>Maletas grandes pueden requerir asiento con espacio para equipaje.</li>
</ul>

<p><strong>Consejo:</strong></p>
<p>Para viajes largos entre ciudades, el Shinkansen es la opción más rápida y cómoda.</p>

<p><strong>Frases útiles:</strong></p>
<p>指定席をお願いします<br>Shiteiseki o onegaishimasu<br>Quiero asiento reservado</p>

<p>自由席はどこですか<br>Jiyuuseki wa doko desu ka<br>¿Dónde está la zona de asientos no reservados?</p>

</div>
</details>

<details class="subtema-card">
<summary>🧳 Viajo con equipaje</summary>
<div class="subtema-content">

  <Img src="Img/equipaje.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="equipaje en Japón">


<p><strong>Qué hacer:</strong></p>
<ul>
<li>En tren normal, lleva tu maleta sin bloquear el paso.</li>
<li>En Shinkansen, revisa si tu maleta necesita espacio especial.</li>
<li>En estaciones grandes puedes usar lockers.</li>
<li>Si es mucho equipaje, a veces conviene taxi.</li>
</ul>

<p><strong>Consejo:</strong></p>
<p>Si llevas varias maletas o maletas grandes, evita horas punta.</p>

<p><strong>Frases útiles:</strong></p>
<p>コインロッカーはどこですか<br>Koin rokkā wa doko desu ka<br>¿Dónde están los lockers?</p>

<p>大きい荷物があります<br>Ōkii nimotsu ga arimasu<br>Tengo equipaje grande</p>

</div>
</details>

<details class="subtema-card">
<summary>🚌 Cómo usar el bus</summary>
<div class="subtema-content">

  <Img src="Img/Bus.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="bus en Japón">


<p><strong>Qué hacer:</strong></p>
<ol>
<li>Sube por donde indique el bus (muchas veces por atrás).</li>
<li>Toma número o usa tu tarjeta IC.</li>
<li>Presiona el botón antes de tu parada.</li>
<li>Baja por delante y paga al salir, si ese sistema aplica.</li>
</ol>

<p><strong>Consejo:</strong></p>
<p>En algunas ciudades el sistema cambia, pero normalmente está indicado dentro del bus.</p>

<p><strong>Frases útiles:</strong></p>
<p>このバスは〇〇に行きますか<br>Kono basu wa 〇〇 ni ikimasu ka<br>¿Este bus va a 〇〇?</p>

<p>ここで降ります<br>Koko de orimasu<br>Bajo aquí</p>

</div>
</details>

<details class="subtema-card">
<summary>🚲 Alquilar bicicleta</summary>
<div class="subtema-content">

  <Img src="Img/bicicletas y monopatines.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="bicicleta y monopatines en Japón">


<p><strong>Dónde alquilar:</strong></p>
<ul>
<li>Estaciones de tren</li>
<li>Tiendas de alquiler</li>
<li>Estaciones automáticas con app</li>
</ul>

<p><strong>Qué hacer:</strong></p>
<ol>
<li>Busca una estación o tienda de alquiler.</li>
<li>Regístrate si hace falta.</li>
<li>Escanea el código o pide la bici.</li>
<li>Revisa dónde debes devolverla.</li>
</ol>

<p><strong>Precio aproximado:</strong></p>
<ul>
<li>¥100–¥300 por 30 minutos</li>
<li>¥1000–¥2000 por día completo</li>
</ul>

<p><strong>Importante:</strong></p>
<ul>
<li>No la dejes en cualquier sitio.</li>
<li>Devuélvela en una estación oficial.</li>
<li>Respeta señales y zonas de estacionamiento.</li>
</ul>

<p><strong>Frases útiles:</strong></p>
<p>自転車を借りたいです<br>Jitensha o karitai desu<br>Quiero alquilar una bicicleta</p>

<p>どこで返しますか<br>Doko de kaeshimasu ka<br>¿Dónde la devuelvo?</p>

</div>
</details>

</div>

<h3>🌐 Si tienes dificultad con el idioma:</h3>

<p>Si no puedes comunicarte bien en japonés, puedes utilizar cualquier traductor desde tu teléfono o dispositivo. No es necesario instalar una aplicación. Puedes abrir un traductor directamente desde tu navegador y mostrar el texto.</p>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>
<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja" target="_blank">Traductor español → japonés (Google)</a></p>
<p>🟢 <a href="https://chat.openai.com/" target="_blank">ChatGPT (explicar o traducir una situación)</a></p>

<h3>🗣️ Frases útiles para transporte</h3>

<ul class="aij-idioma-lista">
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está esta estación?</span></div><div><small>Romaji</small><span>Kono eki wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">この駅はどこですか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero comprar un ticket</span></div><div><small>Romaji</small><span>Kippu o kaitai desu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">切符を買いたいです</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Este tren va a 〇〇?</span></div><div><small>Romaji</small><span>Kono densha wa 〇〇 ni ikimasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">この電車は〇〇に行きますか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Lléveme a este lugar</span></div><div><small>Romaji</small><span>Koko ni itte kudasai</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">ここに行ってください</span></span></div></div></li>
</ul>

<div style="
border:3px solid #f5c542;
border-radius:16px;
padding:18px;
margin-top:25px;
background:linear-gradient(145deg,#1a1a1a,#000);
box-shadow:0 0 12px rgba(245,197,66,0.4);
">
<h3 style="color:#f5c542;font-size:20px;margin-bottom:10px;">💡 Consejo importante</h3>
<p style="line-height:1.6;">
Compra una tarjeta IC (<strong>Suica / Pasmo</strong>). Te permite usar casi todo el transporte sin comprar tickets cada vez.
</p>
<p style="line-height:1.6;">
Si llevas maletas grandes o viajas muy cansado, a veces un taxi puede ser mejor que cambiar muchas líneas.
</p>
</div>

<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬅ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆️ Volver al inicio
</button>

</div>
`,
alojamiento: `
<h2 id="alojamiento">🏨 Alojamiento en Japón</h2>
<Img src="Img/alojamiento s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="alojamiento s">
<p><strong>En Japón hay muchas opciones para dormir según tu presupuesto.</strong></p>

<p>Desde hoteles normales hasta cápsula, cafés internet o alquileres por días.</p>

<p>
✔ Hoteles: cómodos y limpios (¥6,000 – ¥15,000)<br>
✔ Cápsula: económicos y prácticos (¥2,500 – ¥6,000)<br>
✔ Airbnb / departamentos: más espacio<br>
✔ Internet café: opción básica para pasar la noche
</p>

<p>👉 El servicio en Japón suele ser muy limpio, puntual y respetuoso.</p>

<div style="display:flex; gap:10px; overflow-x:auto; margin:10px 0;">
</div>
<div style="
margin:20px 0;
padding:14px;
border-radius:12px;
background:#111;
border:1px solid #333;
">

<p style="font-weight:bold;">🔎 Buscar alojamiento ahora</p>

<a href="https://www.google.com/maps/search/hotel/" target="_blank"
style="
display:block;
margin-top:10px;
padding:12px;
border-radius:10px;
background:#2ecc71;
color:white;
text-decoration:none;
text-align:center;
font-weight:bold;
">
🗺️ Ver hoteles en Google Maps
</a>

<a href="https://www.google.com/search?q=hotel+cerca+de+mi" target="_blank"
style="
display:block;
margin-top:10px;
padding:12px;
border-radius:10px;
background:#3498db;
color:white;
text-decoration:none;
text-align:center;
font-weight:bold;
">
📍 Buscar hotel cerca de mí
</a>

<a href="https://www.booking.com/" target="_blank"
style="
display:block;
margin-top:10px;
padding:12px;
border-radius:10px;
background:#9b59b6;
color:white;
text-decoration:none;
text-align:center;
font-weight:bold;
">
🛏️ Ver precios y reservar
</a>

</div>
<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<section class="aij-ampliacion"><h3>🏨 Elegir y llegar al alojamiento</h3>
<details class="subtema-card aij-practica-ampliada"><summary>🏠 Hotel, ryokan o Airbnb</summary><div class="subtema-content"><img loading="lazy" decoding="async" src="Img/Airbnb.webp" alt="Alojamiento en apartamento" style="width:100%;max-width:440px;height:auto;border-radius:12px;"><p>Para una estancia corta compara ubicación, precio total, cancelación, horarios de entrada y salida y acceso desde la estación. En un apartamento o minpaku revisa las instrucciones de entrada, normas de basura y contacto del anfitrión. Comprueba que el alojamiento esté autorizado según las reglas locales.</p><p class="aij-guia-fuentes"><a href="reservas.html">Comparar reservas disponibles</a> · <a href="https://www.mlit.go.jp/kankocho/minpaku/overview/minpaku/index_en.html" target="_blank" rel="noopener noreferrer">Alojamiento privado · guía oficial ↗</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🏡 Si vas a vivir en Japón</summary><div class="subtema-content"><p>Un alquiler residencial es distinto de un hotel. Antes de firmar, revisa duración, gastos iniciales, alquiler, garantías, gastos comunes y condiciones de salida. Confirma si admite registro de domicilio y pregunta al ayuntamiento por los trámites de residencia.</p><p class="aij-guia-fuentes"><a href="#ayuda-tramites">Trámites de residencia</a> · <a href="vida-tramites.html">Guía de trámites</a> · <a href="https://www.moj.go.jp/isa/support/guidance/index.html?hl=en" target="_blank" rel="noopener noreferrer">Orientación oficial ↗</a></p></div></details>
</section>
<div class="subtemas-box">

<details class="subtema-card">
  <summary>🏨 Cómo funcionan los hoteles</summary>
  <div class="subtema-content">
  <Img src="Img/hoteles s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="hoteles s">
    <p><strong>Qué esperar:</strong></p>
    <ol>
      <li>Check-in normalmente desde la tarde.</li>
      <li>Check-out normalmente por la mañana.</li>
      <li>Las habitaciones suelen ser pequeñas, limpias y bien organizadas.</li>
      <li>Muchos hoteles incluyen toallas, jabón, shampoo, piyama o bata.</li>
    </ol>

    <p><strong>Frases útiles:</strong></p>
    <p>チェックインお願いします<br>Check-in onegaishimasu<br>Quiero hacer check-in</p>
  </div>
</details>

<details class="subtema-card">
  <summary>🛏️ Hoteles cápsula</summary>
  <div class="subtema-content">
  <Img src="Img/capsula s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="capsula s">
    <p><strong>Qué saber:</strong></p>
    <ol>
      <li>Son espacios pequeños e individuales para dormir.</li>
      <li>Los baños y duchas suelen ser compartidos.</li>
      <li>Son prácticos para una o pocas noches.</li>
      <li>No son la mejor opción si llevas mucho equipaje.</li>
    </ol>

    <p><strong>Precio aproximado:</strong></p>
    <p>¥2,500 – ¥6,000 por noche</p>
  </div>
</details>

<details class="subtema-card">
  <summary>🏠 Airbnb / departamentos</summary>
  <div class="subtema-content">
  <Img src="Img/Airbnb.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="Airbnb">
    <p><strong>Qué saber:</strong></p>
    <ol>
      <li>Ofrecen más espacio y más privacidad.</li>
      <li>Pueden ser útiles para familias o grupos.</li>
      <li>El check-in muchas veces es automático.</li>
      <li>Debes revisar bien reglas, dirección y horario de entrada.</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>Guarda bien las instrucciones de entrada y el código si lo hay.</p>
  </div>
</details>

<details class="subtema-card">
  <summary>💻 Internet café (para dormir)</summary>
  <div class="subtema-content">
  <Img src="Img/cafe internet s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="cafe internet s">
    <p><strong>Qué es:</strong></p>
    <ol>
      <li>Son lugares con cabinas privadas o semi privadas.</li>
      <li>Suelen tener internet, bebidas y a veces ducha.</li>
      <li>Sirven para pasar la noche si no tienes otra opción.</li>
      <li>Son útiles si perdiste el último tren.</li>
    </ol>

    <p><strong>Precio aproximado:</strong></p>
    <p>¥1,500 – ¥3,500 según horas y servicios</p>
  </div>
</details>

<details class="subtema-card">
  <summary>📍 Cómo llegar a mi hotel</summary>
  <div class="subtema-content">
    <Img src="Img/como llegar hotel s.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="como llegar hotel s">
  
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Usa Google Maps.</li>
      <li>Guarda la dirección exacta en japonés.</li>
      <li>Si te pierdes, muestra la dirección en una estación o taxi.</li>
    </ol>

    <p><strong>Frase útil:</strong></p>
    <p>このホテルに行きたいです<br>Kono hoteru ni ikitai desu<br>Quiero ir a este hotel</p>
  </div>
</details>

<details class="subtema-card">
  <summary>🗣️ No hablo japonés</summary>
  <div class="subtema-content">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Muestra tu reserva.</li>
      <li>Usa traductor en el celular.</li>
      <li>Habla con frases cortas y claras.</li>
    </ol>
  </div>
</details>

</div>

<h3>🌍 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Tengo una reserva</span></div><div><small>Romaji</small><span>Yoyaku ga arimasu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">予約があります</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está mi habitación?</span></div><div><small>Romaji</small><span>Heya wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">部屋はどこですか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puedo usar un traductor para explicarme?</span></div><div><small>Romaji</small><span>Honyaku apuri o tsukatte setsumei shite mo ii desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">翻訳アプリを使って説明してもいいですか？</span></span></div></div></li>

</ul>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>
<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja&op=translate" target="_blank">Traductor español → japonés (Google)</a></p>
<p>🟢 <a href="https://chat.openai.com/" target="_blank">ChatGPT (explicar o traducir una situación)</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero hacer check-in</span></div><div><small>Romaji</small><span>Check-in onegaishimasu</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">チェックインお願いします</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿A qué hora es el check-out?</span></div><div><small>Romaji</small><span>Check-out wa nanji desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">チェックアウトは何時ですか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Pueden guardar mi equipaje?</span></div><div><small>Romaji</small><span>Nimotsu o azukatte moraemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:26px;font-weight:bold;">荷物を預かってもらえますか？</span></span></div></div></li>

</ul>

<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">
<h3 style="color:#f5c542;">💡 Consejo importante</h3>
<p>
Reserva con anticipación en temporadas altas (sakura, otoño, feriados).
</p>
</div>
<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬅ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆️ Volver al inicio
</button>

</div>
`,
dinero: `
<h2 id="dinero">💴 Dinero y pagos en Japón</h2>
<Img src="Img/dinero.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="dinero en japon">
<p><strong>En Japón el efectivo sigue siendo muy importante.</strong></p>

<p>Muchos lugares aceptan tarjeta, pero todavía hay tiendas, restaurantes, máquinas y servicios donde es más seguro pagar en efectivo.</p>

<p><strong>Importante:</strong> no todos los ATM aceptan tarjetas extranjeras, y muchos pagos QR requieren cuenta japonesa.</p>

<p><strong>Si necesitas dinero, cambio o pagos, aquí encontrarás opciones útiles:</strong></p>

<div class="subtemas-box">

<details class="subtema-card">
  <summary>🏧 Necesito sacar dinero en ATM</summary>
  <div class="subtema-content">
<Img src="Img/atm .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="atm en japon">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Busca ATM en konbini, estaciones o zonas comerciales.</li>
      <li>Prueba primero en 7-Eleven, Lawson o FamilyMart.</li>
      <li>Selecciona idioma si está disponible.</li>
      <li>Verifica comisión antes de confirmar.</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>No todos los cajeros aceptan tarjetas extranjeras. Si uno falla, prueba otro.</p>

    <p><strong>Búsqueda útil:</strong></p>
    <p>
      <a href="https://www.google.com/maps/search/ATM/" target="_blank">🏧 Ver ATM / cajeros en Google Maps</a><br>
      <a href="https://www.google.com/search?q=ATM+cerca+de+mi" target="_blank">📍 Buscar ATM cerca de mí</a>
    </p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏦 Necesito ir a un banco</summary>
  <div class="subtema-content">
<Img src="Img/banco.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="banco en japon">
    <p><strong>Qué saber:</strong></p>
    <ol>
      <li>Los bancos pueden servir para consultas, transferencias o algunos trámites.</li>
      <li>No todos los bancos hacen cambio directo de moneda para turistas.</li>
      <li>En algunos casos te pedirán pasaporte o datos de la cuenta.</li>
    </ol>

    <p><strong>Búsqueda útil:</strong></p>
    <p>
      <a href="https://www.google.com/maps/search/banco/" target="_blank">🏦 Ver bancos en Google Maps</a><br>
      <a href="https://www.google.com/search?q=banco+cerca+de+mi" target="_blank">📍 Buscar bancos cerca de mí</a>
    </p>

  </div>
</details>

<details class="subtema-card">
  <summary>💱 Quiero cambiar dinero</summary>
  <div class="subtema-content">
<Img src="Img/cambio moneda.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="cambio moneda en japon">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Busca una casa de cambio en aeropuerto o ciudad.</li>
      <li>Compara si la tasa te conviene.</li>
      <li>Ten tu pasaporte a mano si te lo piden.</li>
      <li>Cuenta el dinero antes de irte.</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>No en todos los bancos cambian moneda extranjera para visitantes.</p>

    <p><strong>Búsqueda útil:</strong></p>
    <p>
      <a href="https://www.google.com/maps/search/casa+de+cambio/" target="_blank">💱 Ver casas de cambio en Google Maps</a><br>
      <a href="https://www.google.com/search?q=casa+de+cambio+cerca+de+mi" target="_blank">📍 Buscar casa de cambio cerca de mí</a>
    </p>

  </div>
</details>

<details class="subtema-card">
  <summary>💸 Quiero enviar, depositar o transferir dinero</summary>
  <div class="subtema-content">
<Img src="Img/enviar recibir dinero.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="enviar recibir dinero en japon">
    <p><strong>Opciones comunes:</strong></p>
    <ul>
      <li>Transferencia bancaria</li>
      <li>Depósito en ATM o banco</li>
      <li>Servicios internacionales si envías o recibes desde fuera de Japón</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Verifica muy bien nombre, número de cuenta y monto antes de confirmar.</p>

    <p><strong>Frase útil:</strong></p>
    <p>振込したいです<br>Furikomi shitai desu<br>Quiero hacer una transferencia</p>

  </div>
</details>

<details class="subtema-card">
  <summary>💵 Quiero recibir o cobrar dinero</summary>
  <div class="subtema-content">
<Img src="Img/quiero recibir dinero.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="quiero recibir dibero en japon">
    <p><strong>Qué revisar:</strong></p>
    <ol>
      <li>Pregunta dónde se cobra o retira exactamente.</li>
      <li>Lleva pasaporte o documento si lo requieren.</li>
      <li>Confirma horario, comisión y monto.</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>Algunos servicios de cobro o retiro no funcionan igual para todos los países.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>💳 Mi tarjeta o pago no funciona</summary>
  <div class="subtema-content">
<Img src="Img/tarjeta no funciona.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="tatjeta no funciona en japon">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Prueba otro ATM o comercio.</li>
      <li>Pregunta si aceptan efectivo.</li>
      <li>Usa otra tarjeta si tienes.</li>
      <li>Busca un cajero o cambio cercano.</li>
    </ol>

    <p><strong>También debes saber:</strong></p>
    <ul>
      <li>PayPay es muy común en Japón</li>
      <li>También existen Rakuten Pay, d払い, au PAY, LINE Pay y otros</li>
      <li>Muchos pagos QR requieren cuenta japonesa</li>
      <li>Alipay puede aceptarse en algunos lugares turísticos</li>
    </ul>

  </div>
</details>

</div>

<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero sacar dinero.</span></div><div><small>Romaji</small><span>Okane o oroshitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">お金を下ろしたいです。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero cambiar dinero.</span></div><div><small>Romaji</small><span>Ryougae shitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">両替したいです。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puedo usar un traductor para explicarme?</span></div><div><small>Romaji</small><span>Honyaku apuri o tsukatte setsumei shite mo ii desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">翻訳アプリを使って説明してもいいですか？</span></span></div></div></li>

</ul>

<p>
Si no puedes comunicarte bien en japonés, puedes utilizar cualquier traductor desde tu teléfono o dispositivo.
No es necesario instalar una aplicación. Puedes abrir un traductor directamente desde tu navegador y mostrar el texto al personal.
</p>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>

<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja&op=translate" target="_blank">Traductor español → japonés (Google)</a></p>

<p>🟢 <a href="https://chat.openai.com" target="_blank">ChatGPT (explicar o traducir una situación)</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está el ATM?</span></div><div><small>Romaji</small><span>ATM wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">ATMはどこですか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Aceptan tarjeta?</span></div><div><small>Romaji</small><span>Kaado wa tsukaemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">カードは使えますか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero depositar dinero.</span></div><div><small>Romaji</small><span>Okane o nyuukin shitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">お金を入金したいです。</span></span></div></div></li>

</ul>

<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
En Japón conviene llevar siempre algo de efectivo. No todos los lugares aceptan tarjeta, QR o pagos extranjeros.
</p>

</div>
<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬅ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆️ Volver al inicio
</button>

</div>
`,
    vida: `
<h2 id="vida">🏨 Vida diaria en Japón</h2>

<p>En Japón hay muchas cosas cotidianas que pueden ser diferentes si es tu primera vez. Aquí tienes lo esencial para moverte sin problemas.</p>
<Img src="Img/vida diaria.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="vida diaria en japon">

<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<section class="aij-ampliacion"><h3>🏠 Orientación para vivir en Japón</h3>
<details class="subtema-card aij-practica-ampliada"><summary>📄 Trámites y servicios</summary><div class="subtema-content"><p>Consulta la guía de documentos, registro de domicilio, certificados, impuestos y servicios cotidianos. Los requisitos cambian según municipio y situación.</p><p class="aij-guia-fuentes"><a href="#ayuda-tramites">Trámites completos</a> · <a href="#ayuda-servicios">Servicios</a> · <a href="vida-tramites.html">Vida y trámites</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🏡 Vivienda y seguros</summary><div class="subtema-content"><img loading="lazy" decoding="async" src="Img/direccion.webp" alt="Registro de domicilio" style="width:100%;max-width:440px;height:auto;border-radius:12px;"><p>Para alquilar una vivienda, compara coste mensual, gastos iniciales, condiciones de contrato y acceso al transporte. Pregunta qué seguro exige el contrato y qué cobertura tienes. Para seguro de salud, consulta el sistema correspondiente a tu situación.</p><p class="aij-guia-fuentes"><a href="#ayuda-alojamiento">Alojamiento y vivienda</a> · <a href="seguros.html">Guía de seguros</a> · <a href="#ayuda-tramites">Seguro de salud y trámites</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>💼 Trabajo y empleo</summary><div class="subtema-content"><p>Consulta la guía de empleo, contratos y documentos laborales. Si eres residente extranjero, verifica que tu estatus permita la actividad antes de aceptar un trabajo y consulta a la autoridad competente si hay dudas.</p><p class="aij-guia-fuentes"><a href="trabajo.html">Trabajo y empleo en Japón</a> · <a href="#ayuda-tramites">Documentos y certificados</a></p></div></details>
<details class="subtema-card aij-practica-ampliada"><summary>🚓 Policía y tarjetas IC en la vida diaria</summary><div class="subtema-content"><p>Para consultas no urgentes puedes acudir a un kōban; ante peligro inmediato llama al 110. Para el trayecto al trabajo o estudios, revisa si conviene una tarjeta IC o un abono de la ruta habitual. Consulta si tu bus o tren acepta la tarjeta y qué condiciones tiene el abono.</p><p class="aij-guia-fuentes"><a href="#ayuda-policia">Guía completa de Policía</a> · <a href="#ayuda-transporte">Transporte y tarjetas IC</a> · <a href="https://www.pasmo.co.jp/en/use/" target="_blank" rel="noopener noreferrer">PASMO · condiciones ↗</a></p></div></details>
</section>
<div class="subtemas-box">
<details class="subtema-card"><summary>💴 Impuestos y declaraciones</summary><div class="subtema-content"><p>Shiminzei, Jūminzei, Shotokuzei, propiedad, Kakutei Shinkoku, Nenmatsu Chōsei, deducciones y devoluciones.</p><p><a href="vida-tramites.html#impuestos">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>
<details class="subtema-card"><summary>🏛️ Certificados municipales</summary><div class="subtema-content"><p>Jūminhyō, Kazei, Nōzei, Inkan, certificados de ingresos y más.</p><p><a href="vida-tramites.html#certificados">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>
<details class="subtema-card"><summary>💼 Documentos laborales y desempleo</summary><div class="subtema-content"><p>Certificados de trabajo y cese, Rishokuhyō, Gensen y nóminas.</p><p><a href="vida-tramites.html#documentos-trabajo">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>
<details class="subtema-card"><summary>🏥 Beneficios médicos y devoluciones</summary><div class="subtema-content"><p>Operaciones, gastos elevados, deducción médica, incapacidad, maternidad y ayudas municipales.</p><p><a href="vida-tramites.html#prestaciones-medicas">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>
<details class="subtema-card"><summary>🤝 Ayudas sociales y familiares</summary><div class="subtema-content"><p>Seikatsu Hogo, asistencia de alquiler, hijos, escuela y reducción de cuotas.</p><p><a href="vida-tramites.html#ayudas-sociales">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>
<details class="subtema-card"><summary>🚘 Licencia de conducir y convenios internacionales</summary><div class="subtema-content"><p>Obtener licencia japonesa, canje, permiso internacional y países reconocidos.</p><p><a href="vida-tramites.html#licencias">📖 Consultar requisitos, documentos, costos y trámites</a></p></div></details>


<details class="subtema-card">
  <summary>🏪 Konbini (tiendas 24h)</summary>
  <div class="subtema-content"><details id="art-konbini" class="aij-video-art"><summary>Servicios del konbini</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Servicios del konbini</h3><p>Además de alimentos y bebidas, muchos konbini tienen cajeros, impresión y pago de determinadas facturas. No todos ofrecen los mismos servicios ni permanecen abiertos 24 horas.</p><p>Para pedir algo aprende これをください (kore o kudasai): esto, por favor. <a style='color:#ffffff' href='japones.html#leccion-01-konbini'>Ver lección de japonés</a>.</p><p><a style="color:#ffffff" href="https://www.youtube.com/watch?v=iYgTJGGGO7s" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-konbini">← Videoteca</a></p></div></details>
<Img src="Img/konbini.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="konnini en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Comprar comida, bebidas y productos básicos</li>
      <li>Retirar dinero en ATM</li>
      <li>Pagar algunos servicios</li>
      <li>Usar baño en algunos casos</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Son muy útiles y están por todas partes.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🛒 Supermercados y descuentos</summary>
  <div class="subtema-content"><details id="art-supermercados" class="aij-video-art"><summary>Descuentos en supermercados</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Descuentos en supermercados</h3><p>Busca 値引き (rebaja), 割引 (descuento) y 半額 (mitad de precio). Por ejemplo, 20%引 indica un 20 % menos. Las horas y descuentos dependen de cada tienda.</p><p>Comprueba el precio final y la fecha de consumo antes de comprar.</p><p>El vídeo no está disponible públicamente. <a style="color:#ffffff" href="videoteca.html#video-supermercados">Consultar la ficha en la Videoteca</a></p></div></details>
<Img src="Img/supermercados .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="supermercados en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>Los precios suelen ser más bajos que en konbini</li>
      <li>Antes del cierre hay descuentos en comida preparada</li>
      <li>Busca etiquetas con rebajas</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Es una de las mejores formas de ahorrar dinero.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🍱 Dónde comer barato</summary>
  <div class="subtema-content"><details id="art-comida" class="aij-video-art"><summary>Comer barato en Japón</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Comer barato en Japón</h3><p>Compara los bentō de supermercados, platos de arroz y fideos de cadenas económicas, y menús de almuerzo. Busca ランチ (ranchi, almuerzo) y evita comprar más comida de la que necesitas.</p><p>En productos preparados con descuento, comprueba siempre la fecha de consumo y conservación.</p><p>El vídeo no está disponible públicamente. <a style="color:#ffffff" href="videoteca.html#video-comida">Consultar la ficha en la Videoteca</a></p></div></details>
<Img src="Img/comer barato.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="comer barato en japon">
    <p><strong>Opciones:</strong></p>
    <ul>
      <li>Konbini</li>
      <li>Supermercados</li>
      <li>Cadenas económicas</li>
    </ul>

    <p><strong>Qué esperar:</strong></p>
    <p>Comida rápida, limpia y accesible.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🗑️ Basura y reciclaje</summary>
  <div class="subtema-content"><details id="art-basura" class="aij-video-art"><summary>Basura y reciclaje</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Basura y reciclaje</h3><p>Separa según las categorías de tu municipio: combustible, no combustible, botellas PET, latas y vidrio, entre otras. Consulta las bolsas autorizadas, días, horarios y lugar de recogida; no son uniformes en Japón.</p><p>Para objetos voluminosos puede ser necesaria una reserva y pago. Si eres turista, pregunta en tu alojamiento dónde depositar los residuos.</p><p><a style="color:#ffffff" href="https://www.youtube.com/watch?v=DFV2dek6dcA" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en YouTube</a> · <a style="color:#ffffff" href="videoteca.html#video-basura">← Videoteca</a></p></div></details>
<Img src="Img/basura.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="basura en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>La basura se separa por tipo</li>
      <li>No hay muchos basureros en la calle</li>
      <li>Debes llevar tu basura contigo</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Cada ciudad tiene reglas diferentes para la basura.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🚻 Baños públicos</summary>
  <div class="subtema-content">
<Img src="Img/banos publicos.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="banos publicos en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>Son gratuitos y muy limpios</li>
      <li>Muchos tienen funciones electrónicas</li>
      <li>Se encuentran en estaciones, konbini y parques</li>
    </ul>

  </div>
</details>

<details class="subtema-card">
  <summary>🧺 Lavandería</summary>
  <div class="subtema-content"><details id="art-lavanderia" class="aij-video-art"><summary>Lavanderías en Japón</summary><div class="aij-video-info" style="border:1px solid #648f83;border-radius:12px;padding:12px;margin:12px 0"><h3>Lavanderías en Japón</h3><p>Busca コインランドリー (coin laundry). Revisa si la máquina lava, seca o hace ambas cosas. Consulta la carga máxima, si incluye detergente y los métodos de pago; respeta el tiempo de uso.</p><p>Comprueba las etiquetas de tu ropa antes de secar y retírala al acabar.</p><p><a style="color:#ffffff" href="https://www.facebook.com/reel/1147008981194629/" target="_blank" rel="noopener noreferrer">▶ Ver nuestro vídeo en Facebook</a> · <a style="color:#ffffff" href="videoteca.html#video-lavanderia">← Videoteca</a></p></div></details>
<Img src="Img/lavanderia.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="lavanderia en japon">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Busca coin laundry</li>
      <li>Introduce monedas o IC card</li>
      <li>Selecciona lavado o secado</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>Algunas máquinas ya incluyen detergente.</p>

  </div>
</details>

</div>

<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>No hablo japonés.</span></div><div><small>Romaji</small><span>Nihongo ga hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">日本語が話せません。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está el baño?</span></div><div><small>Romaji</small><span>Toire wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">トイレはどこですか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Me puede ayudar?</span></div><div><small>Romaji</small><span>Tetsudatte moraemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">手伝ってもらえますか？</span></span></div></div></li>

</ul>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>

<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja&op=translate" target="_blank">Traductor español → japonés (Google)</a></p>

<p>🟢 <a href="https://chat.openai.com" target="_blank">ChatGPT</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero comprar esto.</span></div><div><small>Romaji</small><span>Kore o kaitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">これを買いたいです。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Aceptan tarjeta?</span></div><div><small>Romaji</small><span>Kaado wa tsukaemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">カードは使えますか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Gracias.</span></div><div><small>Romaji</small><span>Arigatou gozaimasu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">ありがとうございます。</span></span></div></div></li>

</ul>

<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
En Japón respeta las normas, mantén el orden y evita hacer ruido en espacios públicos.
</p>

</div>
<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p style="margin-bottom:14px;font-weight:bold;">
🙏 Si esta información te fue útil, puedes apoyar este proyecto:
</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón', url:window.location.href})"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
• Guardar
</button>

<button onclick="window.location.href='apoyo.html'"
style="flex:1;background:#20384a;color:#ffffff;padding:8px 0;font-size:14px;border:none;border-radius:6px;">
❤️ Apoyar
</button>

</div>

<div id="guardar-pagina" style="display:none;margin-top:14px;">
<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>iPhone / iPad:</b><br>
Pulsa el botón compartir y guarda la página.</p>

<p><b>Android:</b><br>
Abre el menú (⋮) y guarda la página.</p>

<p><b>PC:</b><br>
Presiona Ctrl + D o usa ⭐</p>
</div>

<div style="margin-top:30px;display:flex;gap:10px;">

<button onclick="document.getElementById('buscador').scrollIntoView({behavior:'smooth'})"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬅ Volver al buscador
</button>

<button onclick="document.getElementById('policia').scrollIntoView({behavior:'smooth'})"
style="flex:1;background:#25D366;color:white;padding:10px;border:none;border-radius:8px;">
⬆ Volver al tema
</button>

</div>
`,
tramites: `
<h2 id="tr">📄 Trámites y documentos en Japón</h2>
<Img src="Img/tramites.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="tramites en Japon">
<p>Si vives o permaneces en Japón, hay algunos trámites básicos que debes conocer para evitar problemas y poder realizar gestiones importantes.</p>


<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<div class="subtemas-box">

<details class="subtema-card">
  <summary>🪪 Tarjeta de residencia (Zairyu Card)</summary>
  <div class="subtema-content">
<Img src="Img/zairyu.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" zairyu en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>Se expide a residentes extranjeros de medio y largo plazo.</li>
      <li>Si tienes 16 años o más, debes llevarla contigo.</li>
      <li>Se entrega al ingresar al país o en inmigración, según el procedimiento.</li>
    </ul>

    <h3>🆕 Nuevas tarjetas de residencia desde el 14 de junio de 2026</h3>
    <p>Japón introdujo un nuevo diseño de la tarjeta de residencia (在留カード) y del certificado de residente permanente especial (特別永住者証明書). También ofrece una tarjeta integrada con las funciones de My Number (特定在留カード), cuya solicitud es voluntaria.</p>
    <p><strong>¿Debo cambiar mi tarjeta actual?</strong> No. Si sigue vigente, puedes continuar utilizándola hasta su vencimiento. No es obligatorio solicitar la tarjeta integrada.</p>
    <p><strong>¿Qué cambia para los residentes permanentes (永住者)?</strong></p>
    <ul>
      <li>Las nuevas tarjetas de personas de 18 años o más vencen en el décimo cumpleaños posterior a la expedición; en las renovaciones, el cálculo parte del vencimiento de la tarjeta anterior.</li>
      <li>Para menores de 18 años con residencia permanente, el plazo general es hasta el quinto cumpleaños posterior a la expedición, con reglas específicas para renovaciones.</li>
      <li>Este cambio no modifica por sí mismo el estatus de residencia permanente.</li>
      <li>Para quienes tienen un período de residencia limitado, la vigencia de la tarjeta ordinaria sigue vinculada al vencimiento de ese período, conforme a su situación.</li>
    </ul>
    <p><strong>Qué hacer:</strong> comprueba la fecha de vencimiento de tu tarjeta y consulta a Inmigración si deseas solicitar el nuevo formato o integrar My Number. No esperes a que caduque para renovarla.</p>
    <p><a href="https://www.moj.go.jp/isa/tokutei.html" target="_blank" rel="noopener noreferrer">🔗 Información oficial y preguntas frecuentes de Inmigración</a></p>
    <p><a href="https://www.moj.go.jp/isa/content/001472761.pdf" target="_blank" rel="noopener noreferrer">🔗 Comparación oficial de los diseños anteriores y nuevos (PDF)</a></p>
    <p><a href="vida-tramites.html#reponer-tarjeta-residencia">¿Perdiste la tarjeta de residencia? Cómo pedir otra</a></p>
    <p><a href="vida-tramites.html#renovar-residencia">Renovar el permiso de residencia: plazos, documentos y tarifas</a></p>
    <p><small>Información sobre el diseño de la tarjeta revisada el 18 de noviembre de 2026.</small></p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏠 Registrar dirección (Juminhyo)</summary>
  <div class="subtema-content">
<Img src="Img/direccion.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" direccion en japon">
    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Ir al ayuntamiento (city hall)</li>
      <li>Registrar tu dirección dentro de los 14 días</li>
      <li>Solicitar certificado si lo necesitas</li>
    </ol>

    <p><strong>Importante:</strong></p>
    <p>Es necesario para casi todos los trámites en Japón.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏥 Seguro de salud</summary>
  <div class="subtema-content">
<Img src="Img/segurosalud.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="segurosalud en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>Es obligatorio para residentes</li>
      <li>Paga aproximadamente el 30% del costo médico</li>
      <li>Puede ser seguro nacional o de empresa</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Sin seguro, la atención médica es muy costosa.</p>
    <p><a href="seguros.html">📖 Guía de Salud y seguros: cotizaciones, pensiones y trámites</a></p>

  </div>
</details>

<details class="subtema-card">
  <summary>💴 Impuestos básicos</summary>
  <div class="subtema-content">
<Img src="Img/impuestos .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" impuestos en japon">
    <p><strong>Qué saber:</strong></p>
    <ul>
      <li>Debes pagar impuestos si resides en Japón</li>
      <li>Incluye impuesto municipal y nacional</li>
      <li>Recibirás notificaciones o facturas</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Pagar a tiempo evita multas y problemas.</p><p><a href="vida-tramites.html#impuestos">📖 Guía de impuestos y declaraciones</a></p>

  </div>
</details>

<details class="subtema-card">
  <summary>📑 Certificados (Juminhyo, ingresos, etc.)</summary>
  <div class="subtema-content"><p><a href="vida-tramites.html#certificados">📖 Guía completa: requisitos y cómo tramitar</a></p>
<Img src="Img/certificados.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" zairyu en japon">
    <p><strong>Qué puedes obtener:</strong></p>
    <ul>
      <li>Certificado de residencia</li>
      <li>Certificado de ingresos o impuestos</li>
      <li>Otros documentos oficiales</li>
    </ul>

    <p><strong>Dónde:</strong></p>
    <p>En el ayuntamiento (city hall).</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🚗 Licencia de conducir (Menkyo)</summary>
  <div class="subtema-content"><p><a href="vida-tramites.html#licencias">📖 Guía completa: requisitos y cómo tramitar</a></p>
<Img src="Img/licencia .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" licencia en japon">
    <p><strong>Opciones:</strong></p>
    <ul>
      <li>Convertir licencia extranjera</li>
      <li>Obtener licencia japonesa</li>
    </ul>

    <p><strong>Qué hacer:</strong></p>
    <ol>
      <li>Ir al centro de licencias</li>
      <li>Presentar documentos</li>
      <li>Realizar examen si es necesario</li>
    </ol>

  </div>
</details>

</div>

<details class="subtema-card" id="tramites-frases">
  <summary>🗣️ Frases en japonés para hacer trámites</summary>
  <div class="subtema-content">
<h3>🌐 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito hacer un trámite.</span></div><div><small>Romaji</small><span>Tetsuzuki o shitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">手続きをしたいです。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>No hablo japonés.</span></div><div><small>Romaji</small><span>Nihongo ga hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">日本語が話せません。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde debo ir?</span></div><div><small>Romaji</small><span>Doko ni ikeba ii desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">どこに行けばいいですか？</span></span></div></div></li>

</ul>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>
<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja&op=translate" target="_blank">Traductor español → japonés (Google)</a></p>
<p>🟢 <a href="https://chat.openai.com" target="_blank">ChatGPT</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Quiero registrar mi dirección.</span></div><div><small>Romaji</small><span>Jusho o touroku shitai desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">住所を登録したいです。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito este documento.</span></div><div><small>Romaji</small><span>Kono shorui ga hitsuyou desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">この書類が必要です。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Dónde está la municipalidad?</span></div><div><small>Romaji</small><span>Yakusho wa doko desu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">役所はどこですか？</span></span></div></div></li>

</ul>


  </div>
</details>

<details class="subtema-card" id="tramites-consejos">
  <summary>💡 Consejos y opciones de la guía</summary>
  <div class="subtema-content">
<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
Haz tus trámites lo antes posible después de llegar. Muchos procesos en Japón tienen plazos importantes.
</p>

</div>

<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p>🙏 Si esta información te fue útil, puedes apoyar este proyecto:</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón',text:document.title,url:window.location.href})"
style="padding:8px 14px;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="padding:8px 14px;border-radius:6px;">
• Guardar
</button>

<button onclick="irAApoyo()"
style="padding:8px 14px;border-radius:6px;">
❤️ Apoyar
</button>

<div id="guardar-pagina" style="display:none;width:100%;margin-top:14px;">

<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>En iPhone / iPad:</b><br>
Pulsa compartir → “Añadir a pantalla de inicio”.
</p>

<p><b>En Android:</b><br>
Menú (⋮) → “Añadir a pantalla de inicio”.
</p>

<p><b>En computadora:</b><br>
Ctrl + D o ⭐ en navegador.
</p>

</div>

<p style="font-size:12px;color:#777;margin-top:10px;width:100%;">
También puedes colaborar con tarjeta o débito.
</p>

</div>


  </div>
</details>
`,
servicios: `
<h2 id="servicios">💼 Prueba y ayuda personalizada</h2>
<Img src="Img/servicios.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" servicios en japon">
<p>Si necesitas ayuda más específica en Japón, aquí puedes orientarte según tu situación y ver qué tipo de apoyo puede servirte.</p>


<p><strong>🟢 Presiona una situación para ver qué hacer:</strong></p>

<div class="subtemas-box">

<details class="subtema-card">
  <summary>🗣️ Necesito traducción o interpretación</summary>
  <div class="subtema-content">
<Img src="Img/traduccion.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" traduccion en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Usar traductor en el teléfono</li>
      <li>Solicitar ayuda para explicar una situación</li>
      <li>Recibir apoyo por llamada o de forma presencial</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Para situaciones importantes, una buena interpretación puede evitar errores y confusiones.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏥 Necesito ayuda en hospital o clínica</summary>
  <div class="subtema-content">
<Img src="Img/ayuda hospital.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" ayuda hospital en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Recibir apoyo para explicar síntomas</li>
      <li>Usar traductor en consulta o recepción</li>
      <li>Solicitar acompañamiento si el caso es complicado</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>En temas médicos es muy importante explicar bien lo que sientes y entender bien las indicaciones.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏫 Necesito ayuda en colegio o escuela</summary>
  <div class="subtema-content">
<Img src="Img/colegio.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt="colegio en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Entender avisos, cartas o documentos escolares</li>
      <li>Recibir apoyo para hablar con profesores o administración</li>
      <li>Orientarte sobre horarios, reglas y sistema escolar</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Muchos documentos escolares están solo en japonés.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🏛️ Necesito ayuda en instituciones o trámites</summary>
  <div class="subtema-content">
<Img src="Img/ayuda instituciones .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" ayuda instituciones en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Recibir ayuda antes de ir a una oficina</li>
      <li>Entender qué documento llevar</li>
      <li>Ir acompañado si el trámite es importante</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Un error en trámites puede causar retrasos o problemas.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>🚓 Necesito ayuda en policía</summary>
  <div class="subtema-content">
<Img src="Img/ayuda policia.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" ayuda policia en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Explicar mejor lo ocurrido con ayuda de traducción</li>
      <li>Solicitar apoyo para comunicarte correctamente</li>
      <li>Ir acompañado si la situación es delicada</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>En situaciones con policía es importante que todo quede claro desde el principio.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>📄 Necesito ayuda con documentos</summary>
  <div class="subtema-content">
<Img src="Img/ayuda documentos.webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" ayuda documentos en japon">
    <p><strong>Opciones:</strong></p>
    <ul>
      <li>Traducción de documentos</li>
      <li>Explicación de formularios</li>
      <li>Ayuda para completar o entender papeles</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Antes de firmar o entregar algo, asegúrate de entenderlo bien.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>💼 Necesito ayuda laboral o empleo</summary>
  <div class="subtema-content">
<Img src="Img/ayuda laboral .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" ayuda laboral en japon">
    <p><strong>Qué puedes hacer:</strong></p>
    <ul>
      <li>Buscar orientación para empleo</li>
      <li>Entender mejor condiciones de trabajo</li>
      <li>Recibir ayuda para leer avisos o mensajes laborales</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>Es importante entender horarios, salario, descansos y condiciones antes de aceptar un trabajo.</p>

  </div>
</details>

<details class="subtema-card">
  <summary>📲 Quiero orientación personalizada</summary>
  <div class="subtema-content">
<Img src="Img/ayuda personalizada .webp"
style="width:100%;display:block;margin:0 auto;border-radius:18px;"
alt=" auuda personalizada en japon">
    <p><strong>Qué incluye:</strong></p>
    <ul>
      <li>Apoyo según tu caso específico</li>
      <li>Ayuda en tiempo real</li>
      <li>Orientación más directa para resolver una situación concreta</li>
    </ul>

    <p><strong>Importante:</strong></p>
    <p>La orientación general es distinta al apoyo personalizado según tu caso.</p>

  </div>
</details>

</div>

<h3>🌍 Si tienes dificultad con el idioma</h3>

<p><strong>📱 Puedes mostrar este mensaje:</strong></p>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito ayuda.</span></div><div><small>Romaji</small><span>Tasukete kudasai.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">助けてください。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>No hablo japonés.</span></div><div><small>Romaji</small><span>Nihongo ga hanasemasen.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">日本語が話せません。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puede ayudarme?</span></div><div><small>Romaji</small><span>Tetsudatte moraemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">手伝ってもらえますか？</span></span></div></div></li>

</ul>

<h3>🌐 Traductores recomendados</h3>

<p>🔵 <a href="https://www.deepl.com/translator#es/ja/" target="_blank">Traductor español → japonés (DeepL)</a></p>

<p>🟡 <a href="https://translate.google.com/?sl=es&tl=ja&op=translate" target="_blank">Traductor español → japonés (Google)</a></p>

<p>🟢 <a href="https://chat.openai.com" target="_blank">ChatGPT</a></p>

<h3>🗣️ Frases útiles</h3>

<ul class="aij-idioma-lista">

<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito ayuda con esto.</span></div><div><small>Romaji</small><span>Kore ni tsuite tasukete kudasai.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">これについて助けてください。</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>¿Puede acompañarme?</span></div><div><small>Romaji</small><span>Issho ni kite moraemasu ka?</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">一緒に来てもらえますか？</span></span></div></div></li>
<li class="aij-frase-compacta"><div class="aij-frase-campos"><div><small>Español</small><span>Necesito explicación.</span></div><div><small>Romaji</small><span>Setsumei ga hitsuyou desu.</span></div><div><small>日本語</small><span class="aij-frase-jp"><span style="font-size:24px;font-weight:bold;">説明が必要です。</span></span></div></div></li>

</ul>

<div style="
border:3px solid #f5c542;
border-radius:10px;
padding:14px;
margin-top:22px;
background:#1c1c1c;
box-shadow:0 0 8px rgba(245,197,66,0.4);
animation:brilloConsejo 4s ease-in-out infinite;
">

<h3 style="color:#f5c542;">💡 Consejo importante</h3>

<p>
Primero intenta resolver con la información gratuita. Si tu caso es más delicado o más específico, busca apoyo más directo.
</p>

</div>

<hr style="margin-top:35px;border:none;border-top:1px solid #333;">

<p>🙏 Si esta información te fue útil, puedes apoyar este proyecto:</p>

<div style="display:flex;gap:10px;flex-wrap:wrap;">

<button onclick="compartirPagina({title:'Ayuda en Japón',text:document.title,url:window.location.href})"
style="padding:8px 14px;border-radius:6px;">
↗ Compartir
</button>

<button onclick="mostrarGuardar()"
style="padding:8px 14px;border-radius:6px;">
• Guardar
</button>

<button onclick="irAApoyo()"
style="padding:8px 14px;border-radius:6px;">
❤️ Apoyar
</button>

<div id="guardar-pagina" style="display:none;width:100%;margin-top:14px;">

<p><strong>📌 Cómo guardar esta página</strong></p>

<p><b>En iPhone / iPad:</b><br>
Pulsa compartir → “Añadir a pantalla de inicio”.
</p>

<p><b>En Android:</b><br>
Menú (⋮) → “Añadir a pantalla de inicio”.
</p>

<p><b>En computadora:</b><br>
Ctrl + D o ⭐ en navegador.
</p>

</div>

<p style="font-size:12px;color:#777;margin-top:10px;width:100%;">
También puedes colaborar con tarjeta o débito.
</p>

</div>

<div style="margin-top:30px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">

<button onclick="window.aijVolverDesdeFicha('buscador')"
style="
background:#2ecc71;
color:white;
padding:12px 16px;
border:none;
border-radius:10px;
font-weight:bold;
">
⬅️ Volver al buscador
</button>

<button onclick="window.aijVolverDesdeFicha('inicio')"
style="
background:#3498db;
color:white;
padding:12px 16px;
border:none;
border-radius:10px;
font-weight:bold;
">
⬆️ Volver al inicio
</button>

</div>
`,
  };

  // Alias (sinónimos) para buscar
  const alias = {
  // 🚓 POLICÍA
  pol: "policia",
  poli: "policia",
  polic: "policia",
  policia: "policia",
  patrulla: "policia",
  comisaria: "policia",
  koban: "policia",
  robo: "policia",
  robaron: "policia",
  hurto: "policia",
  perdida: "policia",
  perdi: "policia",
  extravio: "policia",
  denuncia: "policia",
  documentos: "policia",
  pasaporte: "policia",
  billetera: "policia",
  cartera: "policia",
  rina: "policia",
  pelea: "policia",

  // 🚨 EMERGENCIA
  emergencia: "emergencia",
  urgencia: "emergencia",
  urgente: "emergencia",
  ayuda: "emergencia",
  ambulancia: "emergencia",
  "119": "emergencia",
  accidente: "emergencia",
  choque: "emergencia",
  atropello: "emergencia",
  herido: "emergencia",
  sangre: "emergencia",
  inconsciente: "emergencia",
  desmayo: "emergencia",
  bomberos: "emergencia",
  incendio: "emergencia",
  fuego: "emergencia",
  humo: "emergencia",
  rescate: "emergencia",
  explosion: "emergencia",

  
  // 🏥 SALUD
salud: "salud",
hospital: "salud",
hos: "salud",
doctor: "salud",
medico: "salud",
médico: "salud",
farmacia: "salud",
enfermo: "salud",
fiebre: "salud",
dolor: "salud",
clinica: "salud",
clínica: "salud",
medicina: "salud",


// 🏨 ALOJAMIENTO
alojamiento: "alojamiento",
hotel: "alojamiento",
hostal: "alojamiento",
hospedaje: "alojamiento",
dormir: "alojamiento",
habitacion: "alojamiento",
habitación: "alojamiento",
reservar: "alojamiento",
checkin: "alojamiento",
checkout: "alojamiento",
recepcion: "alojamiento",
recepción: "alojamiento",
hostel: "alojamiento",
ryokan: "alojamiento",
capsula: "alojamiento",
cápsula: "alojamiento",
capsule: "alojamiento",
airbnb: "alojamiento",
"internet cafe": "alojamiento",
"internet café": "alojamiento",

  // 🚕 TRANSPORTE
  tax: "transporte",
  taxi: "transporte",
  uber: "transporte",
  tren: "transporte",
  metro: "transporte",
  bus: "transporte",
  autobus: "transporte",
  estacion: "transporte",
  shinkansen: "transporte",
  jr: "transporte",
  avion: "transporte",
  aeropuerto: "transporte",
  vuelo: "transporte",
  pasaje: "transporte",
  boleto: "transporte",
  ticket: "transporte",
  reserva: "transporte",
  equipaje: "transporte",
  maleta: "transporte",
  valija: "transporte",

  
  // 💴 DINERO
  dinero: "dinero",
  yen: "dinero",
  efectivo: "dinero",
  cajero: "dinero",
  atm: "dinero",
  tarjeta: "dinero",
  pagar: "dinero",
  pago: "dinero",
  precio: "dinero",
  costo: "dinero",
  cambio: "dinero",
  retirar: "dinero",
  transferencia: "dinero",
  paypay: "dinero",
  suica: "dinero",
  pasmo: "dinero",

  // 🏪 VIDA DIARIA
  basura: "vida",
  reciclaje: "vida",
  conbini: "vida",
  combini: "vida",
  supermercado: "vida",
  compras: "vida",
  comida: "vida",
  lavanderia: "vida",
  restaurante: "vida",
  restaurantes: "vida",
  ramen: "vida",
  sushi: "vida",
  wifi: "vida",
  internet: "vida",
  bano: "vida",
  baño: "vida",
  toilet: "vida",
  ducha: "vida",
  tienda: "vida",
  konbini: "vida",
  "7eleven": "vida",
  lawson: "vida",
  familymart: "vida",
  // LLEGADA A JAPÓN
"llegada": "llegada",
"llegada a japon": "llegada",
"llegada a japón": "llegada",
"aeropuerto": "llegada",
"llegue": "llegada",
"llegué": "llegada",
"recién llegado": "llegada",
"primer dia": "llegada",
"primer día": "llegada",
"que hago al llegar": "llegada",
"que hacer al llegar": "llegada",
"no se que hacer aeropuerto": "llegada",
"salir aeropuerto": "llegada",
"llegar japon": "llegada",
"llegar a japon": "llegada",
"llegar a japón": "llegada",

// TRANSPORTE DESDE AEROPUERTO
"como ir del aeropuerto": "llegada",
"como ir aeropuerto ciudad": "llegada",
"transporte aeropuerto": "llegada",
"tren aeropuerto": "llegada",
"bus aeropuerto": "llegada",
"taxi aeropuerto": "llegada",
"ir del aeropuerto al hotel": "llegada",

// INTERNET / SIM
"internet aeropuerto": "llegada",
"no tengo internet": "llegada",
"wifi aeropuerto": "llegada",
"sim japon": "llegada",
"esim japon": "llegada",
"comprar sim": "llegada",
"internet japon": "llegada",

// TARJETA IC
"tarjeta ic": "llegada",
"suica": "llegada",
"pasmo": "llegada",
"ic card": "llegada",
"como usar suica": "llegada",
"como usar pasmo": "llegada",

// HOTEL / DIRECCIÓN
"como llegar al hotel": "llegada",
"direccion hotel japon": "llegada",
"llegar al hotel": "llegada",
"mostrar direccion japon": "llegada",

// DINERO
"cambiar dinero": "llegada",
"cambio yenes": "llegada",
"retirar dinero japon": "llegada",
"atm aeropuerto": "llegada",
"efectivo japon": "llegada",

// EQUIPAJE / TAKKYUBIN
"enviar maleta": "llegada",
"enviar equipaje": "llegada",
"maleta aeropuerto": "llegada",
"kuroneko": "llegada",
"takkyubin": "llegada",
"takyubin": "llegada",
"yamato": "llegada",
"equipaje hotel": "llegada",
"enviar maletas entre ciudades": "llegada",
"recoger maleta en yamato": "llegada",
"entrega personal de maletas": "llegada",

// AYUDA GENERAL
"estoy perdido aeropuerto": "llegada",
"no entiendo aeropuerto": "llegada",
"ayuda aeropuerto japon": "llegada",
"informacion aeropuerto": "llegada",
"mostrador informacion": "llegada",

  // 📄 TRÁMITES
  tramite: "tramites",
  tramites: "tramites",
  documento: "tramites",
  documentos: "tramites",
  papeles: "tramites",
  visa: "tramites",
  migracion: "tramites",
  residencia: "tramites",
  alcaldia: "tramites",
  ayuntamiento: "tramites",
  registro: "tramites",
  zairyu: "tramites",
  zairyucard: "tramites",
  tarjetaresidencia: "tramites",
  direccion: "tramites",
  mudanza: "tramites",
  cambio_direccion: "tramites",
  seguro: "tramites",
  nenkin: "tramites",
  hoken: "tramites",
  impuestos: "tramites",

  // 🔎 PALABRAS PARCIALES Y SINÓNIMOS ADICIONALES
  hote: "alojamiento",
  aloj: "alojamiento",
  hospe: "alojamiento",
  booking: "alojamiento",
  motel: "alojamiento",
  pension: "alojamiento",
  guesthouse: "alojamiento",

  transp: "transporte",
  trans: "transporte",
  subte: "transporte",
  ferrocarril: "transporte",
  plataforma: "transporte",
  anden: "transporte",
  paradero: "transporte",

  hosp: "salud",
  clin: "salud",
  farm: "salud",
  medic: "salud",
  medicamento: "salud",
  receta: "salud",
  alergia: "salud",
  dentista: "salud",

  emerg: "emergencia",
  urg: "emergencia",
  terremoto: "emergencia",
  tsunami: "emergencia",
  tifon: "emergencia",
  evacuacion: "emergencia",

  rob: "policia",
  estafa: "policia",
  extraviado: "policia",
  perdido: "policia",
  "objeto perdido": "policia",

  diner: "dinero",
  banco: "dinero",
  depositar: "dinero",
  cobrar: "dinero",
  comision: "dinero",
  divisa: "dinero",

  super: "vida",
  lavand: "vida",
  comprar: "vida",
  comer: "vida",
  mercado: "vida",
  "tienda 24 horas": "vida",

  tram: "tramites",
  municipalidad: "tramites",
  municipio: "tramites",
  juminhyo: "tramites",
  "my number": "tramites",
  pension: "tramites",
  licencia: "tramites",
  certificado: "tramites",

  orientacion: "servicios",
  orient: "servicios",
  traduccion: "servicios",
  traductor: "servicios",
  interprete: "servicios",
  acompañamiento: "servicios",
  empleo: "servicios",
  laboral: "servicios"
};

  const buscadorTramites = document.getElementById("buscador");
  const controlesResultado = resultado?.querySelector(".resultado-head");
  function vistaTramites(activa) {
    buscadorTramites?.classList.toggle("aij-tramites-activo", activa);
    if (controlesResultado) {
      if (activa) resultado.append(controlesResultado);
      else resultado.prepend(controlesResultado);
    }
    if (volverBtn) volverBtn.textContent = activa
      ? (/^#(?:ayuda-)?tramites$/.test(location.hash) ? "← Volver a la portada" : "← Volver al buscador")
      : "⬅️ Volver";
  }
  window.aijCerrarFichaTramites = () => {
    if (!buscadorTramites?.classList.contains("aij-tramites-activo")) return;
    vistaTramites(false);
    resultado?.classList.add("oculto");
    resultadoContent?.replaceChildren();
    if (searchInput) searchInput.value = "";
  };

  window.aijVolverDesdeFicha = (destino = 'buscador') => {
    if (!['buscador', 'inicio'].includes(destino)) return;
    if (typeof window.aijMostrarPantalla !== "function") return;
    vistaTramites(false);
    resultado?.classList.add("oculto");
    resultadoContent?.replaceChildren();
    if (searchInput) searchInput.value = "";
    document.getElementById("sugerencias")?.replaceChildren();
    window.aijMostrarPantalla(destino);
  };

  const mostrar = (html) => {
    if (!resultado || !resultadoContent) return;
    resultadoContent.innerHTML = html;
    const tituloTramites = resultadoContent.querySelector("#tr");
    vistaTramites(Boolean(tituloTramites));
    resultado.classList.remove("oculto");
    if (tituloTramites) {
      tituloTramites.setAttribute("tabindex", "-1");
      tituloTramites.focus({preventScroll:true});
    }
    if (buscadorTramites?.matches(".aij-guia-portada,.aij-vida-vista")) {
      window.scrollTo({top:0,behavior:"instant"});
    } else {
      resultado.scrollIntoView({behavior:tituloTramites ? "instant" : "smooth",block:"start"});
    }
  };

const mostrarNoEncontrado = () => {
  mostrar(`

<h2>🤔 No encontré información exacta</h2>

<p>
Intenta buscar nuevamente usando <strong>palabras similares</strong>
o una forma diferente de escribir tu consulta.
</p>

<p>
Si aún no encuentras lo que buscas y necesitas ayuda,
puedes contactarnos con toda confianza.
</p>

<p><strong>💬 WhatsApp</strong></p>

<a
style="background:#25D366;color:white;padding:16px;border-radius:30px;text-decoration:none;display:block;text-align:center;font-size:18px;font-weight:600;margin-top:12px;width:100%;"
href="https://wa.me/819084462319?text=Hola,%20quisiera%20información%20general%20sobre:"
target="_blank">
📲 Orientación general
</a>

<a
style="background:#25D366;color:white;padding:16px;border-radius:30px;text-decoration:none;display:block;text-align:center;font-size:18px;font-weight:600;margin-top:12px;width:100%;"
href="https://wa.me/819084462319?text=Hola,%20quisiera%20orientación%20personalizada%20sobre:"
target="_blank">
📞 Orientación personalizada
</a>

  `);
};

  function buscar() {
    const valor = normalizar(searchInput ? searchInput.value : "");
    if (!valor) return;

    const resolverClave = (consulta) => {
      const texto = normalizar(consulta);
      if (!texto) return null;

      // Coincidencia exacta primero.
      if (alias[texto]) return alias[texto];
      if (respuestas[texto]) return texto;

      const palabras = texto.split(/\s+/).filter(Boolean);

      // Coincidencia exacta por cada palabra.
      for (const palabra of palabras) {
        if (alias[palabra]) return alias[palabra];
      }

      // Coincidencia parcial desde 3 caracteres.
      // Ejemplos: hote → hotel, aloj → alojamiento, farm → farmacia.
      for (const palabra of palabras) {
        if (palabra.length < 3) continue;

        const coincidencia = Object.keys(alias).find((termino) => {
          if (termino.length < 3) return false;
          return termino.startsWith(palabra) || palabra.startsWith(termino);
        });

        if (coincidencia) return alias[coincidencia];
      }

      return null;
    };

    const clave = resolverClave(valor);

    if (clave && respuestas[clave]) {
      mostrar(respuestas[clave]);
    } else {
      mostrarNoEncontrado();
    }
  }

  // Buscar con botón
  if (searchBtn) searchBtn.addEventListener("click", buscar);

  // Buscar con Enter
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") buscar();
    });
  }

  // ✅ Auto-buscar SOLO si hay coincidencia exacta (no interrumpe al escribir)
  let tAuto = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(tAuto);

      tAuto = setTimeout(() => {
        const valor = normalizar(searchInput.value);
        if (!valor) return;

        const claveExacta = alias[valor] || (respuestas[valor] ? valor : null);

        // Solo dispara automáticamente si existe coincidencia exacta.
        // Las coincidencias parciales se ejecutan al pulsar Buscar o Enter.
        if (claveExacta && respuestas[claveExacta]) buscar();
      }, 50); // 👈 velocidad (50 rápido, 200 normal, 600 lento)
    });
  }

  // Volver
  if (volverBtn) {
    volverBtn.addEventListener("click", () => {
      const volverPortada=buscadorTramites?.classList.contains("aij-tramites-activo") && /^#(?:ayuda-)?tramites$/.test(location.hash);
      vistaTramites(false);
      if (resultado) resultado.classList.add("oculto");
      if (resultadoContent) resultadoContent.replaceChildren();
      if (searchInput) searchInput.value = "";
      if (volverPortada && typeof window.aijMostrarPantalla==="function") {
        window.aijMostrarPantalla("inicio");
      } else if (buscadorTramites) {
        buscadorTramites.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  // Chips (mapea categorías a claves reales)
  const chips = document.querySelectorAll(".chip");

  // OJO: tus data-key son: emergencia, transporte, salud, alojamiento, dinero, vida-diaria, tramites, servicios
  // Pero tus respuestas reales son: emergencia, transporte, hospital, hotel, dinero, vida, tramites, servicios
  const chipMap = {
  llegada: "llegada",
  emergencia: "emergencia",
  policia: "policia",
  transporte: "transporte",
  salud: "salud",
  alojamiento: "alojamiento",
  dinero: "dinero",
  "vida-diaria": "vida",
  vida: "vida",
  tramites: "tramites",
  servicios: "servicios",
};
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const raw = (chip.getAttribute("data-key") || "").trim().toLowerCase();
      const key = chipMap[raw] || raw;

      if (respuestas[key]) {
        // Opcional: también pone la palabra en el buscador
        if (searchInput) searchInput.value = key;
        mostrar(respuestas[key]);
      }
    });
  });
});


function mostrarGuardar() {
  const guardar = document.getElementById("guardar-pagina");
  const apoyo = document.getElementById("apoyo");

  if (guardar) guardar.style.display = "block";
  if (apoyo) apoyo.style.display = "none";
}

// BOTONES ORIENTACIÓN

const btnGeneral = document.getElementById("btnGeneral");
const btnPersonalizada = document.getElementById("btnPersonalizada");

const servicioModal = document.getElementById("servicioModal");
const cancelarServicioModal = document.getElementById("cancelarServicioModal");
const cerrarServicioModal = document.getElementById("cerrarServicioModal");
if (cancelarServicioModal) {
  cancelarServicioModal.addEventListener("click", cerrarModalServicio);
}
const servicioModalTitulo = document.getElementById("servicioModalTitulo");
const servicioModalTexto = document.getElementById("servicioModalTexto");
const servicioModalWhatsapp = document.getElementById("servicioModalWhatsapp");

let focoAntesDelModal = null;

function abrirServicioModal(titulo, html, whatsappUrl, btnClass = "general") {
  if (!servicioModal) return;

  focoAntesDelModal = document.activeElement;
  servicioModalTitulo.textContent = titulo;
  servicioModalTexto.innerHTML = html;
  servicioModalWhatsapp.href = whatsappUrl;

  servicioModalWhatsapp.classList.remove("general", "personalizada");
  servicioModalWhatsapp.classList.add(btnClass);

  servicioModal.classList.remove("oculto");
  document.body.classList.add("modal-abierto");
  cerrarServicioModal?.focus();
}

function cerrarModalServicio() {
  if (!servicioModal) return;
  servicioModal.classList.add("oculto");
  document.body.classList.remove("modal-abierto");
  focoAntesDelModal?.focus();
}

if (btnGeneral) {
  btnGeneral.addEventListener("click", function () {
    abrirServicioModal(
      "💬 ORIENTACIÓN GENERAL",
      `
      <p>La guía y las respuestas del buscador están pensadas para resolver la mayoría de las situaciones de forma rápida.</p>

      <p>La orientación general es gratuita y está pensada para ayudarte a entender cómo funcionan muchas cosas en Japón.</p>

      <p>Puede servirte por ejemplo para:</p>

      <ul>
        <li>resolver dudas sencillas</li>
        <li>entender trámites en Japón</li>
        <li>recibir orientación sobre situaciones básicas</li>
        <li>saber qué pasos seguir en ciertos casos</li>
      </ul>

      <p>Si tienes una duda puntual o necesitas una aclaración, puedes contactarnos y trataremos de orientarte.</p>

      <p><strong>Si estás de acuerdo, presiona el botón para contactarnos por WhatsApp.</strong></p>
      `,
      "https://wa.me/819084462319?text=Hola,%20requiero%20orientaci%C3%B3n%20general.",
      "general"
    );
  });
}

if (btnPersonalizada) {
  btnPersonalizada.addEventListener("click", function () {
    abrirServicioModal(
      "📞 AYUDA PERSONALIZADA",
      `
      <p>La ayuda personalizada es cuando tu situación requiere intervención directa, coordinación o acompañamiento.</p>

      <p>Puede incluir por ejemplo:</p>

      <ul>
        <li>llamadas en japonés para resolver una situación</li>
        <li>comunicación con hoteles, hospitales o instituciones</li>
        <li>traducción de documentos sencillos</li>
        <li>acompañamiento como intérprete en hospitales u oficinas</li>
        <li>orientación directa según tu caso específico</li>
        <li>ayuda para planificar tu estadía en Japón</li>
        <li>planificación de viajes o turismo</li>
        <li>propuestas y estimación de costos para tours o viajes</li>
        <li>guía personalizada para visitas o actividades</li>
        <li>acompañamiento para compras o recorridos en la ciudad</li>
      </ul>

      <p>Este tipo de asistencia es un servicio profesional con costo.</p>

      <p><strong>Si estás de acuerdo, presiona el botón para contactarnos por WhatsApp.</strong></p>
      `,
      "https://wa.me/819084462319?text=Hola,%20requiero%20orientaci%C3%B3n%20personalizada.",
      "personalizada"
    );
  });
}

if (cerrarServicioModal) {
  cerrarServicioModal.addEventListener("click", cerrarModalServicio);
}

if (servicioModal) {
  servicioModal.addEventListener("click", function (e) {
    if (e.target === servicioModal) {
      cerrarModalServicio();
    }
  });
}
function irAApoyo() {
  if (window.aijMostrarPantalla) {
    window.aijMostrarPantalla("pantallaApoyo");
    return;
  }
  const inicio = document.getElementById("inicio");
  const buscador = document.getElementById("buscador");
  const pantallaApoyo = document.getElementById("pantallaApoyo");
  const pantallaFinal = document.getElementById("pantallaFinal");
  const resultado = document.getElementById("resultado");

  if (inicio) inicio.style.display = "none";
  if (buscador) buscador.style.display = "none";
  if (pantallaFinal) pantallaFinal.style.display = "none";
  if (resultado) resultado.classList.add("oculto");

  if (pantallaApoyo) {
    pantallaApoyo.style.display = "block";
  } else {
    window.location.href = "apoyo.html";
    return;
  }

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}
document.addEventListener("click", function(e) {
  const summary = e.target.closest("summary");
  if (!summary) return;

  const current = summary.parentElement;
  const container = current.parentElement;

  if (!container) return;

  Array.from(container.children).filter(d => d.tagName === "DETAILS").forEach(d => {
    if (d !== current) {
      d.removeAttribute("open");
    }
  });
});
// Scroll automático al abrir cualquier subtema
document.addEventListener("toggle", function (e) {
  if (e.target.matches("details.subtema-card") && e.target.open) {
    setTimeout(() => {
      e.target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 150);
  }
}, true);

/* ===== NAVEGACIÓN ENTRE BUSCADOR, APOYO Y PÁGINA FINAL ===== */
document.addEventListener("DOMContentLoaded", () => {
  const inicio = document.getElementById("inicio");
  const buscador = document.getElementById("buscador");
  const pantallaApoyo = document.getElementById("pantallaApoyo");
  const pantallaFinal = document.getElementById("pantallaFinal");
  const arrowApoyo = document.getElementById("arrowApoyo");
  const arrowFinal = document.getElementById("arrowFinal");
  const volverBuscadorApoyo = document.getElementById("volverBuscadorApoyo");
  const volverBuscadorFinal = document.getElementById("volverBuscadorFinal");

  const ocultarPantallas = () => {
    if (inicio) inicio.style.display = "none";
    if (buscador) buscador.style.display = "none";
    if (pantallaApoyo) pantallaApoyo.style.display = "none";
    if (pantallaFinal) pantallaFinal.style.display = "none";
  };

  const mostrarBuscador = () => {
    ocultarPantallas();
    if (buscador) buscador.style.display = "block";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const mostrarApoyo = () => {
    ocultarPantallas();
    if (pantallaApoyo) pantallaApoyo.style.display = "block";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const mostrarFinal = () => {
    ocultarPantallas();
    if (pantallaFinal) pantallaFinal.style.display = "block";
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  if (arrowApoyo) arrowApoyo.addEventListener("click", mostrarApoyo);
  if (arrowFinal) arrowFinal.addEventListener("click", mostrarFinal);
  if (volverBuscadorApoyo) volverBuscadorApoyo.addEventListener("click", mostrarBuscador);
  if (volverBuscadorFinal) volverBuscadorFinal.addEventListener("click", mostrarBuscador);
});


/* Corrección defensiva de tarjetas desplegables: evita el rótulo genérico
   "Detalles" del navegador cuando un <details> carece de <summary> válido.
   Conserva intactos los títulos y todo el contenido original. */
(function () {
  function repararTarjetas(raiz) {
    const tarjetas = [];
    if (raiz.nodeType === 1 && raiz.matches('details.subtema-card')) tarjetas.push(raiz);
    if (raiz.querySelectorAll) tarjetas.push(...raiz.querySelectorAll('details.subtema-card'));
    tarjetas.forEach((tarjeta) => {
      const resumen = Array.from(tarjeta.children).find((hijo) => hijo.tagName === 'SUMMARY');
      if (resumen) return;
      const titulo = tarjeta.querySelector('h2, h3, h4, strong');
      const texto = titulo ? titulo.textContent.trim() : 'Ver información';
      const nuevo = document.createElement('summary');
      nuevo.textContent = texto || 'Ver información';
      tarjeta.insertBefore(nuevo, tarjeta.firstChild);
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    repararTarjetas(document);
    const destino = document.getElementById('resultadoContent');
    if (destino) {
      const observador = new MutationObserver((cambios) => {
        cambios.forEach((cambio) => cambio.addedNodes.forEach((nodo) => repararTarjetas(nodo)));
      });
      observador.observe(destino, { childList: true, subtree: true });
    }
  });
})();

// Compartir también funciona en navegadores sin Web Share.
async function compartirPagina(datos) {
  try {
    if (navigator.share) {
      await navigator.share(datos);
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(datos.url);
      alert("Enlace copiado. Puedes pegarlo para compartir la guía.");
    } else {
      window.prompt("Copia este enlace para compartir la guía:", datos.url);
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      window.prompt("Copia este enlace para compartir la guía:", datos.url);
    }
  }
}

// Mantener el teclado dentro del diálogo mientras está abierto.
document.addEventListener("keydown", (event) => {
  if (!servicioModal || servicioModal.classList.contains("oculto")) return;
  if (event.key === "Escape") { cerrarModalServicio(); return; }
  if (event.key !== "Tab") return;
  const controles = Array.from(servicioModal.querySelectorAll('button, a[href], input, [tabindex="0"]'))
    .filter(control => !control.disabled && control.getClientRects().length);
  const primero = controles[0], ultimo = controles[controles.length - 1];
  if (event.shiftKey && document.activeElement === primero) {
    event.preventDefault(); ultimo?.focus();
  } else if (!event.shiftKey && document.activeElement === ultimo) {
    event.preventDefault(); primero?.focus();
  }
});
