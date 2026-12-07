/* Campo Caucasia al Día — Vibras Positivas HM */
'use strict';
const URL_APP = 'https://campo-caucasia-al-dia.netlify.app/';
// Los datos del robot se leen directo de GitHub (sus commits no gastan créditos de Netlify); si falla, copia local
const RAW = 'https://raw.githubusercontent.com/haroldco45/campo-caucasia-al-dia/main/';
const TZ = 'America/Bogota';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Idioma ---------- */
const T = {
  es: {
    nav_hoy:'Hoy', nav_afiche:'El proyecto', nav_hallazgos:'Lo que encontramos', nav_secop:'SECOP', nav_preg:'Preguntas', nav_peticion:'Petición', actualizar:'Actualizar',
    hero_pildora:'Seguimiento ciudadano · Bajo Cauca antioqueño',
    hero_titulo:'¿El campo sí llegará más lejos?',
    hero_sub:'La Alcaldía de Caucasia, LINTEC y la Empresa Generadora de Desarrollo Nacional anuncian un proyecto para las unidades productivas agroindustriales de las víctimas del conflicto. En SECOP aparece como el proyecto BPIN 20251301010478 de El Bagre, Cáceres y Caucasia. Aquí seguimos qué se prometió, cuánto vale, a quién le llega y si se cumple.',
    hero_pie:'Foto: afiche oficial de la Alcaldía de Caucasia y fotos reales del Bajo Cauca.',
    reloj_antes:'Faltan para la socialización · Teatro Municipal', reloj_durante:'La socialización está ocurriendo ahora', reloj_despues:'Días de seguimiento desde la socialización',
    reloj_pie_antes:'Miércoles 9 de diciembre de 2026, de 9:00 a 11:00 a. m. (hora Colombia).',
    reloj_pie_despues:'Seguimos contando hasta que se conozca el convenio, el valor y la lista de unidades beneficiadas.',
    u_d:'días', u_h:'horas', u_m:'min', u_s:'seg',
    hoy_t:'Hoy', hoy_i:'Lo último sobre el proyecto, las víctimas, el campo y la agroindustria en Caucasia y el Bajo Cauca. Se actualiza cada vez que usted entra y el robot trae noticias nuevas cada 30 minutos.',
    buscar_ph:'Buscar en vivo: Caucasia víctimas, LINTEC, cacao…', buscar:'Buscar',
    af_t:'El proyecto, tal como lo anunciaron', af_cap:'Afiche publicado por @alcaldiadecaucasia el 7 de diciembre de 2026.',
    ev_cuando:'Cuándo', ev_donde:'Dónde', ev_quien:'Quiénes pueden participar', ev_org:'Organizan', ev_dia:'Miércoles 9 de diciembre · 9:00 a 11:00 a. m.',
    pr_t:'Lo que se prometió y cómo va', est_curso:'Anunciado · por verificar', est_incumplida:'Sin cumplir', est_cumplida:'Cumplido',
    ha_t:'Lo que encontramos en la red', ha_i:'Quiénes organizan, qué contratos tienen y qué falta por saber. Cada dato con su fuente.',
    v_verdad:'Confirmado', v_ojo:'Ojo', v_medias:'Falta saber', v_yano:'Ya no',
    se_t:'Lo que dice SECOP', se_i:'El robot revisa cada 30 minutos los datos abiertos de SECOP II buscando procesos de la Empresa Generadora de Desarrollo Nacional, de LINTEC y de unidades productivas de víctimas. Si aparece Caucasia, se marca primero.',
    se_hora:'Revisado {h}', se_cau:'Menciona Caucasia', se_vacio:'El robot todavía no trae procesos de los datos abiertos. Mientras tanto, estos son los procesos que ya encontramos:',
    se_abrir:'Buscar en SECOP II', se_datos:'Datos abiertos SECOP II',
    en_t:'Encuesta: ¿usted qué dice?', en_i:'Vote y vea al instante cómo va. Un voto por celular; puede cambiarlo cuando quiera.',
    en_nota:'Encuesta ciudadana informal, no es una medición estadística. La app no guarda su nombre ni sus datos.',
    p1:'¿Cree que este proyecto llegará de verdad a los campesinos víctimas de Caucasia?',
    p1_ops:['Sí, confío','Solo si la comunidad lo vigila','No, desconfío'],
    p2:'¿Qué necesita más una unidad productiva del campo?',
    p2_ops:['Capacitación y asistencia técnica','Equipos, maquinaria e insumos','Un comprador seguro','Crédito y formalización'],
    p3:'¿Va a ir a la socialización del 9 de diciembre?',
    p3_ops:['Sí, voy','No puedo, pero quiero saber','No sabía del proyecto'],
    votos:'{n} votos', voto1:'1 voto', sin_votos:'Sea el primero en votar', enc_local:'Su voto quedó en este celular; el conteo general se ve en la app publicada.',
    enc_comp:'Compartir mi voto', enc_txt:'Yo voté: «{o}». ¿Y usted? Vote aquí:',
    pg_t:'Preguntas para el 9 de diciembre', pg_i:'Lleve estas preguntas a la socialización. Marque las que le respondan y compártalas por WhatsApp.',
    pg_wa:'Compartir las preguntas por WhatsApp', pg_wa_txt:'Preguntas para la socialización del proyecto de unidades productivas para víctimas en Caucasia (9 de diciembre, Teatro Municipal):',
    ac_t:'¿Qué hacemos para que llegue de verdad?', ac_i:'Los proyectos para víctimas funcionan cuando la comunidad los vigila. Estos son caminos legales y concretos.',
    li_t:'Cómo llegamos hasta aquí',
    qu_t:'¿Quién responde?', qu_i:'Las entidades que deben rendir cuentas sobre este proyecto. La petición de abajo les llega a todas.',
    vi_t:'Videos reales', vi_i:'Videos sobre Caucasia, sus campesinos y los proyectos para víctimas. El robot busca videos nuevos cada 30 minutos.',
    pe_t:'Derecho de petición: ¿qué pasa con el proyecto en Caucasia?',
    pe_i:'Llene sus datos y envíe una sola petición a todas las entidades a la vez. Deben responder en 15 días hábiles, o 10 si se piden documentos (artículo 23 de la Constitución y Ley 1755 de 2015). Si una entidad no es la competente, debe pasarla a la que sí.',
    pe_nombre:'Nombre completo', pe_cc:'Cédula', pe_ciudad:'Ciudad', pe_correo:'Su correo para la respuesta', pe_tel:'Celular (opcional)', pe_soy:'Usted es',
    soy_vic:'Víctima del conflicto inscrita en el RUV', soy_camp:'Campesino(a) o productor(a)', soy_ciud:'Ciudadano(a) contribuyente', soy_vee:'Veedor(a) ciudadano(a)', soy_per:'Periodista o comunicador(a)',
    pe_dest:'Se envía a', pe_enviar:'Enviar a todas las entidades', pe_gmail:'Abrir en Gmail', pe_copiar:'Copiar texto',
    pe_nota:'La app no guarda sus datos: el correo sale desde su propia cuenta. EGDN y LINTEC no tienen un correo público confirmado: imprima la petición y entréguela en la socialización. Revise los correos antes de enviar; pueden cambiar.',
    sin_correo:'sin correo público confirmado: entréguela impresa el 9 de diciembre',
    fu_t:'Todas las noticias', ver_mas:'Ver más', fuente:'Fuente',
    pie_txt:'App ciudadana independiente. No es de la Alcaldía, de LINTEC, de EGDN, del Gobierno ni de ningún partido. Los datos vienen de medios, de SECOP y de entidades públicas, siempre con su fuente.',
    creditos:'Fotos: {c}. Fotos de noticias: de cada medio citado.',
    compartir:'Compartir por WhatsApp',
    hoy_ultimas:'Hoy no hay notas nuevas todavía. Estas son las últimas:', robot:'Robot: última búsqueda {h} (hora Colombia)',
    busc_cargando:'Buscando en vivo en los medios…', busc_ok:'{n} noticias en vivo encontradas', busc_nada:'La búsqueda en vivo no respondió. Mostramos lo que trajo el robot.',
    sin_noticias:'El robot está trayendo las primeras noticias. Toque «Actualizar» en un momento.',
    nueva:'NUEVA', hace_min:'hace {n} min', hace_h:'hace {n} h', hace_d:'hace {n} d',
    sin_videos:'El robot todavía no trae videos. Se llenan solos en la próxima búsqueda.', buscar_yt:'Ver videos en YouTube',
    copiado:'Texto copiado',
    compartir_txt:'¿El campo sí llegará más lejos? Seguimiento ciudadano al proyecto de unidades productivas para víctimas en Caucasia (Alcaldía, LINTEC y EGDN). Lo que se sabe, lo que falta y el derecho de petición:'
  },
  en: {
    nav_hoy:'Today', nav_afiche:'The project', nav_hallazgos:'What we found', nav_secop:'SECOP', nav_preg:'Questions', nav_peticion:'Petition', actualizar:'Refresh',
    hero_pildora:'Citizen watch · Bajo Cauca, Antioquia',
    hero_titulo:'Will the countryside really go further?',
    hero_sub:'Caucasia City Hall, LINTEC and the National Development Company (EGDN) announce a project for agro-industrial businesses run by victims of the armed conflict. On SECOP it is project BPIN 20251301010478 for El Bagre, Cáceres and Caucasia. Here we track what was promised, how much it costs, who gets it and whether it happens.',
    hero_pie:'Photo: official poster from Caucasia City Hall and real photos of the Bajo Cauca region.',
    reloj_antes:'Time left until the presentation · Municipal Theater', reloj_durante:'The presentation is happening now', reloj_despues:'Days of follow-up since the presentation',
    reloj_pie_antes:'Wednesday, December 9, 2026, 9:00 to 11:00 a.m. (Colombia time).',
    reloj_pie_despues:'We keep counting until the agreement, the amount and the list of beneficiary units are public.',
    u_d:'days', u_h:'hours', u_m:'min', u_s:'sec',
    hoy_t:'Today', hoy_i:'The latest on the project, victims, farming and agro-industry in Caucasia and the Bajo Cauca. It refreshes every time you open the app, and the robot brings new stories every 30 minutes.',
    buscar_ph:'Live search: Caucasia victims, LINTEC, cocoa…', buscar:'Search',
    af_t:'The project, as announced', af_cap:'Poster posted by @alcaldiadecaucasia on December 7, 2026.',
    ev_cuando:'When', ev_donde:'Where', ev_quien:'Who can take part', ev_org:'Organized by', ev_dia:'Wednesday, December 9 · 9:00 to 11:00 a.m.',
    pr_t:'What was promised and how it is going', est_curso:'Announced · to be verified', est_incumplida:'Not delivered', est_cumplida:'Delivered',
    ha_t:'What we found online', ha_i:'Who the organizers are, what contracts they hold and what is still unknown. Every fact with its source.',
    v_verdad:'Confirmed', v_ojo:'Watch out', v_medias:'Still unknown', v_yano:'Not anymore',
    se_t:'What SECOP says', se_i:'Every 30 minutes the robot checks SECOP II open data for processes by the National Development Company, LINTEC and victims\' production units. Anything mentioning Caucasia goes first.',
    se_hora:'Checked {h}', se_cau:'Mentions Caucasia', se_vacio:'The robot has not brought open-data processes yet. Meanwhile, these are the ones we already found:',
    se_abrir:'Search SECOP II', se_datos:'SECOP II open data',
    en_t:'Poll: what do you think?', en_i:'Vote and see the results instantly. One vote per phone; you can change it any time.',
    en_nota:'Informal citizen poll, not a statistical survey. The app does not store your name or data.',
    p1:'Do you think this project will truly reach victimized farmers in Caucasia?',
    p1_ops:['Yes, I trust it','Only if the community watches it','No, I don\'t trust it'],
    p2:'What does a rural business need most?',
    p2_ops:['Training and technical assistance','Equipment, machinery and supplies','A reliable buyer','Credit and formalization'],
    p3:'Will you attend the December 9 presentation?',
    p3_ops:['Yes, I\'m going','I can\'t, but I want to know','I didn\'t know about the project'],
    votos:'{n} votes', voto1:'1 vote', sin_votos:'Be the first to vote', enc_local:'Your vote was saved on this phone; the overall count shows on the published app.',
    enc_comp:'Share my vote', enc_txt:'I voted: "{o}". What about you? Vote here:',
    pg_t:'Questions for December 9', pg_i:'Take these questions to the presentation. Tap the ones that get answered and share them on WhatsApp.',
    pg_wa:'Share the questions on WhatsApp', pg_wa_txt:'Questions for the presentation of the victims\' production units project in Caucasia (December 9, Municipal Theater):',
    ac_t:'What can we do so it really arrives?', ac_i:'Projects for victims work when the community keeps watch. These are concrete, legal paths.',
    li_t:'How we got here',
    qu_t:'Who is accountable?', qu_i:'The entities that must answer for this project. The petition below reaches all of them.',
    vi_t:'Real videos', vi_i:'Videos about Caucasia, its farmers and projects for victims. The robot looks for new videos every 30 minutes.',
    pe_t:'Right of petition: what is happening with the Caucasia project?',
    pe_i:'Fill in your details and send one petition to all entities at once. They must answer within 15 business days, or 10 for documents (Article 23 of the Constitution and Law 1755 of 2015). If an entity is not competent, it must forward it. The letter is written in Spanish, as Colombian authorities require.',
    pe_nombre:'Full name', pe_cc:'ID number (cédula)', pe_ciudad:'City', pe_correo:'Your email for the reply', pe_tel:'Mobile (optional)', pe_soy:'You are',
    soy_vic:'Conflict victim registered in the RUV', soy_camp:'Farmer or producer', soy_ciud:'Taxpaying citizen', soy_vee:'Citizen watchdog', soy_per:'Journalist or communicator',
    pe_dest:'Sent to', pe_enviar:'Send to all entities', pe_gmail:'Open in Gmail', pe_copiar:'Copy text',
    pe_nota:'The app does not store your data: the email goes from your own account. EGDN and LINTEC have no confirmed public email: print the petition and hand it in at the presentation. Check the addresses before sending; they may change.',
    sin_correo:'no confirmed public email: hand it in printed on December 9',
    fu_t:'All news', ver_mas:'Show more', fuente:'Source',
    pie_txt:'Independent citizen app. Not affiliated with City Hall, LINTEC, EGDN, the government or any party. Data comes from the media, SECOP and public agencies, always with its source.',
    creditos:'Photos: {c}. News photos: from each cited outlet.',
    compartir:'Share on WhatsApp',
    hoy_ultimas:'No new stories today yet. Here are the latest:', robot:'Robot: last search {h} (Colombia time)',
    busc_cargando:'Searching live across the media…', busc_ok:'{n} live stories found', busc_nada:'Live search did not respond. Showing what the robot found.',
    sin_noticias:'The robot is fetching the first stories. Tap "Refresh" in a moment.',
    nueva:'NEW', hace_min:'{n} min ago', hace_h:'{n} h ago', hace_d:'{n} d ago',
    sin_videos:'The robot has not brought videos yet. They fill in on the next search.', buscar_yt:'See videos on YouTube',
    copiado:'Text copied',
    compartir_txt:'Will the countryside really go further? Citizen watch on the victims\' production units project in Caucasia (City Hall, LINTEC and EGDN). What is known, what is missing and the petition:'
  }
};
let LANG = 'es';
try { LANG = localStorage.getItem('cc_lang') || 'es'; } catch {}
if (!T[LANG]) LANG = 'es';
const t = (k, v = {}) => String(T[LANG][k] ?? T.es[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const Tx = (o, es = 'es', en = 'en') => (LANG === 'en' && o[en]) ? o[en] : o[es];
const num = (n, dec = 0) => Number(n).toLocaleString(LANG === 'en' ? 'en-US' : 'es-CO', { minimumFractionDigits: dec, maximumFractionDigits: dec });
function pesosCortos(n) {
  if (!n) return '';
  if (n >= 1e9) return '$' + num(n / 1e9, 1) + (LANG === 'en' ? ' bn' : ' mil M');
  if (n >= 1e6) return '$' + num(n / 1e6, 0) + ' M';
  return '$' + num(n);
}

function aplicarIdioma() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- Fechas en hora de Colombia ---------- */
const fmtDia = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const diaCO = d => fmtDia.format(new Date(d));
const hoyCO = () => diaCO(Date.now());
const loc = () => LANG === 'es' ? 'es-CO' : 'en-US';
function fechaLarga(d, conHora) {
  return new Intl.DateTimeFormat(loc(), { timeZone: TZ, day: 'numeric', month: 'short', year: conHora ? undefined : 'numeric', hour: conHora ? 'numeric' : undefined, minute: conHora ? '2-digit' : undefined }).format(new Date(d));
}
function fechaCorta(f, x = {}) {
  const o = x.solo_anio ? { year: 'numeric' } : x.solo_mes ? { month: 'long', year: 'numeric' } : { day: 'numeric', month: 'long', year: 'numeric' };
  return new Intl.DateTimeFormat(loc(), { timeZone: 'UTC', ...o }).format(new Date(f.slice(0, 10) + 'T12:00:00Z'));
}
function hace(d) {
  const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000));
  if (m < 60) return t('hace_min', { n: m });
  if (m < 1440) return t('hace_h', { n: Math.round(m / 60) });
  return t('hace_d', { n: Math.round(m / 1440) });
}

