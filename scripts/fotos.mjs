// Fotos reales del campo colombiano, el cacao y Caucasia, de Wikimedia Commons, con su crédito — Campo Caucasia al Día
// Solo descarga las que faltan. Necesita sharp.
import { readFile, writeFile, access, mkdir } from 'node:fs/promises';

const UA = 'CampoCaucasiaAlDia/1.0 (https://github.com/haroldco45/campo-caucasia-al-dia; app ciudadana de Vibras Positivas HM)';
const SLOTS = [
  { id: 'cacao', q: ['cacao Colombia mazorca', 'Theobroma cacao pods Colombia', 'cocoa pods tree Colombia', 'cacao fruit tree'], debe: /cacao|cocoa|theobroma/i, no: /chocolate bar|powder|drink|bebida|logo/i },
  { id: 'campo', q: ['campesino Colombia cultivo', 'agricultor colombiano', 'Colombian farmer field', 'campesinos Antioquia'], debe: /campesin|farmer|agricult|cultivo|finca|field|harvest|cosecha/i, no: /retrato oficial|portrait/i },
  { id: 'rio', q: ['Río Cauca Caucasia', 'Caucasia Antioquia río Cauca', 'Cauca River Antioquia', 'Río Cauca'], debe: /cauca/i, no: /mapa|map/i },
  { id: 'caucasia', q: ['Caucasia Antioquia', 'Caucasia Colombia', 'Bajo Cauca antioqueño'], debe: /caucasia|bajo cauca/i },
  { id: 'mercado', q: ['mercado campesino Colombia', 'plaza de mercado Colombia frutas', 'Colombian market fruits vegetables'], debe: /mercado|market|plaza/i },
  { id: 'trapiche', q: ['trapiche panela Colombia', 'panela Colombia producción', 'agroindustria rural Colombia'], debe: /trapiche|panela|agroindustr/i }
];

const limpiar = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const existe = async p => { try { await access(p); return true; } catch { return false; } };

async function commons(q) {
  const u = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1600&format=json&origin=*`;
  const r = await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error('commons ' + r.status);
  const j = await r.json();
  const pages = Object.values(j.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  return pages.map(p => ({ titulo: p.title, ii: p.imageinfo?.[0] })).filter(x => x.ii && /jpeg/.test(x.ii.mime) && x.ii.width >= 1000 && x.ii.width > x.ii.height * 1.15 && !/map|mapa|logo|escudo|bandera|flag|coat|diagram|plano/i.test(x.titulo));
}

async function main() {
  let sharp;
  try { sharp = (await import('sharp')).default; } catch { console.log('sin sharp: no bajo fotos'); return; }
  await mkdir('img', { recursive: true });
  let creditos = [];
  try { creditos = JSON.parse(await readFile('img/creditos.json', 'utf8')); } catch {}
  const usados = new Set(creditos.map(c => c.titulo));
  let nuevas = 0;
  for (const s of SLOTS) {
    const archivo = `img/${s.id}.jpg`;
    if (await existe(archivo) && creditos.some(c => c.archivo === archivo)) continue;
    let hecho = false;
    for (const q of s.q) {
      if (hecho) break;
      let cands = [];
      try { cands = await commons(q); } catch (e) { console.log('fallo', q, e.message); continue; }
      for (const c of cands.filter(c => (!s.debe || s.debe.test(c.titulo)) && (!s.no || !s.no.test(c.titulo))).slice(0, 4)) {
        if (usados.has(c.titulo)) continue;
        try {
          const r = await fetch(c.ii.thumburl || c.ii.url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(30000) });
          if (!r.ok) continue;
          const buf = Buffer.from(await r.arrayBuffer());
          await sharp(buf).rotate().resize(1600, 1000, { fit: 'cover', position: 'attention' }).jpeg({ quality: 80, mozjpeg: true }).toFile(archivo);
          const m = c.ii.extmetadata || {};
          creditos = creditos.filter(x => x.archivo !== archivo);
          creditos.push({
            archivo, slot: s.id,
            titulo: c.titulo,
            autor: limpiar(m.Artist?.value) || 'Wikimedia Commons',
            licencia: limpiar(m.LicenseShortName?.value) || '',
            url: c.ii.descriptionurl
          });
          usados.add(c.titulo);
          console.log('foto', s.id, '←', c.titulo);
          nuevas++; hecho = true; break;
        } catch (e) { console.log('no bajó', c.titulo, e.message); }
      }
    }
    if (!hecho) console.log('sin foto para', s.id);
  }
  await writeFile('img/creditos.json', JSON.stringify(creditos, null, 1));
  console.log('fotos nuevas:', nuevas);
}
main().catch(e => { console.error(e); process.exit(1); });
