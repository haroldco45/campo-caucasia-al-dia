// Robot de SECOP II (datos abiertos de datos.gov.co) — Campo Caucasia al Día — Vibras Positivas HM
// Busca procesos y contratos de la Empresa Generadora de Desarrollo Nacional (NIT 901976462), de LINTEC y de
// unidades productivas de víctimas. Marca primero los que mencionan Caucasia o el Bajo Cauca.
import { readFile, writeFile } from 'node:fs/promises';

const ARCHIVO = 'data/secop.json';
const BASE = 'https://www.datos.gov.co/resource/';
const PROCESOS = 'p6dx-8zbt';   // SECOP II - Procesos de Contratación
const CONTRATOS = 'jbjy-vk9h';  // SECOP II - Contratos Electrónicos
const NIT = '901976462';

const CONSULTAS = [
  [PROCESOS, { $where: `nit_entidad like '${NIT}%'` }],
  [CONTRATOS, { $where: `nit_entidad like '${NIT}%'` }],
  [PROCESOS, { $q: 'Generadora de Desarrollo Nacional' }],
  [CONTRATOS, { $q: 'Generadora de Desarrollo Nacional' }],
  [PROCESOS, { $q: 'LINTEC' }],
  [CONTRATOS, { $q: 'Linda Rosas' }],
  [PROCESOS, { $q: 'Caucasia unidades productivas' }],
  [CONTRATOS, { $q: 'Caucasia unidades productivas' }],
  [PROCESOS, { $q: '20251301010478' }],   // BPIN del proyecto de El Bagre, Cáceres y Caucasia
  [CONTRATOS, { $q: '20251301010478' }]
];
const ORG = /generadora de desarrollo|lintec|linda rosas|20251301010478/i;
const TEMA = /unidades? productiva|v[ií]ctima/i;
const CAUCASIA = /caucasia|bajo cauca/i;

const primero = (o, ...ks) => { for (const k of ks) { const v = o[k]; if (v !== undefined && v !== null && v !== '') return typeof v === 'object' ? (v.url || '') : String(v); } return ''; };

async function traer(ds, params) {
  const u = new URL(BASE + ds + '.json');
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  u.searchParams.set('$limit', '200');
  const r = await fetch(u, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${r.status} ${ds}`);
  return r.json();
}

function normalizar(x, ds) {
  const cands = ['descripci_n_del_procedimiento', 'objeto_del_contrato', 'descripcion_del_proceso', 'nombre_del_procedimiento', 'objeto_a_contratar'].map(k => String(x[k] || '')).filter(v => v && !/^no definido$/i.test(v));
  const objeto = cands.sort((a, b) => b.length - a.length)[0] || '';
  const id = primero(x, 'id_del_proceso', 'id_contrato', 'referencia_del_proceso', 'referencia_del_contrato', 'proceso_de_compra');
  const entidad = primero(x, 'entidad', 'nombre_entidad');
  const proveedor = primero(x, 'nombre_del_proveedor', 'proveedor_adjudicado', 'nombre_del_adjudicador');
  const valor = Number(primero(x, 'valor_del_contrato', 'precio_base', 'valor_total_adjudicacion')) || 0;
  const fecha = primero(x, 'fecha_de_firma', 'fecha_de_publicacion_del', 'fecha_de_publicacion', 'fecha_de_ultima_publicaci', 'fecha_de_inicio_del_contrato').slice(0, 10);
  const lugar = [primero(x, 'ciudad', 'ciudad_entidad', 'ciudad_de_la_unidad_de'), primero(x, 'departamento', 'departamento_entidad')].filter(Boolean).join(', ');
  const url = primero(x, 'urlproceso', 'url_proceso');
  const texto = JSON.stringify(x);
  return { id: `${ds}:${id || objeto.slice(0, 60)}`, fecha, objeto: objeto.replace(/\s+/g, ' ').trim().slice(0, 1200), entidad, proveedor, valor, lugar, url, caucasia: CAUCASIA.test(objeto), pertinente: ORG.test(texto) || (CAUCASIA.test(objeto) && TEMA.test(objeto)) };
}

async function main() {
  let previo = { items: [] };
  try { previo = JSON.parse(await readFile(ARCHIVO, 'utf8')); } catch {}
  const mapa = new Map(); // se rehace completo en cada corrida
  let ok = 0;
  for (const [ds, params] of CONSULTAS) {
    try {
      const filas = await traer(ds, params);
      for (const f of filas) {
        const n = normalizar(f, ds);
        if (!n.objeto || !n.pertinente) continue;
        mapa.set(n.id, n);
      }
      ok++;
      console.log(ds, JSON.stringify(params), filas.length);
    } catch (e) { console.log('fallo', ds, JSON.stringify(params), e.message); }
  }
  if (!ok) { console.log('SECOP no respondió; se deja lo anterior'); return; }
  const items = [...mapa.values()].sort((a, b) => (b.caucasia - a.caucasia) || String(b.fecha).localeCompare(String(a.fecha))).slice(0, 120);
  await writeFile(ARCHIVO, JSON.stringify({ actualizado: new Date().toISOString(), items }, null, 1));
  console.log('procesos guardados:', items.length, '· con Caucasia:', items.filter(i => i.caucasia).length);
}
main().catch(e => { console.error(e); process.exit(1); });