/* ---------- Datos ---------- */
let D = { c: null, noticias: { items: [] }, videos: { items: [] }, secop: { items: [] }, creditos: [] };
let FOTOS = {};
let enVivo = [];
async function cargarJSON(ruta) {
  for (const base of [RAW, '']) {
    try {
      const r = await fetch(`${base}${ruta}?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) return { j: await r.json(), base };
    } catch {}
  }
  throw new Error(ruta);
}
async function cargarTodo() {
  const [a, n, v, s, c] = await Promise.allSettled(['data/campo.json', 'data/noticias.json', 'data/videos.json', 'data/secop.json', 'img/creditos.json'].map(cargarJSON));
  if (a.status === 'fulfilled') D.c = a.value.j;
  if (n.status === 'fulfilled') D.noticias = n.value.j;
  if (v.status === 'fulfilled') D.videos = v.value.j;
  if (s.status === 'fulfilled') D.secop = s.value.j;
  if (c.status === 'fulfilled' && Array.isArray(c.value.j)) {
    D.creditos = c.value.j;
    FOTOS = Object.fromEntries(D.creditos.map(x => [x.slot, c.value.base + x.archivo]));
  }
  if (!FOTOS.campesino) FOTOS.campesino = 'img/campesino.jpg';
}
const ORDEN_FOTOS = ['campesino', 'cacao', 'campo', 'rio', 'caucasia', 'mercado', 'trapiche'];
const fotosBase = () => ORDEN_FOTOS.map(s => FOTOS[s]).filter(Boolean);

/* ---------- Búsqueda en vivo (Google News + Bing por proxies) ---------- */
const LUGAR = /caucasia|bajo cauca/i;
const TEMA = /v[ií]ctim|campesin|agro|productiv|emprend|cacao|campo|rural|agricult|ganad|piscicult|apicult|cosecha|mercado|asociaci/i;
const ORG = /generadora de desarrollo nacional|lintec|linda rosas/i;
const FUERA = /m[eé]xic|per[uú]\b|chile|argentin|espa[ñn]a|ecuador|venezuel|bolivia|paraguay|uruguay|guatemala|honduras|panam[aá]|cáucaso|caucasus|georgia|armenia\b|azerbai/i;
const PROXIES = [
  u => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  u => `https://corsproxy.io/?url=${encodeURIComponent(u)}`,
  u => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
];
async function traerProxy(u) {
  for (const p of PROXIES) {
    try {
      const r = await fetch(p(u), { signal: AbortSignal.timeout(9000) });
      if (r.ok) { const txt = await r.text(); if (txt.includes('<item')) return txt; }
    } catch {}
  }
  throw new Error('proxies');
}
function parsearRSS(xml, bing) {
  const doc = new DOMParser().parseFromString(xml, 'text/xml');
  return [...doc.querySelectorAll('item')].map(it => {
    let titulo = it.querySelector('title')?.textContent?.trim() || '';
    let url = it.querySelector('link')?.textContent?.trim() || '';
    let fuente = it.querySelector('source')?.textContent?.trim() || '';
    if (bing) { try { url = new URL(url).searchParams.get('url') || url; } catch {} }
    else if (titulo.includes(' - ')) { const i = titulo.lastIndexOf(' - '); fuente = fuente || titulo.slice(i + 3); titulo = titulo.slice(0, i); }
    const f = new Date(it.querySelector('pubDate')?.textContent || Date.now());
    let foto = '';
    const media = [...it.getElementsByTagName('*')].find(e => /content|thumbnail|Image/i.test(e.localName) && (e.getAttribute('url') || /^https?:/.test(e.textContent)));
    if (media) foto = media.getAttribute('url') || media.textContent;
    if (/bing\.com\/th/.test(foto)) foto = '';
    if (!fuente) { try { fuente = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
    return { titulo, url, fuente, fecha: isNaN(f) ? new Date().toISOString() : f.toISOString(), imagen: foto, vivo: true };
  }).filter(x => x.titulo && x.url);
}
const relevante = s => ORG.test(s) || (LUGAR.test(s) && TEMA.test(s));
async function buscarEnVivo(q) {
  const qq = q ? (LUGAR.test(q) || ORG.test(q) ? q : `${q} Caucasia`) : 'Caucasia víctimas OR campesinos OR productores OR agroindustria';
  const g = `https://news.google.com/rss/search?q=${encodeURIComponent(qq + ' when:30d')}&hl=es-419&gl=CO&ceid=CO:es-419`;
  const b = `https://www.bing.com/news/search?q=${encodeURIComponent(qq)}&format=rss&setlang=es-CO&cc=CO&qft=sortbydate%3d%221%22`;
  const res = await Promise.allSettled([traerProxy(g).then(x => parsearRSS(x, false)), traerProxy(b).then(x => parsearRSS(x, true))]);
  const out = res.flatMap(r => r.status === 'fulfilled' ? r.value : []).filter(x => !FUERA.test(x.titulo));
  return q ? out : out.filter(x => relevante(x.titulo));
}
const claveT = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, '').slice(0, 80);
function mezclar(...listas) {
  const m = new Map();
  for (const l of listas) for (const it of l) {
    const k = claveT(it.titulo);
    const prev = m.get(k);
    if (!prev) m.set(k, it); else if (!prev.imagen && it.imagen) prev.imagen = it.imagen;
  }
  return [...m.values()].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
}
const todas = () => mezclar(enVivo, D.noticias.items || []);

/* ---------- Tarjetas ---------- */
let fotoRelleno = 0;
function tarjeta(n, grandeT) {
  const nueva = Date.now() - new Date(n.fecha) < 6 * 3600e3;
  const sello = `<span class="tj-hace ${nueva ? 'nueva' : ''}">${nueva ? t('nueva') + ' · ' : ''}${hace(n.fecha)}</span>`;
  const fb = fotosBase();
  const img = n.imagen || (fb.length ? fb[(fotoRelleno++) % fb.length] : '');
  const foto = `<div class="tj-foto ${n.imagen ? '' : 'relleno'}" ${img ? `style="background-image:url('${esc(img)}')"` : ''}>${sello}</div>`;
  return `<a class="tj rv ${grandeT ? 'grande' : ''}" href="${esc(n.url)}" target="_blank" rel="noopener">${foto}<div class="tj-cuerpo"><span class="tj-fuente">${esc(n.fuente)}</span><h3>${esc(n.titulo)}</h3></div></a>`;
}

/* ---------- Hero ---------- */
function pintarHero() {
  const deNoticias = todas().filter(n => /^https?:/.test(n.imagen || '')).slice(0, 3).map(n => n.imagen);
  const fotos = [FOTOS.campesino, FOTOS.cacao, FOTOS.campo, ...deNoticias, ...fotosBase()].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 7);
  const cont = $('#heroFotos');
  const firma = fotos.join('|');
  if (cont.dataset.f !== firma) {
    cont.dataset.f = firma;
    cont.innerHTML = fotos.map((f, i) => `<div class="${i === 0 ? 'on' : ''}" style="background-image:url('${esc(f)}')"></div>`).join('');
  }
  $('#heroPie').textContent = t('hero_pie');
  if (!D.c) return;
  $('#marcador').innerHTML = D.c.cifras.map(c => `<div>
      <span class="m-num">${esc(c.pre || '')}<b class="cuenta" data-fin="${c.num}" data-dec="${c.dec || 0}">0</b><small>${esc(c.suf || '')}</small></span>
      <span class="m-etq">${esc(Tx(c))}</span>
      <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.fuente)}</a></div>`).join('');
}
function animarCuentas() {
  document.querySelectorAll('.cuenta').forEach(el => {
    const fin = +el.dataset.fin || 0, dec = +el.dataset.dec || 0, ini = performance.now(), dur = 1800;
    const paso = ahora => {
      const p = Math.min(1, (ahora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = num(dec ? fin * e : Math.round(fin * e), dec);
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  });
}
let rotador;
function rotarHero() {
  clearInterval(rotador);
  rotador = setInterval(() => {
    const fs = [...document.querySelectorAll('#heroFotos div')];
    if (fs.length < 2) return;
    const i = Math.max(0, fs.findIndex(f => f.classList.contains('on')));
    fs[i].classList.remove('on'); fs[(i + 1) % fs.length].classList.add('on');
  }, 6000);
}

/* ---------- Reloj: cuenta regresiva a la socialización y luego días de seguimiento ---------- */
const EV_INI = () => new Date(D.c?.evento?.fecha || '2026-12-09T09:00:00-05:00').getTime();
const EV_FIN = () => new Date(D.c?.evento?.fin || '2026-12-09T11:00:00-05:00').getTime();
const EV_PUB = () => new Date(D.c?.evento?.publicado || '2026-12-07T13:58:00-05:00').getTime();
function caja(n, u) { return `<div><b>${String(n).padStart(2, '0')}</b><span>${u}</span></div>`; }
function tickReloj() {
  const ahora = Date.now(), ini = EV_INI(), fin = EV_FIN();
  const r = $('#reloj');
  if (ahora < ini) {
    let s = Math.floor((ini - ahora) / 1000);
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    $('#relojT').textContent = t('reloj_antes');
    $('#relojN').innerHTML = caja(d, t('u_d')) + caja(h, t('u_h')) + caja(m, t('u_m')) + caja(s, t('u_s'));
    $('#relojBarra').style.width = Math.min(100, Math.max(2, (ahora - EV_PUB()) / (ini - EV_PUB()) * 100)) + '%';
    $('#relojPie').textContent = t('reloj_pie_antes');
    r.classList.remove('vencido');
  } else if (ahora < fin) {
    $('#relojT').textContent = t('reloj_durante');
    $('#relojN').innerHTML = caja(Math.floor((fin - ahora) / 60000), t('u_m'));
    $('#relojBarra').style.width = ((ahora - ini) / (fin - ini) * 100) + '%';
    $('#relojPie').textContent = D.c ? Tx(D.c.evento, 'lugar', 'lugar_en') : '';
    r.classList.remove('vencido');
  } else {
    const d = Math.floor((ahora - fin) / 864e5), h = Math.floor((ahora - fin) % 864e5 / 3600e3);
    $('#relojT').textContent = t('reloj_despues');
    $('#relojN').innerHTML = caja(d, t('u_d')) + caja(h, t('u_h'));
    $('#relojBarra').style.width = Math.min(100, d / 90 * 100) + '%';
    $('#relojPie').textContent = t('reloj_pie_despues');
    r.classList.add('vencido');
  }
}

function pintarCinta() {
  const items = todas().slice(0, 14);
  if (!items.length) { $('#cinta').innerHTML = ''; return; }
  const html = items.map(n => `<a href="${esc(n.url)}" target="_blank" rel="noopener"><b>${esc(n.fuente)}</b>${esc(n.titulo)}</a>`).join('');
  $('#cinta').innerHTML = html + html;
}

/* ---------- Hoy ---------- */
const RAPIDAS = ['Caucasia víctimas', 'unidades productivas Caucasia', 'Empresa Generadora de Desarrollo Nacional', 'LINTEC', 'Caucasia cacao', 'Bajo Cauca campesinos', 'Alcaldía de Caucasia', 'Unidad para las Víctimas Antioquia'];
function pintarRapidas() { $('#rapidas').innerHTML = RAPIDAS.map(r => `<button data-q="${esc(r)}">${esc(r)}</button>`).join(''); }
function pintarHoy() {
  const lista0 = todas();
  let lista = lista0.filter(n => diaCO(n.fecha) === hoyCO());
  let pre = '';
  if (lista.length < 3) { pre = `<p class="intro" style="grid-column:1/-1;margin:0">${lista0.length ? t('hoy_ultimas') : t('sin_noticias')}</p>`; lista = lista0.slice(0, 7); }
  $('#hoyFecha').textContent = fechaLarga(Date.now(), true);
  fotoRelleno = 0;
  $('#hoyLista').innerHTML = pre + lista.slice(0, 9).map((n, i) => tarjeta(n, i === 0)).join('');
  revelar();
}

/* ---------- El proyecto: ficha del afiche y promesas ---------- */
function pintarAfiche() {
  if (!D.c) return;
  const a = D.c.afiche, e = D.c.evento;
  $('#afIntro').textContent = Tx(a);
  $('#fichaEv').innerHTML = `
    <div class="ancho"><span>${esc(Tx(a, 'titulo', 'titulo_en'))}</span><b>${t('ev_dia')}</b></div>
    <div><span>${t('ev_donde')}</span><b>${esc(Tx(e, 'lugar', 'lugar_en'))}</b></div>
    <div><span>${t('ev_org')}</span><b>${a.organizan.map(esc).join('<br>')}</b></div>
    <div class="ancho" style="background:#fff;color:inherit;border:1px solid var(--linea)"><span style="color:var(--txt2)">${t('ev_quien')}</span><b style="color:var(--noche);font-size:16px">${esc(Tx(a, 'quienes', 'quienes_en'))}</b></div>`;
  $('#listaPromesas').innerHTML = D.c.promesas.map(p => `<article class="promesa rv est-${p.estado}">
      <div class="pm-cab"><span class="pm-est">${t('est_' + p.estado)}</span><time>${fechaCorta(p.f, p)}</time></div>
      <h3>${esc(Tx(p, 'quien', 'quien_en'))}</h3><p>${esc(Tx(p))}</p>
      <a href="${esc(p.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(p.fuente)}</a></article>`).join('');
}

/* ---------- Lo que encontramos ---------- */
function pintarHallazgos() {
  if (!D.c) return;
  $('#listaHallazgos').innerHTML = D.c.hallazgos.map(x => `<article class="vm-c rv v-${x.v}"><span class="vm-v">${t('v_' + x.v)}</span><h3>${esc(Tx(x, 't', 't_en'))}</h3><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}: ${esc(x.fuente)}</a></article>`).join('');
  if (FOTOS.cacao || FOTOS.campo) { const v = $('#hallazgos'); v.classList.add('foto-banda'); v.style.backgroundImage = `linear-gradient(180deg,rgba(12,26,17,.93),rgba(12,26,17,.97)),url('${FOTOS.cacao || FOTOS.campo}')`; }
}

/* ---------- SECOP (robot de datos abiertos) ---------- */
const SECOP_SEMILLA = [
  { fecha: '2026-04-15', objeto: 'CCE-002-2026 · Convenio EGDN – LINTEC: productividad, rentabilidad y sostenibilidad de unidades productivas agroindustriales de víctimas en 8 municipios de Sucre', entidad: 'Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S.', valor: 46695279145, url: 'https://colombialicita.com/licitacion/300874001' },
  { fecha: '2026-11-10', objeto: 'Apoyo a la supervisión del CCE-006-2026 · Organizaciones productivas de víctimas de Arenal (BPIN 20251301010989)', entidad: 'Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S.', valor: 957000000, url: 'https://colombialicita.com/licitacion/315611651' },
  { fecha: '2026-11-10', objeto: 'Interventoría al proyecto ganadero de Ovejas (BPIN 20201301012707)', entidad: 'Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S.', valor: 997095835, url: 'https://colombialicita.com/licitacion/315596599' },
  { fecha: '2026-12-02', objeto: 'Apoyo a la supervisión de los convenios CCE-001, CCE-002 y CCE-003 de 2026', entidad: 'Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S.', valor: 0, url: 'https://colombialicita.com/licitacion/316810580' }
];
function filaSecop(s) {
  return `<a class="sc rv ${s.caucasia ? 'caucasia' : ''}" href="${esc(s.url || 'https://community.secop.gov.co/Public/Tendering/ContractNoticeManagement/Index')}" target="_blank" rel="noopener">
    <time>${s.fecha ? fechaCorta(s.fecha) : ''}</time>
    <div>${s.caucasia ? `<span class="etq">${t('se_cau')}</span>` : ''}<b>${esc(s.objeto.length > 320 ? s.objeto.slice(0, 320) + '…' : s.objeto)}</b><small>${esc([s.entidad, s.proveedor, s.lugar].filter(Boolean).join(' · '))}</small></div>
    <em>${pesosCortos(s.valor)}</em></a>`;
}
function pintarSecop() {
  const its = (D.secop.items || []).slice().sort((a, b) => (b.caucasia - a.caucasia) || String(b.fecha).localeCompare(String(a.fecha)));
  $('#secopHora').textContent = D.secop.actualizado ? t('se_hora', { h: fechaLarga(D.secop.actualizado, true) }) : '';
  $('#secopHora').parentElement.style.display = D.secop.actualizado ? '' : 'none';
  const enlaces = `<a class="btn-sec" href="https://community.secop.gov.co/Public/Tendering/ContractNoticeManagement/Index" target="_blank" rel="noopener">${t('se_abrir')}</a><a class="btn-sec" href="https://www.datos.gov.co/Gastos-Gubernamentales/SECOP-II-Procesos-de-Contrataci-n/p6dx-8zbt" target="_blank" rel="noopener">${t('se_datos')}</a>`;
  if (!its.length) {
    $('#listaSecop').innerHTML = `<p class="intro" style="margin:0">${t('se_vacio')}</p>` + SECOP_SEMILLA.map(filaSecop).join('') + `<div class="secop-vacio">${enlaces}</div>`;
  } else {
    $('#listaSecop').innerHTML = its.slice(0, 20).map(filaSecop).join('') + `<div class="secop-vacio">${enlaces}</div>`;
  }
  revelar();
}

/* ---------- Encuesta (conteo general en Netlify; si no hay servidor, queda en el celular) ---------- */
const PREG = ['p1', 'p2', 'p3'];
let CONTEO = null;
let encEnLinea = false;
let ID = '';
try { ID = localStorage.getItem('cc_id') || ''; if (!ID) { ID = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()); localStorage.setItem('cc_id', ID); } } catch { ID = String(Math.random()).slice(2); }
const miVoto = p => { try { const v = localStorage.getItem('cc_' + p); return v === null ? null : +v; } catch { return null; } };
async function cargarConteo() {
  try {
    const r = await fetch('/api/encuesta', { cache: 'no-store', signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw 0;
    CONTEO = await r.json(); encEnLinea = true;
  } catch { encEnLinea = false; }
}
async function votar(p, i) {
  const antes = miVoto(p);
  try { localStorage.setItem('cc_' + p, i); } catch {}
  if (CONTEO && encEnLinea && CONTEO[p]) {
    if (antes !== null && CONTEO[p][antes] > 0) CONTEO[p][antes]--;
    CONTEO[p][i]++;
  }
  pintarEncuesta();
  try {
    const r = await fetch('/api/encuesta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ p, o: i, id: ID }), signal: AbortSignal.timeout(8000) });
    if (r.ok) { CONTEO = await r.json(); encEnLinea = true; pintarEncuesta(); }
  } catch {}
}
function pintarEncuesta() {
  $('#encuestas').innerHTML = PREG.map(p => {
    const ops = T[LANG][p + '_ops'], mio = miVoto(p);
    let cs = ops.map((_, i) => (encEnLinea && CONTEO?.[p]?.[i]) || 0);
    if (!encEnLinea && mio !== null) cs = ops.map((_, i) => i === mio ? 1 : 0);
    const tot = cs.reduce((a, b) => a + b, 0);
    const verRes = mio !== null || tot > 0;
    const botones = ops.map((o, i) => {
      const pc = tot ? Math.round(cs[i] / tot * 100) : 0;
      return `<button class="enc-op ${mio === i ? 'on' : ''}" data-p="${p}" data-i="${i}"><i data-w="${verRes ? pc : 0}"></i><span>${esc(o)}</span>${verRes ? `<em>${pc} %</em>` : ''}</button>`;
    }).join('');
    const pie = !encEnLinea && mio !== null ? t('enc_local') : tot ? (tot === 1 ? t('voto1') : t('votos', { n: num(tot) })) : t('sin_votos');
    const comp = mio !== null ? `<a class="btn-prim" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(t('enc_txt', { o: ops[mio] }) + ' ' + URL_APP + '#encuesta')}">${t('enc_comp')}</a>` : '';
    return `<div class="enc"><h3>${esc(t(p))}</h3>${botones}<p class="enc-tot">${pie}</p>${comp}</div>`;
  }).join('');
  requestAnimationFrame(() => document.querySelectorAll('.enc-op i').forEach(i => i.style.width = i.dataset.w + '%'));
  const f = FOTOS.campo || FOTOS.campesino;
  if (f) $('#encuesta').style.backgroundImage = `linear-gradient(135deg,rgba(16,36,26,.94),rgba(36,72,31,.86)),url('${f}')`;
}

/* ---------- Preguntas (se marcan en el celular) ---------- */
const respondidas = () => { try { return JSON.parse(localStorage.getItem('cc_preg') || '[]'); } catch { return []; } };
function pintarPreguntas() {
  if (!D.c) return;
  const ok = respondidas();
  $('#listaPreguntas').innerHTML = D.c.preguntas.map((p, i) => `<div class="pg rv ${ok.includes(i) ? 'ok' : ''}" data-i="${i}"><h3>${esc(Tx(p))}</h3></div>`).join('');
}
function textoPreguntasWa() {
  return t('pg_wa_txt') + '\n\n' + D.c.preguntas.map((p, i) => `${i + 1}. ${Tx(p)}`).join('\n') + '\n\n' + URL_APP;
}

/* ---------- Acciones, línea, autoridades ---------- */
function pintarAcciones() {
  if (!D.c) return;
  $('#listaAcciones').innerHTML = D.c.acciones.map(a => {
    const interno = a.link.startsWith('#') || a.link.startsWith('mailto:');
    return `<article class="acc rv"><h3>${esc(Tx(a, 't', 't_en'))}</h3><p>${esc(Tx(a))}</p><a href="${esc(a.link)}" ${interno ? '' : 'target="_blank" rel="noopener"'}>${esc(Tx(a, 'link_es', 'link_en'))}</a></article>`;
  }).join('');
}
function pintarLinea() {
  if (!D.c) return;
  $('#lineaT').innerHTML = [...D.c.linea].sort((a, b) => a.f.localeCompare(b.f)).map(x => `<li class="rv"><time>${fechaCorta(x.f, x)}</time><p>${esc(Tx(x))}</p><a href="${esc(x.url)}" target="_blank" rel="noopener">${t('fuente')}</a></li>`).join('');
}
function pintarAutoridades() {
  if (!D.c) return;
  $('#autoridades').innerHTML = D.c.autoridades.map(a => `<div class="reg rv"><h3>${esc(a.q)}</h3><div class="who">${esc(LANG === 'en' && (a.who_en || a.en_who) ? (a.who_en || a.en_who) : a.who)}</div><p>${esc(Tx(a))}</p></div>`).join('');
  const f = FOTOS.rio || FOTOS.caucasia;
  if (f) $('#quienresponde').style.backgroundImage = `linear-gradient(135deg,rgba(12,26,17,.95),rgba(12,26,17,.86)),url('${f}')`;
}

/* ---------- Videos ---------- */
function pintarVideos() {
  const vs = D.videos.items || [];
  if (!vs.length) {
    $('#reproductor').innerHTML = `<a class="btn-prim" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Caucasia Antioquia víctimas proyectos productivos')}" target="_blank" rel="noopener">${t('buscar_yt')}</a>`;
    $('#listaVideos').innerHTML = `<p class="intro">${t('sin_videos')}</p>`;
    return;
  }
  const poner = id => {
    $('#reproductor').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    document.querySelectorAll('.vd').forEach(v => v.classList.toggle('on', v.dataset.id === id));
  };
  $('#listaVideos').innerHTML = vs.slice(0, 12).map(v => `<button class="vd" data-id="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/mqdefault.jpg" alt="" loading="lazy"><div>${esc(v.titulo)}<small>${esc(v.canal)}${v.hace ? ' · ' + esc(v.hace) : ''}</small></div></button>`).join('');
  $('#listaVideos').onclick = e => { const b = e.target.closest('.vd'); if (b) poner(b.dataset.id); };
  if (!$('#reproductor iframe')) poner(vs[0].id);
}

/* ---------- Derecho de petición ---------- */
const ENTIDADES = [
  ['Alcaldía de Caucasia — Atención al ciudadano', 'contactenos@caucasia-antioquia.gov.co'],
  ['Personería Municipal de Caucasia', 'personeria@caucasia-antioquia.gov.co'],
  ['Unidad para las Víctimas — Servicio al ciudadano', 'servicioalciudadano@unidadvictimas.gov.co'],
  ['Contraloría General de la República', 'cgr@contraloria.gov.co'],
  ['Procuraduría General de la Nación', 'quejas@procuraduria.gov.co']
];
const SIN_CORREO = ['Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S. (NIT 901976462)', 'Centro Técnico Linda Rosas LINTEC S.A.S. (NIT 901646211)'];
const ASUNTO = 'Derecho de petición — Proyecto de fortalecimiento de unidades productivas agroindustriales de víctimas en Caucasia (Alcaldía, LINTEC y EGDN)';
const SOY = {
  soy_vic: 'víctima del conflicto armado inscrita en el Registro Único de Víctimas',
  soy_camp: 'campesino(a) y productor(a) del municipio',
  soy_ciud: 'ciudadano(a) contribuyente',
  soy_vee: 'veedor(a) ciudadano(a)',
  soy_per: 'periodista o comunicador(a)'
};
const datosForm = () => Object.fromEntries(new FormData($('#formPet')));
function pintarSelSoy() {
  const sel = $('#selSoy'), v = sel.value;
  sel.innerHTML = Object.keys(SOY).map(k => `<option value="${k}">${esc(t(k))}</option>`).join('');
  sel.value = v || 'soy_ciud';
}
function textoPeticion() {
  const f = datosForm();
  const soy = SOY[f.soy] || SOY.soy_ciud;
  const hoy = new Intl.DateTimeFormat('es-CO', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  return `${f.ciudad || '[Ciudad]'}, ${hoy}

Señores
Alcaldía Municipal de Caucasia; Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S. (EGDN); Centro Técnico Linda Rosas LINTEC S.A.S.; Unidad para la Atención y Reparación Integral a las Víctimas; Personería Municipal de Caucasia; Contraloría General de la República; Procuraduría General de la Nación.

Asunto: Derecho de petición de información sobre el proyecto «Fortalecimiento de unidades productivas agroindustriales» para la población víctima del conflicto armado en Caucasia, socializado el 9 de diciembre de 2026 en el Teatro Municipal.

Yo, ${f.nombre || '[Nombre completo]'}, identificado(a) con cédula de ciudadanía ${f.cc || '[Cédula]'}, ${soy}, en ejercicio del derecho fundamental de petición del artículo 23 de la Constitución Política y de la Ley 1755 de 2015 (incluido su artículo 32 frente a las personas jurídicas privadas que cumplen funciones o manejan recursos públicos), respetuosamente solicito la siguiente información, cada entidad dentro de su competencia:

1. Número del convenio o contrato con el que se ejecuta en Caucasia el proyecto «Implementación de estrategias que permitan mejorar la productividad, rentabilidad y sostenibilidad ambiental de las unidades productivas agroindustriales de población víctima de la violencia en los municipios de El Bagre, Cáceres y Caucasia», código BPIN 20251301010478, con copia o enlace del expediente en SECOP II. En particular, solicito confirmar si el convenio publicado por EGDN con el Centro Técnico Linda Rosas LINTEC S.A.S. el 14 de abril de 2026 por $44.908.279.144 corresponde a este proyecto, y conocer el objeto y el valor del contrato de operación logística con Prime Logistics S.A.S. por $4.804.720.855 (SECOP II, proceso CO1.NTC.10374671).

2. Fuente de los recursos (Sistema General de Regalías, Presupuesto General de la Nación, Departamento, Municipio u otra), valor total del proyecto, valor destinado a Caucasia frente a El Bagre y Cáceres, y aportes de cada parte, incluida la Alcaldía de Caucasia.

3. Papel de cada organizador: quién contrata, quién ejecuta, quién opera en terreno, quién supervisa y quién hace la interventoría, con el nombre del supervisor o interventor.

4. Número de unidades productivas y de familias que se beneficiarán en Caucasia, criterios y procedimiento de selección, fechas de inscripción y lugar y fecha en que se publicará la lista de unidades beneficiadas. No solicito datos personales; basta con cifras consolidadas y nombres de asociaciones u organizaciones.

5. Detalle de los activos productivos que recibirá cada unidad (tipo, cantidad, valor unitario y fecha de entrega), de la capacitación y asistencia técnica (temas, horas, responsables) y de la estrategia de comercialización (compradores, mercados y metas de venta).

6. Composición accionaria de la Empresa Generadora de Desarrollo Nacional S.E.M. S.A.S.: entidades públicas socias y su porcentaje de participación, y razones y procedimiento por los cuales se escogió al Centro Técnico Linda Rosas LINTEC S.A.S. como socio u operador.

7. Cronograma del proyecto, indicadores y metas, y fechas en que se rendirá cuentas a la comunidad de Caucasia.

8. A la Unidad para las Víctimas: si conoce el proyecto, si está articulado con el Plan de Acción Territorial de Caucasia y si participa en la verificación de la inscripción de los beneficiarios en el Registro Único de Víctimas.

9. Canal oficial para denunciar si alguna persona pide dinero, un porcentaje de lo entregado o cualquier favor a cambio de inscribirse o de ser beneficiario.

Si alguna entidad no es competente para responder alguno de los puntos, le solicito darle traslado a la entidad competente e informarme, según el artículo 21 de la Ley 1755 de 2015.

Recibiré respuesta en el correo electrónico ${f.correo || '[correo]'}${f.tel ? ' y en el celular ' + f.tel : ''}.

Atentamente,

${f.nombre || '[Nombre completo]'}
C.C. ${f.cc || '[Cédula]'}
${f.ciudad || '[Ciudad]'}`;
}
function pintarPeticion() {
  pintarSelSoy();
  $('#destinos').innerHTML = ENTIDADES.map(([n, c]) => `<li>${esc(n)} — <span>${esc(c)}</span></li>`).join('') +
    SIN_CORREO.map(n => `<li>${esc(n)} — <span>${t('sin_correo')}</span></li>`).join('');
  $('#petTexto').textContent = textoPeticion();
}

/* ---------- Todas las noticias y créditos ---------- */
let cuantas = 20;
function pintarTodas() {
  const ts = todas();
  $('#todas').innerHTML = ts.slice(0, cuantas).map(n => `<a class="lf" href="${esc(n.url)}" target="_blank" rel="noopener"><time>${fechaLarga(n.fecha)}</time><div><span>${esc(n.fuente)}</span><b>${esc(n.titulo)}</b></div></a>`).join('');
  $('#btnMas').style.display = ts.length > cuantas ? '' : 'none';
  const h = D.noticias.actualizado;
  $('#robotHora').textContent = h ? t('robot', { h: fechaLarga(h, true) }) : '';
  const cr = D.creditos.map(c => `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.autor)}${c.licencia ? ' (' + esc(c.licencia) + ')' : ''}</a>`).join(', ');
  $('#creditosFotos').innerHTML = cr ? t('creditos', { c: cr }) : '';
}

/* ---------- Animaciones al bajar ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('ya');
  io.unobserve(e.target);
}), { threshold: .12 }) : null;
function revelar() {
  document.querySelectorAll('.rv:not(.ya)').forEach(el => { if (io) io.observe(el); else el.classList.add('ya'); });
}

function pintarTodo() {
  aplicarIdioma(); pintarHero(); tickReloj(); pintarCinta(); pintarRapidas(); pintarHoy(); pintarAfiche(); pintarHallazgos(); pintarSecop();
  pintarEncuesta(); pintarPreguntas(); pintarAcciones(); pintarLinea(); pintarAutoridades(); pintarVideos(); pintarPeticion(); pintarTodas(); revelar();
}

async function vivo(q) {
  const est = $('#estadoBusq');
  est.textContent = t('busc_cargando');
  try {
    const r = await buscarEnVivo(q);
    if (!r.length) throw new Error('vacio');
    est.textContent = t('busc_ok', { n: r.length });
    if (q) {
      fotoRelleno = 0;
      $('#hoyLista').innerHTML = mezclar(r).slice(0, 12).map((n, i) => tarjeta(n, i === 0)).join('');
      revelar();
    } else { enVivo = mezclar(enVivo, r); pintarHoy(); pintarCinta(); pintarHero(); pintarTodas(); revelar(); }
  } catch { est.textContent = t('busc_nada'); }
}
function buscarDesde(q) { $('#q').value = q; $('#hoy').scrollIntoView({ behavior: 'smooth' }); vivo(q); }
async function actualizar() {
  const b = $('#btnActualizar');
  b.classList.add('cargando');
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas();
  await vivo($('#q').value.trim());
  b.classList.remove('cargando');
}

/* ---------- Arranque ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  aplicarIdioma();
  await Promise.all([cargarTodo(), cargarConteo()]);
  pintarTodo(); animarCuentas(); rotarHero();
  setInterval(tickReloj, 1000);
  vivo('');  // búsqueda en vivo al abrir
  $('#btnActualizar').onclick = actualizar;
  $('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; try { localStorage.setItem('cc_lang', LANG); } catch {} pintarTodo(); animarCuentas(); };
  $('#btnBuscar').onclick = () => vivo($('#q').value.trim());
  $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') vivo($('#q').value.trim()); });
  $('#rapidas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) buscarDesde(b.dataset.q); });
  $('#encuestas').addEventListener('click', e => { const b = e.target.closest('.enc-op'); if (b) votar(b.dataset.p, +b.dataset.i); });
  $('#listaPreguntas').addEventListener('click', e => {
    const c = e.target.closest('.pg'); if (!c) return;
    const i = +c.dataset.i; let ok = respondidas();
    ok = ok.includes(i) ? ok.filter(x => x !== i) : [...ok, i];
    try { localStorage.setItem('cc_preg', JSON.stringify(ok)); } catch {}
    c.classList.toggle('ok');
  });
  $('#btnPregWa').onclick = () => { if (D.c) window.open(`https://wa.me/?text=${encodeURIComponent(textoPreguntasWa())}`, '_blank'); };
  $('#btnMas').onclick = () => { cuantas += 20; pintarTodas(); };
  $('#formPet').addEventListener('input', () => $('#petTexto').textContent = textoPeticion());
  $('#formPet').addEventListener('change', () => $('#petTexto').textContent = textoPeticion());
  const para = () => ENTIDADES.map(x => x[1]).join(',');
  $('#formPet').addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:${para()}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`;
  });
  $('#btnGmail').onclick = () => {
    if (!$('#formPet').reportValidity()) return;
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(para())}&su=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(textoPeticion())}`, '_blank');
  };
  $('#btnCopiar').onclick = async () => {
    try { await navigator.clipboard.writeText(textoPeticion()); $('#btnCopiar').textContent = t('copiado'); setTimeout(() => $('#btnCopiar').textContent = t('pe_copiar'), 2000); } catch {}
  };
  $('#btnCompartir').onclick = () => window.open(`https://wa.me/?text=${encodeURIComponent(t('compartir_txt') + ' ' + URL_APP)}`, '_blank');
  // Se refresca sola mientras está abierta y al volver a la app
  setInterval(actualizar, 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') actualizar(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
});
