'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const base = path.join(__dirname, '..');
const smart = fs.readFileSync(path.join(base, 'smart-search.js'), 'utf8');
const index = JSON.parse(fs.readFileSync(path.join(base, 'search-index.json'), 'utf8'));

// Run the same input listener that the public homepage uses, with its real search index.
const renderSearch = async (src,idx,qs)=>{
 class El{constructor(tag){this.tag=tag;this.handlers={};this.children=[]}addEventListener(e,f){this.handlers[e]=f} querySelector(t){return this.children.find(x=>x.tag===t)} append(...a){this.children.push(...a);for(const v of a)if(typeof v==='object')v.parentElement=this} replaceChildren(){this.children=[]}}
 const ids=Object.fromEntries(['aij-global-form','aij-global-input','aij-global-status','aij-global-results','searchInput','searchBtn'].map(i=>[i,new El('div')]));
 const doc={getElementById:id=>ids[id],createElement:t=>new El(t)};
 const indexed={then(fn){fn(idx);return {catch(){}}}};
 new Function('document','window','location','fetch','URLSearchParams',src)(doc,{}, {search:''},()=>({then:fn=>{fn({ok:true,json:()=>idx});return indexed;}}),class {has(){return false}});
 const input=ids['aij-global-input'], out=ids['aij-global-results'];return qs.map(q=>{input.value=q;input.handlers.input();return[q,out.children.map(e=>[e.textContent,e.href]),ids['aij-global-status'].textContent]})
};
const groups = [
  [['perdí mi pasaporte', 'perdi mi pasaporte', 'extravié el pasaporte', 'perdi mi pasapote'], ['#faq-pasaporte','index.html#ayuda-perdidas','videoteca.html#video-policia']],
  [['alcaldía', 'alcaldia', 'ayuntamiento', 'ayuntamieto'], ['index.html#ayuda-tramites','vida-tramites.html#certificados','videoteca.html#video-tramites-municipales']],
  [['carnet de extranjero', 'carné de extranjero', 'tarjeta de residencia','carnet de extranjero en Japón'], ['index.html#ayuda-tarjeta-residencia','noticias.html#noticias-residencia']],
  [['farmacia', 'faramcia', 'dónde comprar medicamentos'], ['seguros.html#farmacias-medicamentos','videoteca.html#video-farmacias','curso-japones-principiantes.html#leccion-10']],
  [['viajo con niños', 'viajo con ninos', 'viajar en familia'], ['reservas.html#familia','planifica.html']],
  [['pedir la cuenta', 'cómo pedir la cuenta', 'pedir la cuetna'], ['japones.html#art-cuenta','videoteca.html#video-cuenta']]
];
for (const [queries, urls] of groups) for (const query of queries) test(query, async () => {
  const [[, links]] = await renderSearch(smart, index, [query]);
  assert.deepEqual(links.map(([, url]) => url), urls);
});
for (const [query, url] of [['hotel','reservas.html#hoteles'],['terremoto','#ayuda-terremoto'],['pasaporte','#ayuda-policia']]) test('Búsqueda no modificada: ' + query, async () => {
  const [[, links]] = await renderSearch(smart, index, [query]);
  assert.equal(links[0][1], url);
});
test('La portada carga la versión nueva y conserva los destinos de ayuda', () => {
 const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
 assert.match(html, /src="smart-search\.js\?v=20261203-intenciones"/);
 assert.match(html, /id="faq-pasaporte"/);
 assert.match(html, /"tarjeta-residencia":\["tramites"/);
});

for (const [query, url] of [
  ['entradas ghibli', 'reservas.html#entradas-ghibli'],
  ['comprar pase kyushu', 'reservas.html#aviso-jr-kyushu'],
  ['perdí el último tren', 'cuadernillo-japones-01.html#ficha-ultimo-tren'],
  ['perdi el ultimo tren', 'cuadernillo-japones-01.html#ficha-ultimo-tren'],
  ['último tren en japonés', 'cuadernillo-japones-01.html#ficha-ultimo-tren'],
  ['ojigi', 'cuadernillo-japones-01.html#ficha-ojigi'],
  ['cómo hacer una reverencia', 'cuadernillo-japones-01.html#ficha-ojigi'],
  ['como hacer una reverencia', 'cuadernillo-japones-01.html#ficha-ojigi']
]) test('Reserva o práctica accesible desde portada: '+query, async () => {
  const [[, links]] = await renderSearch(smart, index, [query]);
  assert.equal(links[0]?.[1], url);
  const [file, id] = url.split('#');
  assert.ok(fs.readFileSync(path.join(base, file), 'utf8').includes('id="'+id+'"'));
});
