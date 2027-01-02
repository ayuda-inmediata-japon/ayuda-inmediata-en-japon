/* Buscador unificado: categorías existentes + índice de subtemas publicados. */
(()=>{
const form=document.getElementById('aij-global-form'),input=document.getElementById('aij-global-input'),status=document.getElementById('aij-global-status'),results=document.getElementById('aij-global-results');
if(!form||!input||!status||!results)return;
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
const routes=[
{label:'🎬 Hokkaidō · Documental, prefectura 1 de 47',href:'videoteca.html#video-hokkaido-47',terms:['documental hokkaido','video hokkaido','hokkaido cuatro estaciones','47 prefecturas hokkaido','北海道']},
{label:'🎬 Hokkaidō · Tres festivales de nieve (capítulo 2)',href:'videoteca.html#video-hokkaido-47-capitulo-2',terms:['tres festivales de nieve','3 festivales de nieve','hokkaido capitulo 2','documental festivales hokkaido','video festival nieve sapporo','festival nieve otaru asahikawa']},
{label:'🇯🇵 Lección 8 · Pedir ayuda en Japón',href:'japones.html#art-leccion-08-pedir-ayuda',terms:['leccion 8 pedir ayuda','pedir ayuda en japones','maleta pesada','tasukete kudasai','nimotsu ga omoi','tetsudaimasu','助けてください','荷物が重いです']},
{label:'🎬 Lección 8 · ¿Cómo pides ayuda en Japón?',href:'videoteca.html#video-pedir-ayuda-08',terms:['video pedir ayuda','video leccion 8','como pides ayuda en japon']},
{"label":"✍️ Japonés para Todos · Práctica interactiva gratuita","href":"japones.html#practica-interactiva","terms":["japonés para todos","japones para todos","aplicación japonés para todos","app japonés para todos","apli japones","app para aprender japones","aplicacion para practicar japones","practica interactiva","practica de escritura","escribir japones","escritura japonesa","practicar hiragana","practicar katakana","practicar kanji","hiragana","katakana","kanji","orden de trazos","trazos japoneses","pronunciacion japonesa","gramatica japonesa","practicar escritura japonesa","aprender hiragana","aprender katakana","aprender kanji","escribir kanji","escribir hiragana","escribir katakana","practicar frases japonesas","japonés gratis","aplicación gratuita de japonés","romaji","ひらがな","カタカナ","漢字"]},
{label:'🐉 Las aventuras de Gabu en Japón · Capítulo 1',href:'videoteca.html#video-gabu-capitulo-1',terms:['gabu','ガブ','aventuras de gabu','dragon gabu','capitulo 1 gabu','gabu llego a japon','gabu aeropuerto','gabu escalera mecanica','video gabu']},
{label:'🏪 Calentar comida en el konbini: frases para el bentō',href:'cuadernillo-japones-01.html#ficha-calentar-bento',terms:['calentar comida','calentar la comida','bentō','calentar bento','calentar el bento','atatamete kudasai','温めてください']},
{label:'🆘 Ayuda inmediata',screen:'buscador',terms:['ayuda','ayudar','necesito ayuda','ayuda inmediata','auxilio','orientacion','consulta']},
{label:'🪭 Curso japonés · Abanico de lecciones y ejercicios',href:'curso-japones-principiantes.html',terms:['curso japones','aprender japones','estudiar japones','clases japones','japones desde cero','clases de idioma japones','idioma japones','lecciones japones','ejercicios japones','practicar japones','japones practico','frases japonesas','clase de japones','repaso japones','curso japones gratis','pronunciacion japonesa','romaji','hiragana','katakana']},
{label:'🏪 Japonés para comprar en el konbini',href:'curso-japones-principiantes.html#leccion-01',terms:['japones konbini','frases konbini','hablar en konbini','comprar en japones','convenience store japones']},
{label:'💴 Japonés para precios y compras',href:'curso-japones-principiantes.html#leccion-05',terms:['preguntar precio japones','cuanto cuesta japones','japones para compras','precio japones']},
{label:'🚆 Japonés para trenes y estaciones',href:'curso-japones-principiantes.html#leccion-07',terms:['japones en tren','japones estaciones','japones transporte','preguntar tren japones']},
{label:'💼 Japonés para el trabajo',href:'curso-japones-principiantes.html#leccion-08',terms:['frases japones trabajo','japones en trabajo','japones laboral','idioma trabajo japon']},
{label:'🏢 Japonés en ayuntamiento y certificados',href:'curso-japones-principiantes.html#leccion-09',terms:['japones ayuntamiento','japones certificado residencia','frases para tramite japones','pedir juminhyo japones']},
{label:'🏥 Japonés para salud y farmacia',href:'curso-japones-principiantes.html#leccion-10',terms:['japones hospital','japones farmacia','frases medico japones','japones sintomas']},
{label:'🆘 Japonés para emergencias',href:'curso-japones-principiantes.html#leccion-11',terms:['japones emergencia','japones pedir ayuda','frases emergencia japones']},
{label:'📱 Aplicaciones útiles para estudiar japonés',href:'japones.html#comparativa-recursos-japones',terms:['aplicaciones','aplicacion','apps','app','aplicaciones japones','aplicaciones japonesas','aplicaciones japon','apps japon','app japon','apps japones','aplicaciones para japon','aplicaciones para estudiar japones','aplicaciones para aprender japones','app aprender japones','apps para aprender japones','aplicaciones para aprender idioma japones','aplicaciones utiles','aplicaciones utiles japon','yukigo','irodori','minato','busuu']},
{label:'🌍 Traductores japonés ↔ español',href:'japones.html#traductores-japones-espanol',terms:['traducir','taducir','traduccion','traducciones','traductor','traductores','traductor japones','traductor espanol','traducir japones','traducir espanol','traductores japones espanol','traductor japones espanol','traductor espanol japones','traducir japones espanol','traducir espanol japones','traduccion japones espanol','traduccion espanol japones','traductor de japones a espanol','traductor de espanol a japones','traduccion idioma japones','google traductor','google translate','deepl','papago','app traductor','aplicaciones traductor','traductor voz','traductor camara']},

{label:'🎟️ Atracciones y entradas',href:'reservas.html#atracciones',terms:['comprar entradas atracciones','reservar atracciones']},
{label:'🍽️ Reservar restaurantes',href:'reservas.html#restaurantes',terms:['reservar restaurante','reservar restaurantes','reserva restaurante','mesa restaurante']},
{label:'📺 Vídeo sobre japonés y trabajo',href:'videoteca.html#video-vivir-sin-japones',terms:['video vivir sin japones','video hablar japones trabajo']},
{label:'📰 Noticias de residencia',href:'noticias.html#noticias-residencia',terms:['noticias residencia','novedades residencia']},
{label:'📰 Noticias laborales',href:'noticias.html#noticias-trabajo',terms:['noticias trabajo','novedades laborales']},
{label:'📰 Noticias de pensiones',href:'noticias.html#noticias-pensiones',terms:['noticias pensiones','novedades pensiones']},
{label:'📰 Noticias de impuestos',href:'noticias.html#noticias-impuestos',terms:['noticias impuestos','novedades impuestos']},
{label:'📰 Noticias de salud',href:'noticias.html#noticias-salud',terms:['noticias salud','novedades salud']},
{label:'📰 Noticias de seguridad',href:'noticias.html#noticias-seguridad',terms:['noticias seguridad','novedades seguridad']},
{label:'💼 Derechos laborales',href:'trabajo.html',terms:['derechos laborales','derechos del trabajador','buscar empleo','ofertas empleo']},

/* AIJ-INDICE-SECCIONES-EXISTENTES-INICIO */
{"label":"🗾 Prefecturas y ciudades","href":"turismo.html#tur-destinations","terms":["Prefecturas y ciudades"]},
{"label":"Hokkaidō","href":"turismo.html#pref-hokkaido","terms":["Hokkaidō","北海道"]},
{"label":"Aomori","href":"turismo.html#pref-aomori","terms":["Aomori"]},
{"label":"Iwate","href":"turismo.html#pref-iwate","terms":["Iwate"]},
{"label":"Miyagi","href":"turismo.html#pref-miyagi","terms":["Miyagi"]},
{"label":"Akita","href":"turismo.html#pref-akita","terms":["Akita"]},
{"label":"Yamagata","href":"turismo.html#pref-yamagata","terms":["Yamagata"]},
{"label":"Fukushima","href":"turismo.html#pref-fukushima","terms":["Fukushima"]},
{"label":"Ibaraki","href":"turismo.html#pref-ibaraki","terms":["Ibaraki"]},
{"label":"Tochigi","href":"turismo.html#pref-tochigi","terms":["Tochigi"]},
{"label":"Gunma","href":"turismo.html#pref-gunma","terms":["Gunma"]},
{"label":"Saitama","href":"turismo.html#pref-saitama","terms":["Saitama"]},
{"label":"Chiba","href":"turismo.html#pref-chiba","terms":["Chiba"]},
{"label":"Tokio","href":"turismo.html#pref-tokyo","terms":["Tokio"]},
{"label":"Kanagawa","href":"turismo.html#pref-kanagawa","terms":["Kanagawa"]},
{"label":"Kamakura","href":"turismo.html#art-kamakura","terms":["Kamakura","鎌倉"]},
{"label":"Niigata","href":"turismo.html#pref-niigata","terms":["Niigata"]},
{"label":"Toyama","href":"turismo.html#pref-toyama","terms":["Toyama"]},
{"label":"Ishikawa","href":"turismo.html#pref-ishikawa","terms":["Ishikawa"]},
{"label":"Kenrokuen, Kanazawa","href":"turismo.html#art-kenrokuen","terms":["Kenrokuen, Kanazawa"]},
{"label":"Fukui","href":"turismo.html#pref-fukui","terms":["Fukui"]},
{"label":"Nagano","href":"turismo.html#pref-nagano","terms":["Nagano"]},
{"label":"Yamanashi","href":"turismo.html#pref-yamanashi","terms":["Yamanashi"]},
{"label":"Monte Fuji","href":"turismo.html#art-fuji","terms":["Monte Fuji"]},
{"label":"Shizuoka","href":"turismo.html#pref-shizuoka","terms":["Shizuoka"]},
{"label":"Gifu","href":"turismo.html#pref-gifu","terms":["Gifu"]},
{"label":"Aichi","href":"turismo.html#pref-aichi","terms":["Aichi"]},
{"label":"Mie","href":"turismo.html#pref-mie","terms":["Mie"]},
{"label":"Nagoya","href":"turismo.html#ciudad-nagoya","terms":["Nagoya","名古屋","castillo de Nagoya"]},
{"label":"Nagakute","href":"turismo.html#ciudad-nagakute","terms":["Nagakute","長久手","Ghibli Park"]},
{"label":"Inuyama","href":"turismo.html#ciudad-inuyama","terms":["Inuyama","犬山","castillo de Inuyama"]},
{"label":"Ise","href":"turismo.html#ciudad-ise","terms":["Ise","伊勢","Ise Jingu","Okage Yokocho"]},
{"label":"Toba y Shima","href":"turismo.html#ciudad-toba-shima","terms":["Toba","Shima","鳥羽","志摩","bahía de Ago","Mikimoto Pearl Island"]},
{"label":"Kuwana","href":"turismo.html#ciudad-kuwana","terms":["Kuwana","桑名","Nabana no Sato","Nagashima Spa Land"]},
{"label":"Shiga","href":"turismo.html#pref-shiga","terms":["Shiga"]},
{"label":"Takashima","href":"turismo.html#ciudad-takashima","terms":["Takashima","高島"]},
{"label":"Ciudad de Kioto","href":"turismo.html#ciudad-kyoto","terms":["Ciudad de Kioto","京都"]},
{"label":"Uji","href":"turismo.html#ciudad-uji","terms":["Uji","宇治"]},
{"label":"Miyazu","href":"turismo.html#ciudad-miyazu","terms":["Miyazu","宮津"]},
{"label":"Ōtsu","href":"turismo.html#ciudad-otsu","terms":["Ōtsu","大津"]},
{"label":"Sakamoto y monte Hiei","href":"turismo.html#ciudad-sakamoto-hiei","terms":["Sakamoto y monte Hiei","坂本・比叡山"]},
{"label":"Hikone","href":"turismo.html#ciudad-hikone","terms":["Hikone","彦根"]},
{"label":"Ōmihachiman","href":"turismo.html#ciudad-omihachiman","terms":["Ōmihachiman","近江八幡"]},
{"label":"Kioto","href":"turismo.html#pref-kyoto","terms":["Kioto"]},
{"label":"Osaka","href":"turismo.html#pref-osaka","terms":["Osaka"]},
{"label":"Hyōgo","href":"turismo.html#pref-hyogo","terms":["Hyōgo"]},
{"label":"Nara","href":"turismo.html#pref-nara","terms":["Nara"]},
{"label":"Wakayama","href":"turismo.html#pref-wakayama","terms":["Wakayama"]},
{"label":"Tottori","href":"turismo.html#pref-tottori","terms":["Tottori"]},
{"label":"Shimane","href":"turismo.html#pref-shimane","terms":["Shimane"]},
{"label":"Okayama","href":"turismo.html#pref-okayama","terms":["Okayama"]},
{"label":"Hiroshima","href":"turismo.html#pref-hiroshima","terms":["Hiroshima"]},
{"label":"Miyajima","href":"turismo.html#art-miyajima","terms":["Miyajima"]},
{"label":"Yamaguchi","href":"turismo.html#pref-yamaguchi","terms":["Yamaguchi"]},
{"label":"Tokushima","href":"turismo.html#pref-tokushima","terms":["Tokushima"]},
{"label":"Kagawa","href":"turismo.html#pref-kagawa","terms":["Kagawa"]},
{"label":"Ehime","href":"turismo.html#pref-ehime","terms":["Ehime"]},
{"label":"Kōchi","href":"turismo.html#pref-kochi","terms":["Kōchi"]},
{"label":"Fukuoka","href":"turismo.html#pref-fukuoka","terms":["Fukuoka"]},
{"label":"Saga","href":"turismo.html#pref-saga","terms":["Saga"]},
{"label":"Nagasaki","href":"turismo.html#pref-nagasaki","terms":["Nagasaki"]},
{"label":"Kumamoto","href":"turismo.html#pref-kumamoto","terms":["Kumamoto"]},
{"label":"Ōita","href":"turismo.html#pref-oita","terms":["ita","Ōita"]},
{"label":"Miyazaki","href":"turismo.html#pref-miyazaki","terms":["Miyazaki"]},
{"label":"Kagoshima","href":"turismo.html#pref-kagoshima","terms":["Kagoshima"]},
{"label":"Okinawa","href":"turismo.html#pref-okinawa","terms":["Okinawa"]},
{"label":"Okinawa","href":"turismo.html#art-okinawa","terms":["Okinawa"]},
{"label":"✨ Temporadas y novedades","href":"turismo.html#tur-temporadas","terms":["Temporadas y novedades"]},
{"label":"🎡 Atracciones","href":"turismo.html#tur-attractions","terms":["Atracciones"]},
{"label":"🏊 Piscinas y parques acuáticos","href":"turismo.html#tur-piscinas","terms":["Piscinas y parques acuáticos"]},
{"label":"♨️ Onsen y descanso","href":"turismo.html#tur-onsen","terms":["Onsen y descanso","温泉"]},
{"label":"🥾 Caminatas y senderos","href":"turismo.html#tur-caminatas","terms":["Caminatas y senderos","senderismo"]},
{"label":"🗓️ Itinerarios","href":"turismo.html#tur-itineraries","terms":["Itinerarios"]},
{"label":"🚆 Rutas","href":"turismo.html#tur-linear","terms":["Rutas"]},
{"label":"🌤️ Clima","href":"turismo.html#tur-climate","terms":["Clima"]},
{"label":"🧥 Ropa","href":"turismo.html#tur-clothing","terms":["Ropa"]},
{"label":"💡 Consejos útiles","href":"turismo.html#tur-consejos","terms":["Consejos útiles"]},
{"label":"🧭 Tours","href":"reservas.html#tours","terms":["Tours"]},
{"label":"🎫 Atracciones y entradas","href":"reservas.html#atracciones","terms":["Atracciones y entradas"]},
{"label":"🎯 Actividades y experiencias","href":"reservas.html#actividades","terms":["Actividades y experiencias"]},
{"label":"🚆 Trenes y transporte","href":"reservas.html#trenes","terms":["Trenes y transporte"]},
{"label":"🚗 Alquiler de autos","href":"reservas.html#autos","terms":["Alquiler de autos"]},
{"label":"🏨 Hoteles y alojamientos","href":"reservas.html#hoteles","terms":["Hoteles y alojamientos"]},
{"label":"Expedia · Alojamientos en Japón","href":"reservas.html#expedia-hoteles","terms":["Expedia · Alojamientos en Japón"]},
{"label":"🗾 Alojamientos por región y prefectura","href":"reservas.html#alojamientos-prefecturas","terms":["Alojamientos por región y prefectura"]},
{"label":"Hokkaidō","href":"reservas.html#alojamiento-hokkaido","terms":["Hokkaidō","hotel Hokkaidō","alojamiento Hokkaidō"]},
{"label":"Aomori","href":"reservas.html#alojamiento-aomori","terms":["Aomori","hotel Aomori","alojamiento Aomori"]},
{"label":"Iwate","href":"reservas.html#alojamiento-iwate","terms":["Iwate","hotel Iwate","alojamiento Iwate"]},
{"label":"Miyagi","href":"reservas.html#alojamiento-miyagi","terms":["Miyagi","hotel Miyagi","alojamiento Miyagi"]},
{"label":"Akita","href":"reservas.html#alojamiento-akita","terms":["Akita","hotel Akita","alojamiento Akita"]},
{"label":"Yamagata","href":"reservas.html#alojamiento-yamagata","terms":["Yamagata","hotel Yamagata","alojamiento Yamagata"]},
{"label":"Fukushima","href":"reservas.html#alojamiento-fukushima","terms":["Fukushima","hotel Fukushima","alojamiento Fukushima"]},
{"label":"Ibaraki","href":"reservas.html#alojamiento-ibaraki","terms":["Ibaraki","hotel Ibaraki","alojamiento Ibaraki"]},
{"label":"Tochigi","href":"reservas.html#alojamiento-tochigi","terms":["Tochigi","hotel Tochigi","alojamiento Tochigi"]},
{"label":"Gunma","href":"reservas.html#alojamiento-gunma","terms":["Gunma","hotel Gunma","alojamiento Gunma"]},
{"label":"Saitama","href":"reservas.html#alojamiento-saitama","terms":["Saitama","hotel Saitama","alojamiento Saitama"]},
{"label":"Chiba","href":"reservas.html#alojamiento-chiba","terms":["Chiba","hotel Chiba","alojamiento Chiba"]},
{"label":"Tokio · Colección disponible","href":"reservas.html#alojamiento-tokyo","terms":["Tokio · Colección disponible","hotel Tokio · Colección disponible","alojamiento Tokio · Colección disponible"]},
{"label":"Kanagawa","href":"reservas.html#alojamiento-kanagawa","terms":["Kanagawa","hotel Kanagawa","alojamiento Kanagawa"]},
{"label":"Niigata","href":"reservas.html#alojamiento-niigata","terms":["Niigata","hotel Niigata","alojamiento Niigata"]},
{"label":"Toyama","href":"reservas.html#alojamiento-toyama","terms":["Toyama","hotel Toyama","alojamiento Toyama"]},
{"label":"Ishikawa","href":"reservas.html#alojamiento-ishikawa","terms":["Ishikawa","hotel Ishikawa","alojamiento Ishikawa"]},
{"label":"Fukui","href":"reservas.html#alojamiento-fukui","terms":["Fukui","hotel Fukui","alojamiento Fukui"]},
{"label":"Yamanashi","href":"reservas.html#alojamiento-yamanashi","terms":["Yamanashi","hotel Yamanashi","alojamiento Yamanashi"]},
{"label":"Nagano","href":"reservas.html#alojamiento-nagano","terms":["Nagano","hotel Nagano","alojamiento Nagano"]},
{"label":"Gifu","href":"reservas.html#alojamiento-gifu","terms":["Gifu","hotel Gifu","alojamiento Gifu"]},
{"label":"Shizuoka","href":"reservas.html#alojamiento-shizuoka","terms":["Shizuoka","hotel Shizuoka","alojamiento Shizuoka"]},
{"label":"Aichi","href":"reservas.html#alojamiento-aichi","terms":["Aichi","hotel Aichi","alojamiento Aichi"]},
{"label":"Mie","href":"reservas.html#alojamiento-mie","terms":["Mie","hotel Mie","alojamiento Mie"]},
{"label":"Shiga","href":"reservas.html#alojamiento-shiga","terms":["Shiga","hotel Shiga","alojamiento Shiga"]},
{"label":"Kioto · Colección disponible","href":"reservas.html#alojamiento-kyoto","terms":["Kioto · Colección disponible","hotel Kioto · Colección disponible","alojamiento Kioto · Colección disponible"]},
{"label":"Osaka","href":"reservas.html#alojamiento-osaka","terms":["Osaka","hotel Osaka","alojamiento Osaka"]},
{"label":"Hyōgo","href":"reservas.html#alojamiento-hyogo","terms":["Hyōgo","hotel Hyōgo","alojamiento Hyōgo"]},
{"label":"Nara","href":"reservas.html#alojamiento-nara","terms":["Nara","hotel Nara","alojamiento Nara"]},
{"label":"Wakayama","href":"reservas.html#alojamiento-wakayama","terms":["Wakayama","hotel Wakayama","alojamiento Wakayama"]},
{"label":"Tottori","href":"reservas.html#alojamiento-tottori","terms":["Tottori","hotel Tottori","alojamiento Tottori"]},
{"label":"Shimane","href":"reservas.html#alojamiento-shimane","terms":["Shimane","hotel Shimane","alojamiento Shimane"]},
{"label":"Okayama","href":"reservas.html#alojamiento-okayama","terms":["Okayama","hotel Okayama","alojamiento Okayama"]},
{"label":"Hiroshima","href":"reservas.html#alojamiento-hiroshima","terms":["Hiroshima","hotel Hiroshima","alojamiento Hiroshima"]},
{"label":"Yamaguchi","href":"reservas.html#alojamiento-yamaguchi","terms":["Yamaguchi","hotel Yamaguchi","alojamiento Yamaguchi"]},
{"label":"Tokushima","href":"reservas.html#alojamiento-tokushima","terms":["Tokushima","hotel Tokushima","alojamiento Tokushima"]},
{"label":"Kagawa","href":"reservas.html#alojamiento-kagawa","terms":["Kagawa","hotel Kagawa","alojamiento Kagawa"]},
{"label":"Ehime","href":"reservas.html#alojamiento-ehime","terms":["Ehime","hotel Ehime","alojamiento Ehime"]},
{"label":"Kōchi","href":"reservas.html#alojamiento-kochi","terms":["Kōchi","hotel Kōchi","alojamiento Kōchi"]},
{"label":"Fukuoka","href":"reservas.html#alojamiento-fukuoka","terms":["Fukuoka","hotel Fukuoka","alojamiento Fukuoka"]},
{"label":"Saga","href":"reservas.html#alojamiento-saga","terms":["Saga","hotel Saga","alojamiento Saga"]},
{"label":"Nagasaki","href":"reservas.html#alojamiento-nagasaki","terms":["Nagasaki","hotel Nagasaki","alojamiento Nagasaki"]},
{"label":"Kumamoto","href":"reservas.html#alojamiento-kumamoto","terms":["Kumamoto","hotel Kumamoto","alojamiento Kumamoto"]},
{"label":"Ōita","href":"reservas.html#alojamiento-oita","terms":["ita","hotel Ōita","alojamiento Ōita"]},
{"label":"Miyazaki","href":"reservas.html#alojamiento-miyazaki","terms":["Miyazaki","hotel Miyazaki","alojamiento Miyazaki"]},
{"label":"Kagoshima","href":"reservas.html#alojamiento-kagoshima","terms":["Kagoshima","hotel Kagoshima","alojamiento Kagoshima"]},
{"label":"Okinawa","href":"reservas.html#alojamiento-okinawa","terms":["Okinawa","hotel Okinawa","alojamiento Okinawa"]},
{"label":"🚐 Traslados al aeropuerto","href":"reservas.html#traslados","terms":["Traslados al aeropuerto"]},
{"label":"🍣 Restaurantes y experiencias culinarias","href":"reservas.html#restaurantes","terms":["Restaurantes y experiencias culinarias"]},
{"label":"📱 Internet, SIM y eSIM","href":"reservas.html#internet","terms":["Internet, SIM y eSIM"]},
{"label":"🛡️ Seguro de viaje","href":"reservas.html#seguro","terms":["Seguro de viaje"]},
{"label":"⛴️ Cruceros y paseos en barco","href":"reservas.html#cruceros","terms":["Cruceros y paseos en barco"]},
{"label":"🌿 Naturaleza, islas y aventura","href":"reservas.html#naturaleza","terms":["Naturaleza, islas y aventura"]},
{"label":"⚾ Deportes y actividades especiales","href":"reservas.html#deportes","terms":["Deportes y actividades especiales"]},
{"label":"♨️ Bienestar y spa","href":"reservas.html#bienestar","terms":["Bienestar y spa"]},
{"label":"👨‍👩‍👧 Actividades con niños y familias","href":"reservas.html#familia","terms":["Actividades con niños y familias"]},
{"label":"🧑 Actividades para adultos y parejas","href":"reservas.html#adultos","terms":["Actividades para adultos y parejas"]},
{"label":"👵 Personas mayores y accesibilidad","href":"reservas.html#accesibilidad-viaje","terms":["Personas mayores y accesibilidad"]},
{"label":"🌸 Temporadas y celebraciones","href":"reservas.html#temporada","terms":["Temporadas y celebraciones"]},
{"label":"✨ Iluminaciones y jardines nocturnos","href":"reservas.html#iluminaciones","terms":["Iluminaciones y jardines nocturnos"]},
{"label":"⛩️ Templos, santuarios y jardines","href":"reservas.html#templos-jardines","terms":["Templos, santuarios y jardines"]},
{"label":"🦁 Zoológicos y parques de animales","href":"reservas.html#zoologicos","terms":["Zoológicos y parques de animales"]},
{"label":"🌿 Jardines botánicos e invernaderos","href":"reservas.html#jardines-botanicos","terms":["Jardines botánicos e invernaderos"]},
{"label":"☔ Actividades bajo techo y días de lluvia","href":"reservas.html#bajo-techo","terms":["Actividades bajo techo y días de lluvia"]},
{"label":"🧳 Envío de equipaje","href":"reservas.html#equipaje","terms":["Envío de equipaje"]},
{"label":"🛂 Requisitos para entrar a Japón","href":"planifica.html#paso-1","terms":["Requisitos para entrar a Japón","🛂 Requisitos para entrar a Japón"]},
{"label":"📄 Visa de turista: requisitos, costo y trámite","href":"planifica.html#paso-2","terms":["Visa de turista: requisitos, costo y trámite","📄 Visa de turista: requisitos, costo y trámite"]},
{"label":"💻 JAPAN eVISA: quién puede utilizarla","href":"planifica.html#paso-3","terms":["JAPAN eVISA: quién puede utilizarla","💻 JAPAN eVISA: quién puede utilizarla"]},
{"label":"📱 Visit Japan Web: inmigración y aduanas","href":"planifica.html#paso-4","terms":["Visit Japan Web: inmigración y aduanas","📱 Visit Japan Web: inmigración y aduanas"]},
{"label":"💴 Presupuesto: ¿cuánto dinero preparar?","href":"planifica.html#paso-5","terms":["Presupuesto: ¿cuánto dinero preparar?","💴 Presupuesto: ¿cuánto dinero preparar?"]},
{"label":"✈️ Vuelo, fechas y reservas antes de viajar","href":"planifica.html#paso-6","terms":["Vuelo, fechas y reservas antes de viajar","✈️ Vuelo, fechas y reservas antes de viajar"]},
{"label":"🛡️ Seguro de viaje y emergencias","href":"planifica.html#paso-7","terms":["Seguro de viaje y emergencias","🛡️ Seguro de viaje y emergencias"]},
{"label":"💊 Medicamentos: comprueba antes de llevarlos","href":"planifica.html#paso-8","terms":["Medicamentos: comprueba antes de llevarlos","💊 Medicamentos: comprueba antes de llevarlos"]},
{"label":"📶 Internet: eSIM, SIM, Wi-Fi y teléfono","href":"planifica.html#paso-9","terms":["Internet: eSIM, SIM, Wi-Fi y teléfono","📶 Internet: eSIM, SIM, Wi-Fi y teléfono"]},
{"label":"💳 Dinero antes de viajar: efectivo y tarjetas","href":"planifica.html#paso-10","terms":["Dinero antes de viajar: efectivo y tarjetas","💳 Dinero antes de viajar: efectivo y tarjetas"]},
{"label":"🏨 Alojamiento: qué comprobar antes de reservar","href":"planifica.html#paso-11","terms":["Alojamiento: qué comprobar antes de reservar","🏨 Alojamiento: qué comprobar antes de reservar"]},
{"label":"🚆 Transporte: qué decidir antes de viajar","href":"planifica.html#paso-12","terms":["Transporte: qué decidir antes de viajar","🚆 Transporte: qué decidir antes de viajar"]},
{"label":"🧳 Equipaje: prepara el viaje sin cargar de más","href":"planifica.html#paso-13","terms":["Equipaje: prepara el viaje sin cargar de más","🧳 Equipaje: prepara el viaje sin cargar de más"]},
{"label":"🔌 Electricidad, enchufes, clima y preparación","href":"planifica.html#paso-14","terms":["Electricidad, enchufes, clima y preparación","🔌 Electricidad, enchufes, clima y preparación"]},
{"label":"📋 Checklist final antes de salir","href":"planifica.html#paso-15","terms":["Checklist final antes de salir","📋 Checklist final antes de salir"]},
{"label":"¿Tu tren se canceló por la nieve en Japón?","href":"videoteca.html#video-tren-cancelado-nieve","terms":["tren cancelado","tren cancelado por nieve","tren suspendido","qué hacer si cancelan mi tren","shinkansen cancelado","reembolso tren cancelado","transporte alternativo tren"]},
{"label":"Vivir en Japón sin hablar japonés · El precio de no comprender","href":"videoteca.html#video-vivir-sin-japones","terms":["Vivir en Japón sin hablar japonés · El precio de no comprender","video Vivir en Japón sin hablar japonés · El precio de no comprender"]},
{"label":"Lección 1 · En el konbini","href":"videoteca.html#video-konbini-01","terms":["Lección 1 · En el konbini","video Lección 1 · En el konbini"]},
{"label":"Sumimasen: una palabra muy útil","href":"videoteca.html#video-sumimasen","terms":["Sumimasen: una palabra muy útil","video Sumimasen: una palabra muy útil"]},
{"label":"Japón que todavía no conoces · Episodio 1","href":"videoteca.html#video-documental-1","terms":["Japón que todavía no conoces · Episodio 1","video Japón que todavía no conoces · Episodio 1"]},
{"label":"Kenrokuen, Kanazawa","href":"videoteca.html#video-kenrokuen","terms":["Kenrokuen, Kanazawa","video Kenrokuen, Kanazawa"]},
{"label":"Miyajima","href":"videoteca.html#video-miyajima","terms":["Miyajima","video Miyajima"]},
{"label":"Nikkō","href":"videoteca.html#video-nikko","terms":["Nikkō","video Nikkō"]},
{"label":"Monte Fuji","href":"videoteca.html#video-fuji","terms":["Monte Fuji","video Monte Fuji"]},
{"label":"Kamakura","href":"videoteca.html#video-kamakura","terms":["Kamakura","video Kamakura"]},
{"label":"Okinawa","href":"videoteca.html#video-okinawa","terms":["Okinawa","video Okinawa"]},
{"label":"Comer barato en Japón","href":"videoteca.html#video-comida","terms":["Comer barato en Japón","video Comer barato en Japón"]},
{"label":"Descuentos en supermercados","href":"videoteca.html#video-supermercados","terms":["Descuentos en supermercados","video Descuentos en supermercados"]},
{"label":"Cómo pedir la cuenta","href":"videoteca.html#video-cuenta","terms":["Cómo pedir la cuenta","video Cómo pedir la cuenta"]},
{"label":"Basura y reciclaje","href":"videoteca.html#video-basura","terms":["Basura y reciclaje","video Basura y reciclaje"]},
{"label":"Servicios del konbini","href":"videoteca.html#video-konbini","terms":["Servicios del konbini","video Servicios del konbini"]},
{"label":"Lavanderías en Japón","href":"videoteca.html#video-lavanderia","terms":["Lavanderías en Japón","video Lavanderías en Japón"]},
{"label":"Enviar maletas (takkyūbin)","href":"videoteca.html#video-maletas","terms":["Enviar maletas (takkyūbin)","video Enviar maletas (takkyūbin)"]},
{"label":"Qué hacer si te pierdes en una estación","href":"videoteca.html#video-estacion","terms":["Qué hacer si te pierdes en una estación","video Qué hacer si te pierdes en una estación"]},
{"label":"Tarjetas IC y la luz roja","href":"videoteca.html#video-ic","terms":["Tarjetas IC y la luz roja","video Tarjetas IC y la luz roja"]},
{"label":"Policía en Japón","href":"videoteca.html#video-policia","terms":["Policía en Japón","video Policía en Japón"]},
{"label":"Cómo pedir una ambulancia","href":"videoteca.html#video-ambulancia","terms":["Cómo pedir una ambulancia","video Cómo pedir una ambulancia"]},
{"label":"Qué hacer durante un terremoto","href":"videoteca.html#video-terremoto","terms":["Qué hacer durante un terremoto","video Qué hacer durante un terremoto"]},
{"label":"🇯🇵 ¿Por qué aprender japonés para vivir y trabajar?","href":"japones.html#japones-para-vivir-trabajar","terms":["Por qué aprender japonés para vivir y trabajar?"]},
{"label":"🎬 Lección 1 · En el konbini","href":"japones.html#leccion-01-konbini","terms":["Lección 1 · En el konbini"]},
{"label":"📘 Guía didáctica ilustrada","href":"japones.html#guia-ilustrada","terms":["Guía didáctica ilustrada"]},
{"label":"🇯🇵 Curso gratuito del Gobierno de Japón · TSUNAHIRO","href":"japones.html#curso-gobierno-japon","terms":["Curso gratuito del Gobierno de Japón · TSUNAHIRO"]},
{"label":"Sumimasen: una palabra muy útil","href":"japones.html#art-sumimasen","terms":["Sumimasen: una palabra muy útil"]},
{"label":"Cómo pedir la cuenta","href":"japones.html#art-cuenta","terms":["Cómo pedir la cuenta"]},
{"label":"🛂 Visados y residencia","href":"noticias.html#noticias-residencia","terms":["Visados y residencia"]},
{"label":"💴 Impuestos y ayudas económicas","href":"noticias.html#noticias-impuestos","terms":["Impuestos y ayudas económicas"]},
{"label":"💼 Trabajo y salarios","href":"noticias.html#noticias-trabajo","terms":["Trabajo y salarios"]},
{"label":"🏥 Salud y seguros","href":"noticias.html#noticias-salud","terms":["Salud y seguros"]},
{"label":"👵 Pensiones y jubilación","href":"noticias.html#noticias-pensiones","terms":["Pensiones y jubilación"]},
{"label":"🚨 Seguridad y emergencias","href":"noticias.html#noticias-seguridad","terms":["Seguridad y emergencias"]},
{"label":"📁 Avisos anteriores (archivo histórico)","href":"noticias.html#noticias-archivo-editorial","terms":["Avisos anteriores (archivo histórico)"]},
{"label":"📁 Archivo de noticias sobre residencia, impuestos, trabajo y seguros","href":"noticias.html#noticias-automaticas","terms":["Archivo de noticias sobre residencia, impuestos, trabajo y seguros"]},
{"label":"✈️ Quiero venir a trabajar a Jap n","href":"trabajo.html#venir","terms":["Quiero venir a trabajar a Jap n"]},
{"label":"🏠 Ya vivo en Jap n y busco trabajo","href":"trabajo.html#residentes","terms":["Ya vivo en Jap n y busco trabajo"]},
{"label":"⚖️ Derechos laborales","href":"trabajo.html#derechos","terms":["Derechos laborales"]},
{"label":"🔎 Buscar ofertas de empleo","href":"trabajo.html#ofertas","terms":["Buscar ofertas de empleo"]},
{"label":"📣 Empresas y agencias: publicar una oferta","href":"trabajo.html#publicar","terms":["Empresas y agencias: publicar una oferta"]},
{"label":"El Japón que no aparece en las postales","href":"descubre-japon.html#documental-1","terms":["El Japón que no aparece en las postales"]},
{"label":"Hokkaidō · 北海道","href":"descubre-japon.html#ep1-hokkaido","terms":["Hokkaidō · 北海道"]},
{"label":"Tōhoku · 東北","href":"descubre-japon.html#ep1-tohoku","terms":["Tōhoku · 東北"]},
{"label":"Kantō · 関東","href":"descubre-japon.html#ep1-kanto","terms":["Kantō · 関東"]},
{"label":"Chūbu · 中部","href":"descubre-japon.html#ep1-chubu","terms":["Chūbu · 中部"]},
{"label":"Consejos para recorrer estas regiones","href":"descubre-japon.html#ep1-consejos","terms":["Consejos para recorrer estas regiones"]},
{"label":"⛩️ Nikkō: historia y naturaleza en las montañas de Tochigi","href":"descubre-japon.html#nikko","terms":["Nikkō: historia y naturaleza en las montañas de Tochigi"]},
{"label":"🎬 El Japón de los pueblos escondidos","href":"descubre-japon.html#documental-2","terms":["El Japón de los pueblos escondidos"]},
{"label":"🎬 Shikoku, Kyūshū y Okinawa","href":"descubre-japon.html#documental-3","terms":["Shikoku, Kyūshū y Okinawa"]},
/* AIJ-INDICE-SECCIONES-EXISTENTES-FIN */
{label:'🚓 Policía',key:'policia',terms:['policia','pol','poli','policial','koban','kouban','patrulla','comisaria','denuncia','robo','robado','ladron','asalto','accidente','110']},
{label:'🌸 Turismo en Japón',href:'turismo.html',terms:['turismo','turista','turistas','turistic','excursion','visitar']},
{label:'🎡 Atracciones',href:'turismo.html#tur-attractions',terms:['atraccion','atracciones','parques tematicos','parque tematico','atractivos turisticos']},
{label:'🎟️ Reservas',href:'reservas.html',terms:['reserva','reservas','reservar','booking','entradas','tickets']},
{label:'🧳 Planifica tu viaje',href:'planifica.html',terms:['planifica','planificar','planificacion','planificar viaje','planifica tu viaje','preparar viaje','presupuesto','itinerario']},
{label:'🌤️ Clima',weather:true,terms:['clima','tiempo','temperatura','pronostico','meteorologia','lluvia','llover','weather']},
{label:'💴 Dinero',key:'dinero',terms:['dinero','efectivo','yen','yenes','cambio','cajero','atm','pago','pagos','moneda']},
{label:'🎬 Videoteca',href:'videoteca.html',terms:['video','videos','videoteca','reel','reels','documental','documentales']},
{label:'🚑 Emergencia',key:'emergencia',terms:['emergencia','ambulancia','119','bomberos']},
{label:'🏥 Salud',key:'salud',terms:['salud','hospital','medico','clinica','enfermedad','doctor']},
{label:'🚆 Transporte',key:'transporte',terms:['transporte','tren','trenes','estacion','metro','bus','autobus','taxi']},
{label:'🏨 Alojamiento',key:'alojamiento',terms:['alojamiento','hotel','hoteles','hospedaje','hostal','ryokan']},
{label:'🏠 Vida diaria',key:'vida-diaria',terms:['vida diaria','basura','reciclaje','supermercado','konbini','compras','restaurante','restaurantes']},
{label:'📄 Trámites',key:'tramites',terms:['tramite','tramites','documentos','visa','visado','residencia','inmigracion','zairyu']},
{label:'💼 Trabajo en Japón',href:'trabajo.html',terms:['trabajo','trabajar','empleo','laboral','fabrica']},
{label:'🇯🇵 Aprender japonés',href:'japones.html',terms:['japones','idioma','nihongo','aprender japones','frases']},
{label:'✈️ Llegada a Japón',key:'llegada',terms:['llegada','aeropuerto','aduana','aterrizar']},
{label:'🧰 Servicios',key:'servicios',terms:['servicio','servicios','reparaciones','electricista','fontanero']},
{label:'🏯 Descubre Japón',href:'descubre-japon.html',terms:['descubre','descubrir japon','conocer japon','conoce japon','conociendo japon','quiero conocer japon','conocer el japon','lugares de japon','cultura','historia','curiosidades','tradiciones','costumbres','santuarios','templos']},
{label:'📰 Noticias importantes',href:'noticias.html',terms:['noticias','noticia','actualidad','novedades','informacion oficial','cambios legales','noti']},
{label:'🇯🇵 Japonés para vivir y trabajar',href:'japones.html#japones-para-vivir-trabajar',terms:['japones para vivir','japones para trabajar','vivir sin hablar japones','idioma en el trabajo','malentendidos laborales']},
{label:'📝 Sugerencias',href:'comentarios.html',terms:['sugerencias','sugerencia','comentarios','opinion','propuestas','contactar']},
{label:'❤️ Apoya esta guía',screen:'pantallaApoyo',terms:['apoya','apoyar','donar','donaciones','colaborar con la guia']},
{label:'🏡 Vivir en Japón',screen:'buscador',terms:['vivir en japon','residentes','vida en japon','orientacion para residentes']},
{label:'🚨 Emergencias y trámites',screen:'buscador',terms:['emergencias y tramites','orientacion y consultas']}
];
const consultasUsuario=[
{label:'Tokio',href:'turismo.html#pref-tokyo',terms:['Tōkyō','東京']},
{label:'🏧 Retirar efectivo',href:'#ayuda-cajeros',terms:['sacar efectivo','retirar efectivo']},
{label:'🧳 Enviar maletas',href:'#ayuda-enviar-maletas',terms:['mandar maletas','enviar maletas']},
{label:'📍 Encontrar un kōban',href:'#ayuda-koban',terms:['交番']},
{label:'¿Se deja propina en Japón? · Ficha práctica',href:'cuadernillo-japones-01.html#ficha-propinas',terms:['propina','propinas','dejar propina','propinas en japon','kokorozuke','心付け']},
{label:'🌊 Qué hacer durante un terremoto',href:'#ayuda-terremoto',terms:['terremoto','terremotos','jishin','地震','sismo','sismos','seismo','temblor','temblores','esta temblando','hubo un temblor','que hacer si tiembla','que hacer si hay un terremoto','que hacer durante un terremoto']},
{"label":"🎟️ Shinkansen Tōkaidō","href":"reservas.html#res-shinkansen-tokaido","terms":["Shinkansen Tōkaidō","shinkansen","tren bala","tokaido","tokio a osaka","tokio a kioto"]},
{"label":"🎟️ Pases regionales de tren","href":"reservas.html#res-pases-regionales-de-tren","terms":["Pases regionales de tren","pases regionales","jr kansai wide","pase kyushu","pase hokkaido"]},
{"label":"🎟️ Tokyo Subway Ticket","href":"reservas.html#res-tokyo-subway-ticket","terms":["Tokyo Subway Ticket","tokyo subway ticket","pase metro tokio","pase metro tokyo"]},
{"label":"🎟️ Osaka Amazing Pass","href":"reservas.html#res-osaka-amazing-pass","terms":["Osaka Amazing Pass","osaka amazing pass","pase de osaka"]},
{"label":"🎟️ Hakone Freepass","href":"reservas.html#res-hakone-freepass","terms":["Hakone Freepass","hakone freepass","pase hakone"]},
{"label":"🎟️ Traslados privados de Narita y Haneda","href":"reservas.html#res-traslados-privados-de-narita-y-haneda","terms":["Traslados privados de Narita y Haneda","traslado privado narita","traslado privado haneda"]},
{"label":"🎟️ Limousine Bus entre Narita y Tokio","href":"reservas.html#res-limousine-bus-entre-narita-y-tokio","terms":["Limousine Bus entre Narita y Tokio","bus narita tokio","limousine bus narita"]},
{"label":"🎟️ Autobús entre Haneda y Narita","href":"reservas.html#res-autobus-entre-haneda-y-narita","terms":["Autobús entre Haneda y Narita","bus haneda narita","traslado entre aeropuertos tokio"]},
{"label":"🎟️ Monte Fuji y Hakone desde Tokio","href":"reservas.html#res-monte-fuji-y-hakone-desde-tokio","terms":["Monte Fuji y Hakone desde Tokio","tour fuji hakone","excursion monte fuji"]},
{"label":"🎟️ Kioto, Nara y Arashiyama","href":"reservas.html#res-kioto-nara-y-arashiyama","terms":["Kioto, Nara y Arashiyama","tour kioto nara","excursion nara arashiyama"]},
{"label":"🎟️ Hiroshima y Miyajima a pie","href":"reservas.html#res-hiroshima-y-miyajima-a-pie","terms":["Hiroshima y Miyajima a pie","tour hiroshima miyajima","excursion miyajima"]},
{"label":"🎟️ Inuyama y pueblos de Kiso desde Nagoya","href":"reservas.html#res-inuyama-y-pueblos-de-kiso-desde-nagoya","terms":["Inuyama y pueblos de Kiso desde Nagoya","tour nagoya inuyama","magome","tsumago","valle kiso"]},
{"label":"🎟️ Acuario Churaumi · Okinawa","href":"reservas.html#res-acuario-churaumi-okinawa","terms":["Acuario Churaumi · Okinawa","churaumi","acuario churaumi"]},
{"label":"🎟️ LEGOLAND Japan · Nagoya","href":"reservas.html#res-legoland-japan-nagoya","terms":["LEGOLAND Japan · Nagoya","legoland nagoya","legoland japan"]},
{"label":"🎟️ Nagashima Spa Land · Mie","href":"reservas.html#res-nagashima-spa-land-mie","terms":["Nagashima Spa Land · Mie","nagashima spa land","parque nagashima"]},
{"label":"🎟️ Alquiler de kimono en Asakusa","href":"reservas.html#res-alquiler-de-kimono-en-asakusa","terms":["Alquiler de kimono en Asakusa","alquiler kimono","kimono asakusa"]},
{"label":"🎟️ Clase de cocina japonesa en Kioto","href":"reservas.html#res-clase-de-cocina-japonesa-en-kioto","terms":["Clase de cocina japonesa en Kioto","clase cocina kioto","cocina izakaya"]},
{"label":"🎟️ Ceremonia del té en Dōtonbori","href":"reservas.html#res-ceremonia-del-te-en-dotonbori","terms":["Ceremonia del té en Dōtonbori","ceremonia te osaka","te dotonbori"]},
{"label":"🎟️ Recorrido gastronómico de Karasuma a Gion","href":"reservas.html#res-recorrido-gastronomico-de-karasuma-a-gion","terms":["Recorrido gastronómico de Karasuma a Gion","tour comida kioto","tour gastronomico gion"]},
{"label":"🎟️ Solaniwa Onsen · Osaka","href":"reservas.html#res-solaniwa-onsen-osaka","terms":["Solaniwa Onsen · Osaka","solaniwa","onsen osaka"]},
{"label":"🎟️ Toyosu Manyo Club · Tokio","href":"reservas.html#res-toyosu-manyo-club-tokio","terms":["Toyosu Manyo Club · Tokio","toyosu manyo","onsen tokio"]},
{"label":"🎟️ Teleférico de Biwako Valley · Shiga","href":"reservas.html#res-teleferico-de-biwako-valley-shiga","terms":["Teleférico de Biwako Valley · Shiga","biwako valley","teleferico biwako","lago biwa teleferico"]},
{"label":"🎟️ Snorkel en la Cueva Azul · Okinawa","href":"reservas.html#res-snorkel-en-la-cueva-azul-okinawa","terms":["Snorkel en la Cueva Azul · Okinawa","snorkel okinawa","cueva azul okinawa"]},
{"label":"🎟️ Avistamiento de ballenas desde Naha","href":"reservas.html#res-avistamiento-de-ballenas-desde-naha","terms":["Avistamiento de ballenas desde Naha","ballenas okinawa","avistamiento ballenas","naha crucero"]},
{"label":"🎟️ Consigna de equipaje en Tokio","href":"reservas.html#res-consigna-de-equipaje-en-tokio","terms":["Consigna de equipaje en Tokio","consigna tokio","guardar maletas tokio"]},
{"label":"🎟️ Consigna de equipaje en Osaka","href":"reservas.html#res-consigna-de-equipaje-en-osaka","terms":["Consigna de equipaje en Osaka","consigna osaka","guardar maletas osaka"]},
{"label":"🎟️ Comparar eSIM, SIM y Wi-Fi de bolsillo","href":"reservas.html#res-comparar-esim-sim-y-wi-fi-de-bolsillo","terms":["Comparar eSIM, SIM y Wi-Fi de bolsillo","sim fisica","esim japon","pocket wifi","wifi de bolsillo"]},

{label:'🛡️ Nuestro compromiso de confianza y transparencia',href:'nuestro-compromiso.html',terms:['nuestro compromiso','compromiso','confianza','informacion confiable','informacion verificada','fuentes oficiales','seguridad en reservas','enlaces seguros','afiliados','transparencia','quienes somos','sobre nosotros','nuestra mision']},
{"label":"🌏 Working Holiday: vacaciones y trabajo temporal","href":"estudiar-trabajar.html#working-holiday","terms":["working holiday","work holiday","holiday work","holliday work","working holliday","work and holiday","visa working holiday","visado working holiday","vacaciones trabajo","trabajar vacaciones","ワーキングホリデー","wakkingu horide","waking holiday"]},
{"label":"🗺️ Working Holiday: países y convenios","href":"estudiar-trabajar.html#paises","terms":["paises working holiday","convenio working holiday","working holiday argentina","working holiday chile","working holiday españa","working holiday uruguay","working holiday panama","working holiday bolivia","working holiday peru","working holiday mexico","working holiday colombia","paises convenio working holiday","cupo working holiday"]},
{"label":"📋 Solicitud de Working Holiday","href":"estudiar-trabajar.html#solicitud-wh","terms":["solicitar working holiday","requisitos working holiday","fondos working holiday","cuanto cuesta working holiday","documentos working holiday","tramitar working holiday"]},
{"label":"🎓 Visado de estudiante de japonés","href":"estudiar-trabajar.html#estudiante","terms":["visa estudiante","visado estudiante","visa de estudiante","visado de estudiante","estudiar japon","estudiar y trabajar","estudiar japones y trabajar","venir estudiar japon","ryugaku","ryuugaku","留学","visa estudios","certificado elegibilidad","coe","在留資格認定証明書","requisitos estudiar japon"]},
{"label":"🏫 Institutos y escuelas de japonés en Japón","href":"estudiar-trabajar.html#escuelas","terms":["escuela japones","escuelas japones","escuelas de japones","instituto idioma","instituto japones","institutos japones","instituto de idioma","academia japones","nihongo gakko","nihongo gakkou","日本語学校","escuelas autorizadas japon","estudiar idioma japones","escuela de idiomas"]},
{"label":"💴 Matrícula y alojamiento para estudiar en Japón","href":"estudiar-trabajar.html#costos","terms":["costos estudiar japon","cuanto cuesta estudiar japon","matricula escuela japones","precio escuela japones","alojamiento estudiantes","presupuesto estudiante","gastos estudiante","costos estudiante"]},
{"label":"💼 Arubaito: permiso para trabajar siendo estudiante","href":"estudiar-trabajar.html#arubaito","terms":["arubaito","baito","アルバイト","trabajo estudiante","trabajar con visa estudiante","trabajo estudiantes","trabajar estudiando","permiso trabajo estudiante","28 horas","shikakugai katsudo kyoka","資格外活動許可"]},
{"label":"🎁 Becas para estudiar en Japón","href":"estudiar-trabajar.html#becas","terms":["becas","beca","becas japon","beca estudiar japones","beca estudiante","jasso","mext","monbukagakusho","奨学金","beca japones","ayuda estudiar japon"]},

{"label":"Ayuda por fallecimiento y gastos funerarios","href":"vida-tramites.html#maiso","terms":["Ayuda por fallecimiento y gastos funerarios","maiso","maisoryo","sosaihi","ayuda funeral","gastos funerarios","埋葬料","葬祭費"]},
{"label":"Prestación por permiso de crianza","href":"vida-tramites.html#ikuji","terms":["Prestación por permiso de crianza","ikuji kyugyo kyufukin","ikuji kyuugyou","permiso crianza","baja parental","育児休業給付金"]},

{"label":"💴 Impuestos y declaraciones","href":"vida-tramites.html#impuestos","terms":["impuestos","pagar impuestos","impuestos japon","impuestos y declaraciones"]},
{"label":"Impuesto sobre la renta","href":"vida-tramites.html#shotokuzei","terms":["Impuesto sobre la renta","shotokuzei","impuesto renta","impuesto trabajo","所得税"]},
{"label":"Impuesto de residencia, municipal y prefectural","href":"vida-tramites.html#juminzei","terms":["Impuesto de residencia, municipal y prefectural","juminzei","shiminzei","kenminzei","impuesto residencia","impuesto municipal","住民税","市民税","県民税"]},
{"label":"Impuesto sobre vivienda y propiedades","href":"vida-tramites.html#kotei","terms":["Impuesto sobre vivienda y propiedades","kotei shisanzei","koteishisanzei","impuesto vivienda","impuesto propiedad","固定資産税","都市計画税"]},
{"label":"Declaración anual de impuestos","href":"vida-tramites.html#kakutei","terms":["Declaración anual de impuestos","kakutei shinkoku","kakuteishinkoku","kakutei","declaracion impuestos","declarar impuestos","e tax","etax","確定申告"]},
{"label":"Ajuste fiscal de fin de año","href":"vida-tramites.html#nenmatsu","terms":["Ajuste fiscal de fin de año","nenmatsu chosei","nenmatsu chousei","nenmatsu","ajuste fin de año","年末調整"]},
{"label":"Deducción por familiares y cónyuge","href":"vida-tramites.html#fuyo","terms":["Deducción por familiares y cónyuge","fuyo","fuuyo","fuyo kojo","descarga familiar","deduccion familiar","dependientes","deduccion conyuge","扶養控除","配偶者控除"]},
{"label":"Devolución de impuestos","href":"vida-tramites.html#kanpu","terms":["Devolución de impuestos","kanpu","kanpu shinkoku","devolucion impuestos","reembolso impuestos","還付申告"]},
{"label":"Declaración azul y blanca para independientes","href":"vida-tramites.html#aoiro","terms":["Declaración azul y blanca para independientes","aoiro","shiroiro","aoiro shinkoku","shiroiro shinkoku","autonomo","independiente","青色申告","白色申告"]},
{"label":"Otros impuestos frecuentes","href":"vida-tramites.html#otros-impuestos","terms":["Otros impuestos frecuentes","shohizei","consumo","iva","jidoshazei","impuesto auto","impuesto vehiculo","消費税","自動車税","軽自動車税"]},
{"label":"🏛️ Certificados de alcaldía y otros organismos","href":"vida-tramites.html#certificados","terms":["certificados","certificados alcaldia","documentos municipales","certificados municipales"]},
{"label":"Certificado de residencia","href":"vida-tramites.html#juminhyo","terms":["Certificado de residencia","juminhyo","jumingyou","juminhyou","jumimyo","juminhio","certificado residencia","registro domicilio","住民票"]},
{"label":"Certificado de tributación","href":"vida-tramites.html#kazei","terms":["Certificado de tributación","kazei","kazei shomei","kazei shomeisho","certificado tributacion","certificado impuestos","課税証明書"]},
{"label":"Certificado de no tributación","href":"vida-tramites.html#hikazei","terms":["Certificado de no tributación","hikazei","hikazei shomeisho","certificado no tributacion","exento municipal","非課税証明書"]},
{"label":"Certificado de pago de impuestos","href":"vida-tramites.html#nozei","terms":["Certificado de pago de impuestos","nozei","nozei shomei","nozei shomeisho","certificado pago impuestos","certificado deuda","納税証明書"]},
{"label":"Certificado de ingresos","href":"vida-tramites.html#shotoku","terms":["Certificado de ingresos","shotoku shomei","shotoku shomeisho","certificado ingresos","所得証明書"]},
{"label":"Certificado de sello registrado","href":"vida-tramites.html#inkan","terms":["Certificado de sello registrado","inkan","inkan shomei","inkan shomeisho","inkan toroku","jitsuin","certificado sello","印鑑証明書","印鑑登録証明書"]},
{"label":"Registro familiar y certificados de matrimonio, nacimiento y defunción","href":"vida-tramites.html#koseki","terms":["Registro familiar y certificados de matrimonio, nacimiento y defunción","koseki","juri shomeisho","certificado matrimonio","certificado nacimiento","certificado defuncion","戸籍","受理証明書"]},
{"label":"Otros certificados municipales","href":"vida-tramites.html#otros-certificados","terms":["Otros certificados municipales","juminhyo kisai","johyo","hyoka shomeisho","certificado valoracion","住民票記載事項証明書","除票","評価証明書"]},
{"label":"💼 Documentos del trabajo y desempleo","href":"vida-tramites.html#documentos-trabajo","terms":["documentos laborales","documentos trabajo","certificados laborales"]},
{"label":"Certificado anual de ingresos y retenciones","href":"vida-tramites.html#gensen","terms":["Certificado anual de ingresos y retenciones","gensen","gensen choshuhyo","gensen choushuuhyou","certificado retenciones","源泉徴収票"]},
{"label":"Certificado de trabajo","href":"vida-tramites.html#zaishoku","terms":["Certificado de trabajo","zaishoku shomeisho","shuro shomeisho","certificado trabajo","certificado empleo","在職証明書","就労証明書"]},
{"label":"Certificado de cese laboral","href":"vida-tramites.html#taishoku","terms":["Certificado de cese laboral","taishoku shomeisho","certificado cese","certificado retiro","退職証明書"]},
{"label":"Documento para desempleo","href":"vida-tramites.html#rishoku","terms":["Documento para desempleo","rishokuhyo","rishokuhyou","rishoku","certificado desempleo","documento desempleo","離職票"]},
{"label":"Certificado de pérdida de cobertura","href":"vida-tramites.html#shikaku","terms":["Certificado de pérdida de cobertura","shikaku soshitsu","certificado baja seguro","certificado perdida seguro","健康保険資格喪失証明書"]},
{"label":"Recibo de sueldo y contrato laboral","href":"vida-tramites.html#kyuyo","terms":["Recibo de sueldo y contrato laboral","kyuyo meisai","recibo sueldo","nomina","contrato laboral","給与明細","労働条件通知書"]},
{"label":"🏥 Beneficios médicos y de salud","href":"vida-tramites.html#prestaciones-medicas","terms":["beneficios salud","beneficios medicos","prestaciones medicas"]},
{"label":"Devolución por operaciones y gastos médicos elevados","href":"vida-tramites.html#kogaku","terms":["Devolución por operaciones y gastos médicos elevados","kogaku","kougaku ryoyohi","kogaku ryoyohi","kogaku ryouyouhi","devolucion operacion","reembolso operacion","operacion cara","gastos medicos elevados","高額療養費","限度額適用認定証"]},
{"label":"Deducción fiscal por gastos médicos","href":"vida-tramites.html#iryo","terms":["Deducción fiscal por gastos médicos","iryo hi kojo","iryouhi koujo","iryohi kojo","iryo kojo","deduccion gastos medicos","devolucion gastos medicos","医療費控除"]},
{"label":"Subsidio por enfermedad o lesión no laboral","href":"vida-tramites.html#shobyo","terms":["Subsidio por enfermedad o lesión no laboral","shobyo teatekin","shoubyou teatekin","subsidio enfermedad","baja medica","sueldo enfermedad","傷病手当金"]},
{"label":"Ayuda por parto","href":"vida-tramites.html#shussan","terms":["Ayuda por parto","shussan","shussan ikuji ichijikin","ayuda parto","bono nacimiento","出産育児一時金"]},
{"label":"Subsidio por baja de maternidad","href":"vida-tramites.html#shussan-teate","terms":["Subsidio por baja de maternidad","shussan teatekin","subsidio maternidad","baja maternidad","出産手当金"]},
{"label":"Reembolso por atención pagada íntegramente","href":"vida-tramites.html#ryoyohi","terms":["Reembolso por atención pagada íntegramente","ryoyohi","ryouyouhi","reembolso seguro","pague 100 hospital","療養費"]},
{"label":"Discapacidad y pensión por invalidez","href":"vida-tramites.html#discapacidad","terms":["Discapacidad y pensión por invalidez","shogai nenkin","shougai nenkin","shogaisha techo","discapacidad","invalidez","障害年金","障害者手帳"]},
{"label":"Vacunación, revisiones y ayudas médicas municipales","href":"vida-tramites.html#salud-local","terms":["Vacunación, revisiones y ayudas médicas municipales","yobo sesshu","kenshin","iryo hi josei","vacunas","chequeo medico","ayuda medica niños","予防接種","健診","医療費助成"]},
{"label":"🤝 Ayudas sociales y familiares","href":"vida-tramites.html#ayudas-sociales","terms":["ayudas sociales","beneficios sociales","ayudas economicas"]},
{"label":"Asistencia pública de subsistencia","href":"vida-tramites.html#seikatsu","terms":["Asistencia pública de subsistencia","seikatsu hogo","seikatsuhogo","ayuda social","asistencia social","sin ingresos","生活保護"]},
{"label":"Ayuda para alquiler y vivienda","href":"vida-tramites.html#jukyo","terms":["Ayuda para alquiler y vivienda","jukyo kakuho kyufukin","juukyo kakuho kyuufukin","ayuda alquiler","subsidio alquiler","住居確保給付金"]},
{"label":"Ayuda económica por hijos","href":"vida-tramites.html#jido","terms":["Ayuda económica por hijos","jido teate","jidou teate","ayuda hijos","bono hijos","児童手当"]},
{"label":"Ayuda para gastos escolares","href":"vida-tramites.html#shugaku","terms":["Ayuda para gastos escolares","shugaku enjo","shuugaku enjo","ayuda escolar","beca escolar","就学援助"]},
{"label":"Reducciones de cotizaciones y apoyo a deudas","href":"vida-tramites.html#reducciones","terms":["Reducciones de cotizaciones y apoyo a deudas","genmen","nenkin menjo","exencion nenkin","reduccion kokumin","seguro atrasado","保険料減免","年金免除"]},
{"label":"🚘 Licencia de conducir y permisos internacionales","href":"vida-tramites.html#licencias","terms":["licencias","licencias conducir","licencias de conducir"]},
{"label":"Obtener licencia japonesa desde cero","href":"vida-tramites.html#menkyo","terms":["Obtener licencia japonesa desde cero","menkyo","licencia conducir","licencia japonesa","sacar licencia","carnet conducir","運転免許証"]},
{"label":"Canje de licencia extranjera","href":"vida-tramites.html#gaitame","terms":["Canje de licencia extranjera","gaimen kirikae","gaikoku menkyo kirikae","canje licencia","hologacion licencia","homologacion licencia","cambio licencia","外国免許切替"]},
{"label":"Permiso internacional válido en Japón","href":"vida-tramites.html#internacional","terms":["Permiso internacional válido en Japón","permiso internacional","licencia internacional","carnet internacional","kokusai menkyo","international driving permit","idp","ginebra","viena","国際運転免許証"]},
{"label":"Países y convenios para conducir en Japón","href":"vida-tramites.html#convenios","terms":["Países y convenios para conducir en Japón","paises convenio licencia","paises licencia internacional","convenio conducir","licencia peruana","licencia boliviana","licencia brasileña","licencia española","convenio ginebra","ジュネーブ条約"]},

{"label":"🛡️ Salud y seguros en Japón","href":"seguros.html","terms":["seguros","seguro","salud y seguros","hoken","保険","seguro medico","seguridad social","seguros japon","cuanto cuesta seguro"]},
{"label":"Seguro Nacional de Salud (Kokumin Hoken)","href":"seguros.html#kokumin","terms":["kokumin","kokumin hoken","kokumin kenko hoken","kokuho","国民健康保険","国保","seguro nacional de salud","seguro nacional","cuota kokumin"]},
{"label":"Seguro social de empresa (Shakai Hoken)","href":"seguros.html#shakai","terms":["shakai","shakai hoken","shakai hoken cuota","社会保険","健康保険","kenko hoken","seguro social","seguro empresa","seguro medico empresa"]},
{"label":"Continuación voluntaria (Nin'i Keizoku)","href":"seguros.html#nin-i-keizoku","terms":["nini keizoku","nin i keizoku","任意継続","continuacion voluntaria","seguro al dejar trabajo"]},
{"label":"Seguro de desempleo (Koyō Hoken)","href":"seguros.html#koyo","terms":["koyo","koyo hoken","雇用保険","seguro desempleo","seguro de desempleo","desempleo","paro","subsidio desempleo","shitsugyo","失業保険"]},
{"label":"Seguro de accidentes laborales (Rōsai)","href":"seguros.html#rosai","terms":["rosai","rossai","rousai","roosai","rosai hoken","労災","労災保険","seguro accidente laboral","seguro de accidentes laborales","accidente trabajo","accidente laboral"]},
{"label":"Pensión nacional (Kokumin Nenkin)","href":"seguros.html#kokumin-nenkin","terms":["kokumin nenkin","国民年金","nenkin","pension","pensiones","pension nacional","jubilacion","pension vejez","seguro vejez","年金","cuota nenkin"]},
{"label":"Pensión de empleados (Kōsei Nenkin)","href":"seguros.html#kosei-nenkin","terms":["kosei nenkin","kousei nenkin","厚生年金","pension empleados","pension empresa","pension trabajadores"]},
{"label":"Seguro de cuidados (Kaigo Hoken)","href":"seguros.html#kaigo","terms":["kaigo","kaigo hoken","介護保険","seguro cuidados","cuidados larga duracion","seguro dependencia","seguro ancianos"]},
{"label":"Seguro médico de mayores de 75 años","href":"seguros.html#75-anos","terms":["75 años","seguro mayores 75","seguro medico mayores","koki koreisha","kouki koureisha","後期高齢者医療制度"]},
{"label":"Seguro obligatorio de automóvil","href":"seguros.html#jibaiseki","terms":["jibaiseki","jibaiseki hoken","自賠責","自賠責保険","seguro obligatorio coche","seguro obligatorio auto","seguro obligatorio automovil"]},
{"label":"Seguro voluntario de automóvil","href":"seguros.html#nin-i-hoken","terms":["nini hoken","nin i hoken","任意保険","seguro auto","seguro coche","seguro voluntario automovil"]},
{"label":"Seguro de viaje","href":"seguros.html#viaje","terms":["seguro viaje","seguro de viaje","seguro turista","旅行保険","ryoko hoken"]},
{"label":"Seguro de vida y médico privado","href":"seguros.html#vida","terms":["seguro vida","seguro de vida","seimei hoken","生命保険","seguro medico privado","医療保険"]},
{"label":"Seguro de hogar, incendio y terremoto","href":"seguros.html#vivienda","terms":["seguro vivienda","seguro hogar","seguro incendio","seguro terremoto","火災保険","地震保険","kasai hoken","jishin hoken"]},
{"label":"Seguro de responsabilidad civil","href":"seguros.html#responsabilidad","terms":["seguro responsabilidad civil","seguro bicicleta","個人賠償責任保険","kojin baisho sekinin hoken"]},

{label:'🛍️ Tax Free: devolución de impuestos para turistas (normas 2026)',href:'tax-free.html',terms:['tax free','taxfree','tax-free','tax refund','taxrefund','menzei','免税','compras sin impuestos','devolucion de impuestos','devolucion del impuesto','devolucion iva','iva japon','impuestos compras turistas','comprar sin impuestos','compras libres de impuestos','reembolso impuestos','reembolso de impuestos','exencion impuestos turista','exencion de impuestos','tax free japon','devolucion impuestos aeropuerto']},

{label:'🚓 Perdido, extraviado u objeto perdido: ayuda policial',key:'policia',terms:['perdido','perdida','extraviado','extraviada','extravio','me perdi','estoy perdido','me he perdido','objeto perdido','perdi mi cartera','perdi mi pasaporte']},
{label:'🧭 Qué hacer si te pierdes en una estación',href:'videoteca.html#video-estacion',terms:['perderse en una estacion','perdido en estacion','no encuentro salida estacion']},
{label:'🌸 Paseos y excursiones por Japón',href:'turismo.html',terms:['paseo','paseos','pasear','salir de paseo','ir de paseo','excursion','excursiones']},
{label:'🏥 Hospitales y atención médica',key:'salud',terms:['hos','hospital','hospitales','clinica','medico']},
{label:'🏨 Hoteles y alojamiento',href:'reservas.html#hoteles',terms:['hotel','hoteles','hospedaje','hostal','alojamiento']},
{label:'👨‍👩‍👧 Viajar con niños y familias',href:'reservas.html#familia',terms:['viaje con niños','viajar con niños','viajar con ninos','viaje con ninos','viaje familiar','viajar en familia']},
{label:'🧑 Actividades para adultos y parejas',href:'reservas.html#adultos',terms:['viaje con adultos','viajar con adultos','adultos','viaje para adultos','viaje en pareja']},
{label:'♿ Viajes accesibles y personas con discapacidad',href:'reservas.html#accesibilidad-viaje',terms:['viaje con discapacitados','viajar con discapacitados','viaje con discapacidad','viajar con discapacidad','viaje accesible','accesibilidad','silla de ruedas','personas con discapacidad','movilidad reducida']},
{label:'🧳 Preparar viaje con mascotas: consulta la planificación',href:'planifica.html',terms:['viaje con mascotas','viajar con mascotas','viajar con perro','viaje con perro','mascotas','perros en viaje','viajar con gato']},
{label:'🚒 Incendio, fuego o humo: emergencias y bomberos (119)',key:'emergencia',terms:['incendio','incendios','emergencia en incendio','emergencia incendio','fuego','bomberos','llamar bomberos','humo','119']},
{label:'🏛️ Ayuntamiento, alcaldía y trámites municipales',key:'tramites',terms:['alcaldia','ayuntamiento','municipalidad','oficina municipal','city hall','shiyakusho','yakuba','municipio']},
{label:'🍱 Comida y opciones económicas',href:'index.html#ayuda-comida',terms:['comida','comer','almuerzo','desayuno','cena','desayunar','almorzar','cenar','comer barato','donde comer']},
{label:'🍣 Restaurantes y gastronomía',href:'reservas.html#restaurantes',terms:['restaurantes para comer','restaurante','restaurantes','reservar mesa']},
];
const primary=[
...consultasUsuario,
{label:'🏨 Hoteles y alojamientos',href:'reservas.html#hoteles',terms:['hotel','hoteles','alojamiento','hospedaje','hostal','ryokan']},
...routes.filter(r=>r.key||r.screen||r.weather||['turismo.html','reservas.html','planifica.html','trabajo.html','japones.html','descubre-japon.html','noticias.html','videoteca.html','comentarios.html'].includes(r.href)).filter(r=>r.key!=='alojamiento')
];
const synonyms={apps:'app',aplicaciones:'aplicacion',aplicativos:'aplicacion',taducir:'traducir',traductores:'traductor',traducciones:'traduccion',japonesa:'japones',japonesas:'japones',libros:'libro',guias:'guia',atraccion:'atracciones',atractivo:'atracciones',paseos:'turismo',pasear:'turismo',visitas:'turismo',visitar:'turismo',conocer:'descubre',conociendo:'descubre',noticia:'noticias',empleos:'empleo',trabajar:'trabajo',medicinas:'medicamentos',medicina:'medicamentos',hospitales:'hospital',visados:'visa',tramites:'tramite',trenes:'tren',restaurantes:'restaurante',hoteles:'hotel',policial:'policia',documentos:'documento',prefecturas:'prefectura'};
const words=q=>norm(q).split(' ').filter(w=>w.length>1&&!['de','del','la','el','los','las','en','un','una','para','por','que','como','quiero','sobre','japon'].includes(w)).map(w=>synonyms[w]||w);
let entries=[];
function routeURL(r){return r.href|| (r.key?'#ayuda-'+r.key : r.screen?'#'+r.screen:r.weather?'#pantallaTurismo':'#inicio');}
function score(q,record,route=false){
 const title=norm(record.title||record.label),terms=(record.terms||[]).map(norm),body=norm(record.text||'');
 const qs=words(q);if(!qs.length)return q===title?180:0;
 const tokens=s=>s.split(' ').map(w=>synonyms[w]||w);
 const matches=(w,t)=>t===w||(w.length>=2&&t.startsWith(w));
 const titleMatch=qs.every(w=>tokens(title).some(t=>matches(w,t)));
 const termMatch=terms.some(t=>qs.every(w=>tokens(t).some(x=>matches(w,x))));
 if(qs.length===1&&/^reservas\.html#alojamiento-[a-z]/.test(record.href||record.url||'')&&/^(hot|hotel|aloj|alojamiento|hosp)/.test(q))return 0;
 if(primary.includes(record)&&terms.some(t=>t===q))return 1200;
 if(primary.includes(record)&&q.length>=2&&!q.includes(' ')&&terms.some(t=>t.startsWith(q)))return 850;
 if(q===title)return 320;
 if(route&&terms.some(t=>t===q))return 300;
 if(titleMatch)return 240;
 if(termMatch)return 180;
 if(q.length<4)return 0;
 if(qs.every(w=>tokens(body).includes(w)))return 30;
 return 0;

}
function showScreen(id){if(typeof window.aijMostrarPantalla==='function')window.aijMostrarPantalla(id,false);}
function openWeather(ev){
 if(typeof window.aijMostrarPantalla!=='function')return;
 ev.preventDefault();
 window.aijMostrarPantalla('pantallaTurismo');
 document.getElementById('aij-weather')?.scrollIntoView({block:'start'});
}
function contact(){status.textContent='No encontramos información específica sobre ese tema. Puedes consultarnos directamente:';const p=document.createElement('p');const a=document.createElement('a');a.href='mailto:ayudainmediataenjapon@gmail.com';a.textContent='✉️ Correo';const b=document.createElement('a');b.href='https://wa.me/819084462319';b.target='_blank';b.rel='noopener noreferrer';b.textContent='💬 WhatsApp';p.append(a,' · ',b);results.append(p);}

// Usa el mismo normalizador para los términos en japonés y para la consulta.
const residenceCardJapanese = norm('在留カード');
const mentionsResidenceCard = q =>
 q.includes(residenceCardJapanese) ||
 /\b(?:(?:tarjeta|carnet|carne|carnete) (?:de )?(?:extranjero|residencia)|zairyu(?: (?:card|kado|kaado))?(?! (?:shikaku|kikan)))\b/.test(q);
const requestsLostCard = q =>
 /\b(?:perd(?:i|io|iste|imos|ieron|er|ida|ido|idas|idos)|pierd(?:o|a|e)|extravi\w*|rob(?:o|aron|ada|ado)|desaparec\w*|no (?:la |lo )?(?:encuentro|encontre)|reposicion)\b/.test(q) ||
 /(?:紛失|盗難)/.test(q);

// Mientras el aviso esté vigente, abrir la ficha en Noticias; después, JR Central.
const nozomiNoticeEnd = Date.parse('2027-01-12T00:00:00+09:00');
const nozomiJapanese = norm('のぞみ');
const currentNozomiRoute = () => Date.now() < nozomiNoticeEnd
 ? [['🚄 Nozomi: fechas y reservas de Año Nuevo','noticias.html#nozomi-reservas']]
 : [['🚄 Nozomi: fechas y reservas oficiales de JR Central','https://global.jr-central.co.jp/en/nozomi/']];
const cityTravelQuery=q=>/^(?:toyama|toyama ciudad|kansui|parque kansui|fugan|museo de vidrio toyama|toyama kirari|iwase|toyama black|masu sushi|富山市|環水公園|富山市カ ラス美術館|岩瀬|tateyama|ruta alpina tateyama kurobe|tateyama kurobe|murodo|mikurigaike|yuki no otani|pared de nieve|presa kurobe|kurobe gorge|tren kurobe|unazuki|立山|室堂|雪の大谷|黒部タ ム|黒部峡谷|takaoka|zuiryuji|zuiryu ji|kanayamachi|kanaya machi|gran buda de takaoka|mikurumayama|takaoka cobre|doraemon takaoka|amaharashi|高岡|瑞龍寺|金屋町|高岡大仏|御車山|雨晴海岸|niigata|niigata ciudad|bandai bridge|puente bandai|shinano|toki messe|pier bandai|furumachi|geigi|befco|ponshukan niigata|新潟市|萬代橋|信濃川|朱鷺メッセ|ヒ アbandai|古町|sado|isla de sado|ryotsu|aikawa|sado kinzan|mina de sado|doyu no warito|shukunegi|tarai bune|kodo taiko|佐渡|佐渡金山|両津|相川|宿根木|たらい舟|yuzawa|echigo yuzawa|gala yuzawa|yuzawa kogen|yukigunikan|komako no yu|esqui yuzawa|nieve yuzawa|湯沢|越後湯沢|カ ーラ湯沢|湯沢高原|雪国館|駒子の湯|yokohama|minato mirai|minatomirai|sakuragicho|chinatown yokohama|akarenga|aka renga soko|red brick warehouse|cup noodles museum yokohama|yamashita park|osanbashi|横浜|みなとみらい|横浜中華街|赤レンガ倉庫|山下公園|kamakura|enoshima|gran buda de kamakura|daibutsu|kotoku in|kotokuin|hase dera|hasedera|tsurugaoka hachimangu|komachi dori|enoden|noriorikun|sea candle|shonan jewel|shirasu don|鎌倉|江の島|江ノ島|鎌倉大仏|高徳院|長谷寺|鶴岡八幡宮|江ノ電|湘南の宝石|hakone|hakone yumoto|gora|owakudani|lago ashi|ashinoko|togendai|sounzan|hakone freepass|hakone ekiden|kurotamago|yosegi zaiku|hakone open air museum|箱根|箱根湯本|強羅|大涌谷|芦ノ湖|桃源台|早雲山|箱根駅伝|黒たまご|centro y este de tokio|centro de tokio|asakusa|sensoji|senso ji|kaminarimon|nakamise|ueno|ginza|tokyo skytree|tokio skytree|skytree|sumida|ameyoko|shibuya|shinjuku|shibuya y shinjuku|harajuku|meiji jingu|shinjuku gyoen|shibuya sky|hachiko|takeshita dori|hachioji|takao|monte takao|takaosanguchi|yakuoin|yakuo in|takao 599 museum|tororo soba|tenguyaki|浅草|浅草寺|雷門|仲見世|上野|銀座|東京スカイツリー|墨田|アメ横|渋谷|新宿|原宿|明治神宮|新宿御苑|渋谷スカイ|ハチ公|八王子|高尾山|高尾山口|薬王院|urayasu|maihama|tokyo disney resort|tokyo disneyland|tokyo disneysea|disneyland|disneysea|urayasu sansha matsuri|sogo koen urayasu|narita|naritasan|narita san|shinshoji|shinsho ji|omotesando narita|naritasan omotesando|kamogawa|awa kamogawa|kamogawa sea world|maebara|yokonagisa|oyama senmaida|oraga don|tanada no akari|浦安|舞浜|東京ディズニーリゾート|東京ディズニーランド|東京ディズニーシー|浦安三社祭|成田|成田山|新勝寺|成田山表参道|鴨川|安房鴨川|鴨川シーワールド|前原海岸|大山千枚田|おらが丼|kawagoe|koedo|kurazukuri|toki no kane|kashiya yokocho|kawagoe hikawa|kawagoe matsuri|chichibu|nagatoro|chichibu y nagatoro|iwadatami|hodosan|chichibu yomatsuri|kotatsu nagatoro|川越|小江戸|時の鐘|蔵造り|菓子屋横丁|秩父|長瀞|岩畳|宝登山|秩父夜祭|秩父神社|kusatsu|kusatsu onsen|yubatake|yumomi|netsunoyu|sainokawara|naganohara kusatsuguchi|takasaki|shorinzan|darumaji|daruma ji|byakue dai kannon|kannon de takasaki|takasaki daruma|takasaki pasta|草津温泉|湯畑|湯もみ|熱乃湯|西の河原公園|高崎|少林山達磨寺|高崎だるま|白衣大観音|nikko|toshogu|tosho gu|chuzenji|kegon|okunikko|shinkyo|ashikaga|ashikaga flower park|ashikaga gakko|ashikaga gakkou|orihime|flower fantasy|日光|東照宮|中禅寺湖|華厳の滝|奥日光|神橋|足利|あしかがフラワーパーク|足利学校|織姫神社|mito|kairakuen|kairaku en|senba|kodokan|hitachinaka|hitachi seaside park|nakaminato|ajigaura|hoshiimo|水戸|偕楽園|千波湖|弘道館|ひたちなか|ひたち海浜公園|那珂湊|阿字ヶ浦|ほしいも神社|otaru|sapporo|hakodate|furano|biei|furano y biei|aomori|hirosaki|towada|oirase|morioka|hiraizumi|sendai|matsushima|akita|semboku|senboku|kakunodate|tazawako|tazawa|nyuto onsen|tsurunoyu|yamagata|yamadera|zao|risshakuji|obanazawa|ginzan onsen|ginzan|aizuwakamatsu|aizu wakamatsu|tsuruga|nanukamachi|nanokamachi|sazaedo|iimoriyama|shimogo|ouchi juku|ouchijuku|to no hetsuri|yunokami onsen|iwaki|onahama|aquamarine fukushima|hawaiians|yumoto|会津若松|鶴ヶ城|七日町|飯盛山|下郷|大内宿|塔のへつり|湯野上温泉|いわき|小名浜|アクアマリンふくしま|ハワイアンズ|秋田|仙北|角館|田沢湖|乳頭温泉|山形|山寺|蔵王|尾花沢|銀山温泉|盛岡|平泉|仙台|松島|青森|弘前|十和田|奥入瀬|小樽|札幌|函館|富良野|美瑛)(?: japon| hokkaido| tohoku| iwate| miyagi| akita| yamagata| fukushima| ibaraki| tochigi| gunma| saitama| chiba| tokio| tokyo| kanagawa| kanto| niigata| shinetsu| hokuriku| ciudad)?$/.test(q)||/\b(?:turismo|visitar|viaj\w*|gastronomia|comida|comer|festiv\w*|mapa|cultura|danza\w*|musica|hotel\w*|alojamiento|reservas?|crucero|canal|ramen|parque|torre|taller|mercado|itinerario|ruta|sushi|museo|lavanda|estanque|flores|calamar|castillo|lago|bus|autobus|neputa|nebuta|onsen|templo|samurai|termal\w*|acuario|piscina\w*|que ver)\b/.test(q)&&!/\b(?:urgencia\w*|enferm\w*|hospital\w*|clinica\w*|rob\w*|estaf\w*|accident\w*|perd\w*|cancel\w*|emergencia\w*)\b/.test(q);
const intentRules=[
 {match:q=>/(?:\b(?:clinica(?:s)?|hospital(?:es)?|medic[oa]s?|enferm\w*|urgencias?|consulta(?:s)?)\b.*\b(?:ano nuevo|fin de ano|festiv\w*|feriad\w*|cerrad\w*|abiert\w*)\b|\b(?:ano nuevo|fin de ano|festiv\w*|feriad\w*)\b.*\b(?:clinica(?:s)?|hospital(?:es)?|enferm\w*|medic[oa]s?|urgencias?)\b|休日診療)/.test(q),items:[['🏥 Clínica cerrada: qué hacer en festivos','seguros.html#clinicas-ano-nuevo'],['🎬 Vídeo: Clínica cerrada en Año Nuevo','videoteca.html#video-clinicas-ano-nuevo']]},
 {match:q=>/\b(?:estaf\w*|cobros? abusiv\w*|cuenta abusiv\w*|copa gratis|captadores?|botta?kuri)\b.*\b(?:tokio|tokyo|shinjuku|kabukicho|bar(?:es)?|local(?:es)?|copas?|noche|japon)\b|\b(?:tokio|tokyo|shinjuku|kabukicho|bar(?:es)?)\b.*\b(?:estaf\w*|cobros? abusiv\w*)\b|^cobros? abusiv\w*$|ぼったくり/.test(q),items:[['🚨 Evita cobros abusivos en Tokio','turismo.html#cobros-abusivos-tokio'],['🎬 Japón sin filtros: Una copa gratis','videoteca.html#video-cobros-abusivos-tokio']]},
 {match:q=>["aprender japones gratis","estudiar japones gratis","curso japones gratis","japones gratuito","aprender japones en espanol","japones para extranjeros","aprender japones para extranjeros","japones para hispanohablantes","aprender japones desde cero","aplicacion para aprender japones","aplicacion para estudiar japones","app para estudiar japones","aprender a escribir japones","japones para todos","japones para todos","aplicacion japones para todos","app japones para todos","apli japones","app para aprender japones","aplicacion para practicar japones","practica interactiva","practica de escritura","escribir japones","escritura japonesa","practicar hiragana","practicar katakana","practicar kanji","hiragana","katakana","kanji","orden de trazos","trazos japoneses","pronunciacion japonesa","gramatica japonesa","practicar escritura japonesa","aprender hiragana","aprender katakana","aprender kanji","escribir kanji","escribir hiragana","escribir katakana","practicar frases japonesas","japones gratis","aplicacion gratuita de japones","romaji","ひらがな","カタカナ","漢字"].includes(q),items:[['✍️ Abrir Japonés para Todos · Aplicación gratuita','https://japones-para-todos-escritura.creamygrebe16384.chatgpt.site'],['📚 Práctica interactiva en nuestra guía','japones.html#practica-interactiva'],['🪭 Curso de japonés para principiantes','curso-japones-principiantes.html']]},
 {match:q=>/\b(?:tren(?:es)?|shinkansen|nozomi)\b/.test(q)&&/\b(?:nieve|nevadas?|nevo)\b/.test(q)&&/\b(?:cancel\w*|suspend\w*|suspensi\w*|retras\w*|no (?:sale|salen|circula|circulan))\b/.test(q),items:[
  ['🚆 ¿Tu tren se canceló por la nieve en Japón?','videoteca.html#video-tren-cancelado-nieve']]},
 {match:q=>/\bultimo tren\b/.test(q)&&/\b(?:perd\w*|pierd\w*|no alcanc\w*|se me fue|no llegue)\b/.test(q),items:[
  ['🚉 Perdí el último tren: qué hacer y qué decir','cuadernillo-japones-01.html#ficha-ultimo-tren']]},
 {match:q=>/\bnozomi\b/.test(q)||q.includes(nozomiJapanese),items:currentNozomiRoute},
 {match:q=>/\b(?:pasaport(?:e|es)|pasapote|pasporte)\b/.test(q)&&/\b(?:perd\w*|extravi\w*|rob\w*|desaparec\w*|no encuentro)\b/.test(q),items:[
  ['🛂 Perdí mi pasaporte: policía y embajada o consulado','#faq-pasaporte'],
  ['🚓 Cómo declarar la pérdida ante la policía','index.html#ayuda-perdidas'],
  ['Vídeo: Policía en Japón','videoteca.html#video-policia']]},
 {match:q=>mentionsResidenceCard(q)&&requestsLostCard(q),items:[
  ['🪪 Perdí mi tarjeta de residencia: cómo pedir otra','vida-tramites.html#reponer-tarjeta-residencia'],
  ['🚓 Cómo declarar la pérdida o el robo ante la policía','index.html#ayuda-perdidas']]},
 {match:q=>/^(?:(?:donde (?:queda|esta) )?(?:el |la )?)?(?:alcaldia|ayuntamiento|ayuntamieto|municipalidad|oficina municipal|city hall|shiyakusho|yakuba)$/.test(q),items:[
  ['🏛️ Ayuntamiento, alcaldía y trámites municipales','index.html#ayuda-tramites'],
  ['🏛️ Certificados de alcaldía y otros organismos','vida-tramites.html#certificados'],
  ['Vídeo: Registrar o cambiar tu domicilio','videoteca.html#video-tramites-municipales']]},
 {match:q=>q===residenceCardJapanese||/^(?:(?:que es|renovar|reponer) )?(?:(?:mi|la|el) )?(?:(?:carnet|carne|carnet[e]?|tarjeta) (?:de )?(?:extranjero|residencia)|zairyu(?: card)?)(?: en japon)?$/.test(q),items:[
  ['🪪 Tarjeta de residencia (Zairyū Card): guía y trámites','index.html#ayuda-tarjeta-residencia'],
  ['📰 Novedades de las tarjetas de residencia','noticias.html#noticias-residencia']]},
 {match:q=>/^(?:farmacia(?:s)?|faramcia|farmcia|drogueria|(?:donde )?(?:puedo )?comprar (?:medicamentos|medicinas|medicina)(?: en japon)?)$/.test(q),items:[
  ['💊 Farmacias en Japón: dónde comprar medicamentos','seguros.html#farmacias-medicamentos'],
  ['Vídeo: Farmacias en Japón','videoteca.html#video-farmacias'],
  ['🏥 Japonés para salud y farmacia','curso-japones-principiantes.html#leccion-10']]},
 {match:q=>/^(?:(?:viaj(?:o|ar|e|amos) )?con nin(?:o|os|as)|viaj(?:o|ar|e|amos) en familia|viaje familiar)(?: (?:a|en|por) japon)?$/.test(q),items:[
  ['👨‍👩‍👧 Viajar con niños y familias','reservas.html#familia'],
  ['🧳 Planifica tu viaje a Japón','planifica.html']]},
 {match:q=>/^(?:(?:como|quiero) )?(?:pedir|pido|pida) (?:la )?(?:cuenta|cuetna)(?: en japones)?$/.test(q),items:[
  ['🍜 Cómo pedir la cuenta en japonés','japones.html#art-cuenta'],
  ['Vídeo: Cómo pedir la cuenta','videoteca.html#video-cuenta']]}



, {match:q=>/\b(?:toyama|kansui|toyama kirari|museo de vidrio)\b/.test(q)&&/\b(?:ano nuevo|fin de ano|cierre\w*|cerrad\w*|iluminacion|horario\w*)\b/.test(q)&&!/\b(?:aeropuerto|emergencia\w*|hospital\w*|pasaporte)\b/.test(q),items:[['🎉 Toyama: Año Nuevo y cierres del museo','turismo.html#toyama-festivales'],['📍 Parque Kansui y centro urbano','turismo.html#ciudad-toyama']]}
, {match:q=>(/\b(?:tateyama|ruta alpina|murodo|yuki no otani|kurobe gorge|tren kurobe|unazuki|pared de nieve)\b|立山|室堂|雪の大谷|黒部峡谷/.test(q))&&(/\b(?:temporada|apertura|abre|cerrad\w*|cierre\w*|2027|nieve|abril|mayo)\b/.test(q)||/黒部峡谷/.test(q))&&!/\b(?:emergencia\w*|pasaporte|hospital\w*)\b/.test(q),items:[['🎉 Tateyama: calendario alpino y tren de Kurobe','turismo.html#tateyama-festivales'],['🎟️ Precios y reservas 2027','turismo.html#tateyama-reservas']]}
, {match:q=>/\b(?:tateyama|ruta alpina|murodo|presa kurobe|kurobe gorge|tren kurobe)\b/.test(q)&&/\b(?:precio\w*|tarifa\w*|reserva\w*|entrada\w*|billete\w*)\b/.test(q),items:[['🎟️ Ruta alpina Tateyama: precios y reservas','turismo.html#tateyama-reservas']]}
, {match:q=>/\b(?:takaoka|zuiryuji|zuiryu ji|mikurumayama|kanayamachi|kanaya machi)\b/.test(q)&&/\b(?:precio\w*|tarifa\w*|entrada\w*|reserva\w*)\b/.test(q),items:[['🎟️ Takaoka: precios del templo, museo y taller','turismo.html#takaoka-reservas']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:tateyama|ruta alpina|murodo|mikurigaike|yuki no otani|presa kurobe|kurobe gorge|tren kurobe|unazuki)\b/.test(q)||/立山|室堂|雪の大谷|黒部ダム|黒部峡谷/.test(q))&&!/\b(?:emergencia\w*|aeropuerto|pasaporte|hospital\w*)\b/.test(q),items:[['📍 Tateyama: ruta alpina y presa Kurobe','turismo.html#ciudad-tateyama'],['🎉 Temporada y apertura','turismo.html#tateyama-festivales']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:takaoka|zuiryuji|zuiryu ji|kanayamachi|kanaya machi|mikurumayama|amaharashi)\b/.test(q)||/高岡|瑞龍寺|金屋町|御車山|雨晴海岸/.test(q))&&!/\b(?:emergencia\w*|aeropuerto|pasaporte|hospital\w*)\b/.test(q),items:[['📍 Takaoka: templos, fundición y artesanía','turismo.html#ciudad-takaoka'],['🎟️ Precios y reservas','turismo.html#takaoka-reservas']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:toyama|kansui|fugan|toyama kirari|iwase|masu sushi)\b/.test(q)||/富山市|環水公園|富山市ガラス美術館|岩瀬/.test(q))&&!/\b(?:tateyama|takaoka|kurobe|emergencia\w*|aeropuerto|pasaporte|hospital\w*)\b/.test(q),items:[['📍 Toyama ciudad: Kansui, museo y gastronomía','turismo.html#ciudad-toyama'],['🗾 Prefectura de Toyama','turismo.html#pref-toyama']]}
, {match:q=>/\b(?:mina(?:s)? (?:de )?(?:oro (?:de )?)?sado|sado kinzan|sado gold mine)\b|佐渡金山/.test(q)&&/\b(?:precio\w*|tarifa\w*|entrada\w*|reserva\w*|horario\w*|2027)\b|料金|入場/.test(q),items:[['🎟️ Sado: nuevas tarifas de la mina en 2027','turismo.html#sado-reservas']]}
, {match:q=>/\b(?:sado|ryotsu)\b/.test(q)&&/\b(?:ferry|barco|jetfoil|puerto)\b/.test(q)&&!/\b(?:emergencia\w*|pasaporte|perd\w*)\b/.test(q),items:[['🚢 Sado: ferry y cómo llegar','turismo.html#sado-llegar'],['🎟️ Sado: tarifas y reservas','turismo.html#sado-reservas']]}
, {match:q=>/\b(?:niigata|toki messe)\b/.test(q)&&/\b(?:ano nuevo|fin de ano|bus turistico|autobus turistico|iluminacion)\b/.test(q)&&!/\b(?:clinica\w*|hospital\w*|urgencia\w*|emergencia\w*)\b/.test(q),items:[['🎉 Niigata: horarios y avisos de Año Nuevo','turismo.html#niigata-festivales']]}
, {match:q=>/\b(?:gala yuzawa|echigo yuzawa|yuzawa kogen|yuzawa)\b/.test(q)&&/\b(?:ski|esqui|nieve|precio\w*|tarifa\w*|entrada\w*|pase\w*)\b/.test(q)&&!/\b(?:cancel\w*|perd\w*|emergencia\w*)\b/.test(q),items:[['🎿 Yuzawa: temporada y estado de pistas','turismo.html#yuzawa-festivales'],['🎟️ Yuzawa: precios y reservas','turismo.html#yuzawa-reservas']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:sado|ryotsu|aikawa|sado kinzan|doyu no warito|shukunegi|tarai bune|kodo taiko)\b/.test(q)||/佐渡|両津|相川|宿根木|たらい舟/.test(q))&&!/\b(?:emergencia\w*|aeropuerto|pasaporte)\b/.test(q),items:[['📍 Isla de Sado: minas, taiko y costa','turismo.html#ciudad-sado'],['🎟️ Tarifas y reservas','turismo.html#sado-reservas']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:yuzawa|echigo yuzawa|gala yuzawa|yuzawa kogen|yukigunikan|komako no yu)\b/.test(q)||/湯沢|雪国館|駒子の湯/.test(q))&&!/\b(?:emergencia\w*|aeropuerto|pasaporte|cancel\w*)\b/.test(q),items:[['📍 Yuzawa: nieve, onsen y montaña','turismo.html#ciudad-yuzawa'],['🎟️ Tarifas y reservas','turismo.html#yuzawa-reservas']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:niigata|bandai bridge|puente bandai|shinano|toki messe|pier bandai|furumachi|geigi|befco)\b/.test(q)||/新潟市|萬代橋|信濃川|朱鷺メッセ|ピアbandai|古町/.test(q))&&!/\b(?:sado|yuzawa|aeropuerto|pasaporte|emergencia\w*)\b/.test(q),items:[['📍 Niigata ciudad: puerto, río y gastronomía','turismo.html#ciudad-niigata'],['🗾 Prefectura de Niigata','turismo.html#pref-niigata']]}
, {match:q=>/\b(?:hakone ekiden|ekiden hakone|maraton de hakone|carrera de hakone)\b|箱根駅伝/.test(q),items:[['🎉 Hakone: aviso de transporte 2–3 enero','turismo.html#hakone-festivales'],['🚆 Cómo llegar y moverse por Hakone','turismo.html#hakone-llegar']]}
, {match:q=>/^(?:hakone freepass|pase hakone|freepass hakone|pase de hakone|hakone free pass)$/.test(q),items:[['🎟️ Hakone Freepass: comparar opciones','reservas.html#res-hakone-freepass'],['📍 Hakone: precios oficiales','turismo.html#hakone-reservas']]}
, {match:q=>/\b(?:gases? volc[aá]nicos?|asma|marcapasos)\b.*\b(?:hakone|owakudani)\b|\b(?:hakone|owakudani)\b.*\b(?:gases?|asma|marcapasos)\b|大涌谷.*ガス/.test(q),items:[['⚠️ Hakone: restricciones del teleférico y gases volcánicos','turismo.html#hakone-consejos']]}
, {match:q=>/\b(?:shonan jewel|iluminacion enoshima|enoshima iluminacion|luces enoshima)\b|湘南の宝石/.test(q),items:[['🎉 Enoshima: iluminaciones y temporada','turismo.html#kamakura-enoshima-festivales'],['📍 Kamakura y Enoshima','turismo.html#ciudad-kamakura-enoshima']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:yokohama|minato mirai|minatomirai|sakuragicho|akarenga|red brick warehouse|yamashita park|osanbashi)\b/.test(q)||/横浜|みなとみらい|赤レンガ倉庫|山下公園/.test(q))&&!/\b(?:aeropuerto|airport|haneda|narita|hakone|kamakura|enoshima|traslado\w*|pasaporte)\b|空港|箱根|鎌倉|江の島/.test(q),items:[['📍 Yokohama: Minato Mirai, Chinatown y puerto','turismo.html#ciudad-yokohama'],['🎟️ Alojamiento en Kanagawa','reservas.html#alojamiento-kanagawa']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:kamakura|enoshima|daibutsu|kotoku in|kotokuin|hase dera|hasedera|tsurugaoka hachimangu|enoden|noriorikun|sea candle|shirasu don)\b/.test(q)||/鎌倉|江の島|江ノ島|鎌倉大仏|高徳院|長谷寺|鶴岡八幡宮|江ノ電/.test(q))&&!/\b(?:aeropuerto|airport|pasaporte|hakone)\b|空港|箱根/.test(q),items:[['📍 Kamakura y Enoshima: Gran Buda y costa','turismo.html#ciudad-kamakura-enoshima'],['▶ Nuestro vídeo del Gran Buda','videoteca.html#video-kamakura']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:hakone|owakudani|ashinoko|lago ashi|togendai|sounzan|kurotamago|yosegi zaiku)\b/.test(q)||/箱根|強羅|大涌谷|芦ノ湖|桃源台|早雲山|黒たまご/.test(q))&&!/\b(?:aeropuerto|airport|haneda|narita|pasaporte|tour fuji hakone|excursion monte fuji|monte fuji y hakone desde tokio)\b|空港/.test(q),items:[['📍 Hakone: lago Ashi, Ōwakudani, museos y onsen','turismo.html#ciudad-hakone'],['🎟️ Hakone Freepass y reservas','reservas.html#res-hakone-freepass']]}
, {match:q=>/\b(?:museo nacional(?: de)? (?:tokio|tokyo)|tokyo national museum|museo nacional de ueno)\b|東京国立博物館/.test(q)||/\b(?:equipaje|maleta\w*|consigna)\b.*\bueno\b/.test(q)||/\bueno\b.*\b(?:equipaje|maleta\w*|consigna)\b/.test(q),items:[['🏛️ Museo Nacional de Tokio: equipaje y horarios','turismo.html#museo-nacional-tokio'],['📍 Centro y este de Tokio','turismo.html#ciudad-tokio-centro-este'],['🧳 Consigna y envío de equipaje','reservas.html#equipaje']]}
, {match:q=>/\b(?:nochevieja|fin de ano|ano nuevo|cuenta regresiva|countdown)\b.*\bshibuya\b|\bshibuya\b.*\b(?:nochevieja|fin de ano|ano nuevo|cuenta regresiva|countdown)\b|渋谷.*(?:年末|カウントダウン)/.test(q),items:[['🎉 Shibuya: aviso de Año Nuevo y cuenta regresiva','turismo.html#tokio-shibuya-shinjuku-festivales']]}
, {match:q=>/^(?:shinjuku (?:a|hasta) (?:mt |monte )?takao|como llegar (?:al |a )?(?:monte )?takao(?: desde shinjuku)?)$/.test(q),items:[['🚆 Cómo llegar al monte Takao','turismo.html#hachioji-llegar'],['📍 Hachiōji: guía de Takao','turismo.html#ciudad-hachioji']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:asakusa|sensoji|senso ji|kaminarimon|nakamise|ueno|ginza|skytree|sumida|ameyoko|centro y este de tokio|centro de tokio)\b/.test(q)||/浅草|雷門|仲見世|上野|銀座|東京スカイツリー|墨田|アメ横/.test(q))&&!/\b(?:maleta\w*|equipaje|consigna|museo nacional|aeropuerto|airport|estafa\w*|hospital|gabu|perdid\w*|pasaporte)\b|東京国立博物館|空港/.test(q),items:[['📍 Centro y este de Tokio: Asakusa, Ueno, Ginza y Skytree','turismo.html#ciudad-tokio-centro-este'],['🎟️ Comparar atracciones','reservas.html#atracciones'],['🏛️ Museo Nacional de Tokio','turismo.html#museo-nacional-tokio']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:shibuya|shinjuku|harajuku|meiji jingu|hachiko|takeshita dori)\b/.test(q)||/渋谷|新宿|原宿|明治神宮|ハチ公/.test(q))&&!/\b(?:aeropuerto|airport|estafa\w*|cobros?|copa gratis|captador\w*|hospital|pasaporte|ultimo tren|tren cancelado|nochevieja|cuenta regresiva|takao|hachioji|takaosanguchi)\b|空港|ぼったくり|高尾山|八王子/.test(q),items:[['📍 Shibuya y Shinjuku: Harajuku, Meiji Jingū y jardines','turismo.html#ciudad-tokio-shibuya-shinjuku'],['🎟️ Comparar atracciones','reservas.html#atracciones'],['🚨 Evita cobros abusivos','turismo.html#cobros-abusivos-tokio']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:hachioji|takao|takaosanguchi|yakuoin|yakuo in|tenguyaki)\b/.test(q)||/八王子|高尾山|薬王院/.test(q)),items:[['📍 Hachiōji: monte Takao, Yakuō-in y naturaleza','turismo.html#ciudad-hachioji'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:urayasu|maihama|tokyo disney resort|disneyland|disneysea)\b/.test(q)||/浦安|舞浜|東京ディズニーリゾート|東京ディズニーランド|東京ディズニーシー/.test(q))&&!/\b(?:aeropuerto|airport|haneda|narita)\b|空港/.test(q),items:[['📍 Urayasu: Disney Resort, bahía y museo local','turismo.html#ciudad-urayasu'],['🎟️ Atracciones y reservas','reservas.html#atracciones']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:narita|naritasan|narita san|shinshoji|shinsho ji)\b/.test(q)||/成田|新勝寺/.test(q))&&!/\b(?:aeropuerto|airport|haneda|terminal\w*|vuelo\w*|equipaje|aduana|inmigracion|pasaporte|gabu|skyliner|traslado\w*|limousine)\b|空港|ターミナル|ガブ/.test(q),items:[['📍 Narita: Naritasan, Omotesandō y gastronomía','turismo.html#ciudad-narita'],['🐉 Gabu: llegada a Japón','videoteca.html#video-gabu-capitulo-1'],['🚆 Traslados del aeropuerto','reservas.html#traslados']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:kamogawa|awa kamogawa|maebara|yokonagisa|oyama senmaida|oraga don|tanada no akari)\b/.test(q)||/鴨川|前原海岸|大山千枚田|おらが丼/.test(q))&&!/\b(?:kyoto|kioto)\b|京都/.test(q),items:[['📍 Kamogawa: acuario, costa y arrozales','turismo.html#ciudad-kamogawa'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:kawagoe|koedo|kurazukuri|toki no kane|kashiya yokocho|kawagoe matsuri)\b/.test(q)||/川越|小江戸|時の鐘|蔵造り|菓子屋横丁/.test(q)),items:[['📍 Kawagoe: Koedo, campana y dulces','turismo.html#ciudad-kawagoe'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:chichibu|nagatoro|iwadatami|hodosan)\b/.test(q)||/秩父|長瀞|岩畳|宝登山/.test(q)),items:[['📍 Chichibu y Nagatoro: santuarios, río y Hōdosan','turismo.html#ciudad-chichibu-nagatoro'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:kusatsu onsen|kusatsu|yubatake|yumomi|netsunoyu|sainokawara|naganohara kusatsuguchi)\b/.test(q)||/草津温泉|湯畑|湯もみ|熱乃湯|西の河原公園/.test(q))&&!/\bshiga\b|滋賀/.test(q),items:[['📍 Kusatsu Onsen: Yubatake, yumomi y baños','turismo.html#ciudad-kusatsu'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:takasaki|shorinzan|darumaji|daruma ji|byakue dai kannon|kannon de takasaki)\b/.test(q)||/高崎|少林山達磨寺|白衣大観音/.test(q)),items:[['📍 Takasaki: daruma, Kannon y pasta','turismo.html#ciudad-takasaki'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:nikko|toshogu|tosho gu|chuzenji|kegon|okunikko|shinkyo)\b/.test(q)||/日光|東照宮|中禅寺湖|華厳の滝|奥日光|神橋/.test(q)),items:[['📍 Nikkō: Tōshō-gū, lago Chūzenji y catarata Kegon','turismo.html#ciudad-nikko'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:ashikaga|orihime|flower fantasy)\b/.test(q)||/足利|あしかがフラワーパーク|織姫神社/.test(q)),items:[['📍 Ashikaga: Flower Park y escuela histórica','turismo.html#ciudad-ashikaga'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:mito|kairakuen|kairaku en|senba|kodokan)\b/.test(q)||/水戸|偕楽園|千波湖|弘道館/.test(q)),items:[['📍 Mito: Kairakuen, lago Senba y Kōdōkan','turismo.html#ciudad-mito'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:hitachinaka|hitachi seaside park|nakaminato|ajigaura|hoshiimo)\b/.test(q)||/ひたちなか|ひたち海浜公園|那珂湊|阿字ヶ浦|ほしいも神社/.test(q)),items:[['📍 Hitachinaka: parque costero y mercado Nakaminato','turismo.html#ciudad-hitachinaka'],['🎬 Kantō: nuestro documental','descubre-japon.html#ep1-kanto']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:aizuwakamatsu|aizu wakamatsu|tsuruga|nanukamachi|nanokamachi|sazaedo|iimoriyama)\b/.test(q)||/会津若松|鶴ヶ城|七日町|飯盛山/.test(q)),items:[['📍 Aizuwakamatsu: castillo Tsuruga y Nanukamachi','turismo.html#ciudad-aizuwakamatsu'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:shimogo|ouchi juku|ouchijuku|to no hetsuri|yunokami)\b/.test(q)||/下郷|大内宿|塔のへつり|湯野上温泉/.test(q)),items:[['📍 Shimogō: Ōuchi-juku y Yunokami Onsen','turismo.html#ciudad-shimogo'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:iwaki|onahama|aquamarine fukushima|hawaiians|yumoto)\b/.test(q)||/いわき|小名浜|アクアマリンふくしま|ハワイアンズ/.test(q)),items:[['📍 Iwaki: Aquamarine Fukushima y Hawaiians','turismo.html#ciudad-iwaki'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]}
, {match:q=>cityTravelQuery(q)&&(/\b(?:semboku|senboku|kakunodate|tazawako|tazawa|nyuto|tsurunoyu)\b/.test(q)||/仙北|角館|田沢湖|乳頭温泉/.test(q)),items:[['📍 Semboku: Kakunodate, lago Tazawa y Nyūtō','turismo.html#ciudad-semboku'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\b(?:obanazawa|ginzan)\b/.test(q)||/尾花沢|銀山温泉/.test(q)),items:[['📍 Obanazawa y Ginzan Onsen','turismo.html#ciudad-obanazawa'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\b(?:yamadera|zao|risshakuji)\b/.test(q)||/山寺|蔵王/.test(q)),items:[['📍 Ciudad de Yamagata, Yamadera y Zaō','turismo.html#ciudad-yamagata'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\byamagata\b/.test(q)||q.includes('山形')),items:[['🗾 Prefectura de Yamagata','turismo.html#pref-yamagata'],['📍 Ciudad de Yamagata: guía turística','turismo.html#ciudad-yamagata'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\bakita\b/.test(q)||q.includes('秋田')),items:[['🗾 Prefectura de Akita','turismo.html#pref-akita'],['📍 Ciudad de Akita: guía turística','turismo.html#ciudad-akita'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]}
, {match:q=>cityTravelQuery(q)&&(/\bmorioka\b/.test(q)||q.includes('盛岡'))&&!(/\b(?:hiraizumi|sendai|matsushima)\b/.test(q)),items:[['📍 Morioka: guía turística','turismo.html#ciudad-morioka'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\bhiraizumi\b/.test(q)||q.includes('平泉'))&&!(/\b(?:morioka|sendai|matsushima)\b/.test(q)),items:[['📍 Hiraizumi: guía turística','turismo.html#ciudad-hiraizumi'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\bsendai\b/.test(q)||q.includes('仙台'))&&!(/\b(?:morioka|hiraizumi|matsushima)\b/.test(q)),items:[['📍 Sendai: guía turística','turismo.html#ciudad-sendai'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\bmatsushima\b/.test(q)||q.includes('松島'))&&!(/\b(?:morioka|hiraizumi|sendai)\b/.test(q)),items:[['📍 Matsushima: guía turística','turismo.html#ciudad-matsushima'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\botaru\b/.test(q)||q.includes('小樽'))&&!(/\bsapporo\b/.test(q)),items:[['📍 Otaru: guía de viaje, cultura, comida y reservas','turismo.html#ciudad-otaru'],['🎬 Hokkaidō: tres festivales de nieve','videoteca.html#video-hokkaido-47-capitulo-2']]},
 {match:q=>cityTravelQuery(q)&&(/\bsapporo\b/.test(q)||q.includes('札幌'))&&!(/\botaru\b/.test(q)),items:[['📍 Sapporo: guía de viaje, cultura, comida y reservas','turismo.html#ciudad-sapporo'],['🎬 Hokkaidō: tres festivales de nieve','videoteca.html#video-hokkaido-47-capitulo-2']]},

 {match:q=>cityTravelQuery(q)&&(/\bhakodate\b/.test(q)||q.includes('函館'))&&!(/\b(?:sapporo|otaru|furano|biei)\b/.test(q)),items:[['📍 Hakodate: guía de viaje, cultura, comida y reservas','turismo.html#ciudad-hakodate'],['🎬 Hokkaidō: documental','videoteca.html#video-hokkaido-47']]},
 {match:q=>cityTravelQuery(q)&&(/\b(?:furano|biei)\b/.test(q)||q.includes('富良野')||q.includes('美瑛'))&&!(/\b(?:sapporo|otaru|hakodate)\b/.test(q)),items:[['📍 Furano y Biei: guía de viaje, cultura, comida y reservas','turismo.html#ciudad-furano-biei'],['🎬 Hokkaidō: documental','videoteca.html#video-hokkaido-47']]},

 {match:q=>cityTravelQuery(q)&&(/\b(?:towada|oirase)\b/.test(q)||q.includes('十和田')||q.includes('奥入瀬'))&&!(/\bhirosaki\b/.test(q)),items:[['📍 Towada y Oirase: guía de viaje','turismo.html#ciudad-towada'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\bhirosaki\b/.test(q)||q.includes('弘前'))&&!(/\b(?:towada|oirase)\b/.test(q)),items:[['📍 Hirosaki: guía turística','turismo.html#ciudad-hirosaki'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
 {match:q=>cityTravelQuery(q)&&(/\baomori\b/.test(q)||q.includes('青森'))&&!(/\b(?:hirosaki|towada|oirase)\b/.test(q)),items:[['🗾 Prefectura de Aomori','turismo.html#pref-aomori'],['📍 Ciudad de Aomori: guía turística','turismo.html#ciudad-aomori'],['🎬 Tōhoku: nuestro documental','descubre-japon.html#ep1-tohoku']]},
];
function openPassport(ev){
 ev.preventDefault();showScreen('pantallaApoyo');
 const target=document.getElementById('faq-pasaporte');if(!target)return;
 target.open=true;
 target.querySelector('summary')?.focus({preventScroll:true});
 target.scrollIntoView({block:'start'});
 if(location.hash!=='#faq-pasaporte')location.hash='#faq-pasaporte';
}
function update(){
 const q=norm(input.value);results.replaceChildren();status.textContent='';if(!q)return;
 const principales={
  'aprende japones':['あ Aprende japonés','#aprende-japones'],
  'aprender japones':['あ Aprende japonés','#aprende-japones'],
  'llegada a japon':['✈️ Llegada a Japón','#ayuda-llegada'],
  'transporte y alojamiento':['🚆 Transporte y alojamiento','#transporte-y-alojamiento'],
  'transporte':['🚆 Transporte y alojamiento','#transporte-y-alojamiento'],
  'turismo':['🗾 Turismo','#turismo-en-japon'],
  'vida diaria':['🏠 Vida diaria','#vida-diaria-en-japon'],
  'emergencias':['🚨 Emergencias','#ayuda-emergencias']
 };
 if(principales[q]){const [label,url]=principales[q],a=document.createElement('a');a.href=url;a.textContent=label;results.append(a);status.textContent='Apartado principal:';return;}
 const intent=intentRules.find(rule=>rule.match(q));
 if(intent){
  for(const [label,url] of (typeof intent.items==='function'?intent.items():intent.items)){const a=document.createElement('a');a.href=url;a.textContent=label;if(url==='#faq-pasaporte')a.addEventListener('click',openPassport);results.append(a);}
  status.textContent='Apartados relacionados con tu búsqueda:';return;
 }
 const hits=[];
 for(const r of [...primary,...routes]){const n=score(q,r,true);if(n)hits.push({n,label:r.href?.startsWith('videoteca.html#')?'Vídeo: '+r.label:r.label,url:routeURL(r),r});}
 for(const r of entries){const n=score(q,r,false);if(n)hits.push({n,label:r.url?.startsWith('videoteca.html')?'Vídeo: '+r.title:r.title,url:r.url,r});}
 hits.sort((a,b)=>b.n-a.n||a.label.length-b.label.length);
 const unique=new Set(),labels=new Set();let shown=0;const best=hits[0]?.n||0;
 for(const h of hits){if(best>=1000&&q.length<4&&h.n<1000)continue;
 if(best>=180&&h.n<180)continue;if(/^reservas\.html#alojamiento-[a-z]/.test(h.url||''))h.label='🏨 Alojamientos en '+h.label.replace(/^🏨\s*/,'').replace(/^Alojamientos en /i,'');
 const label=norm(h.label),key=h.url.replace(/^index\.html(?=#)/,'');
 if(unique.has(key)||labels.has(label))continue;unique.add(key);labels.add(label);
 const a=document.createElement('a');a.href=h.url;a.textContent=h.label;if(h.r.weather)a.addEventListener('click',openWeather);results.append(a);if(++shown>=6)break;}
 if(!shown)contact();else status.textContent=shown===1?'Encontramos este apartado:':'Apartados relacionados con tu búsqueda:';
}
/* La búsqueda antigua de Ayuda usa el mismo índice y resultados que la portada. */
const secondary=document.getElementById('searchInput'),secondaryBtn=document.getElementById('searchBtn');
function useMainSearch(ev){if(!secondary||!secondary.value.trim())return;ev.preventDefault();ev.stopImmediatePropagation();window.aijMostrarPantalla?.('inicio');input.value=secondary.value;update();setTimeout(()=>{input.focus({preventScroll:true});form.scrollIntoView({block:'center'});},80);}
if(secondaryBtn)secondaryBtn.addEventListener('click',useMainSearch,true);
if(secondary)secondary.addEventListener('keydown',ev=>{if(ev.key==='Enter')useMainSearch(ev);},true);
// Al volver con Atrás, restaura la consulta aunque el navegador reconstruya la portada.
results.addEventListener('click',ev=>{
 if(ev.target.closest('a')?.parentElement!==results)return;
 history.replaceState({...history.state,aijSearchQuery:input.value},'');
},true);
input.value=history.state?.aijSearchQuery||input.value;
input.addEventListener('input',update);
form.addEventListener('submit',ev=>{ev.preventDefault();const first=results.querySelector('a');if(first&&first.parentElement===results)first.click();else update();});
fetch('search-index.json?v=20270101-hamamatsu-gifu-163',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('index');return r.json();}).then(data=>{if(Array.isArray(data)){entries=data;update();}}).catch(()=>{status.textContent='Puedes buscar las secciones principales. Algunas búsquedas detalladas podrían no estar disponibles temporalmente.';});
if(new URLSearchParams(location.search).has('buscar')){setTimeout(()=>{input.focus({preventScroll:true});form.scrollIntoView({block:'center'});},180);}
})();
