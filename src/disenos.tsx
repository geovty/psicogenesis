import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import type { Consulta } from './contenido';

/*
 * Diseños para compartir, coherentes con la web (V4):
 *  - Vista previa del enlace (Open Graph) 1200×630
 *  - Publicación de Instagram 1080×1350
 *  - Historia 1080×1920
 * Se dibujan como SVG con los textos y colores de consulta.json («compartir»)
 * y se descargan como PNG desde el panel. Composición (skill de carruseles):
 * una sola idea, titular en el tercio superior, foto como único elemento de peso,
 * máximo 2 tipografías (Roboto + Plus Jakarta Sans), contraste ≥ 4,5:1.
 */

export const FORMATOS = {
  enlace: { ancho: 1200, alto: 630, nombre: 'Vista previa del enlace (WhatsApp, Facebook…)', archivo: 'og' },
  post: { ancho: 1080, alto: 1350, nombre: 'Publicación de Instagram 4:5', archivo: 'post-instagram' },
  historia: { ancho: 1080, alto: 1920, nombre: 'Historia de Instagram 9:16', archivo: 'historia-instagram' },
} as const;
export type Formato = keyof typeof FORMATOS;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Parte un texto en líneas de como máximo `max` caracteres. */
function lineas(texto: string, max: number) {
  const out: string[] = [];
  let l = '';
  for (const p of texto.split(/\s+/)) {
    if ((l + ' ' + p).trim().length > max && l) { out.push(l); l = p; } else l = (l + ' ' + p).trim();
  }
  if (l) out.push(l);
  return out;
}

async function aDataUrl(url: string) {
  const r = await fetch(url);
  const b = await r.blob();
  return new Promise<string>((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result)); fr.readAsDataURL(b); });
}

let fuentesCache: string | null = null;
async function fuentesCss() {
  if (fuentesCache) return fuentesCache;
  const [roboto, jakarta] = await Promise.all([aDataUrl('/fonts/roboto-latin.woff2'), aDataUrl('/fonts/jakarta-latin.woff2')]);
  fuentesCache = `@font-face{font-family:'Roboto';font-weight:700 900;src:url(${roboto}) format('woff2')}@font-face{font-family:'Plus Jakarta Sans';font-weight:400 700;src:url(${jakarta}) format('woff2')}`;
  return fuentesCache;
}

export async function crearSvg(c: Consulta, formato: Formato) {
  const { ancho: W, alto: H } = FORMATOS[formato];
  const s = c.compartir;
  const foto = await aDataUrl(c.profesional.foto);
  const css = await fuentesCss();
  const vertical = formato !== 'enlace';
  const historia = formato === 'historia';

  // ── Composición en flujo (nada se superpone). Zonas seguras de historia: 250 px arriba y abajo.
  const L = vertical
    ? { P: 90, top: historia ? 270 : 110, tit: historia ? 84 : 72, maxCar: historia ? 19 : 21, pil: 22, sub: historia ? 34 : 30, maxSub: 40, cta: historia ? 36 : 32, abajo: historia ? 260 : 80 }
    : { P: 70, top: 92, tit: 56, maxCar: 21, pil: 16, sub: 23, maxSub: 46, cta: 24, abajo: 34 };
  const P = L.P;
  const cx = vertical ? W / 2 : P; // x de los textos
  const anchor = vertical ? ';text-anchor:middle' : '';
  const tit = L.tit;
  const lTit = lineas(s.titulo, L.maxCar);
  const lDest = lineas(s.destacado, L.maxCar);
  const lSub = lineas(s.subtitulo, L.maxSub);
  const alto = (n: number, t: number) => n * t;

  // Píldora
  const pilTexto = c.portada.pildora.toUpperCase();
  const pilH = L.pil * 2.5;
  const pilW = pilTexto.length * L.pil * 0.68 + L.pil * 3.2;
  const pilX = vertical ? (W - pilW) / 2 : P;
  const pilY = L.top;
  // Titular
  const yTit = pilY + pilH + tit * 1.05;
  const salto = tit * 1.08;
  const yUltima = yTit + (lTit.length + lDest.length - 1) * salto;
  // Subtítulo, botón y web: en la horizontal siguen al titular; en vertical van abajo.
  const ctaH = L.cta * 2.5;
  const ctaW = s.llamada.length * L.cta * 0.58 + L.cta * 3;
  const yWeb = H - L.abajo;
  const yCta = vertical ? yWeb - L.sub * 1.6 - ctaH : yUltima + tit * 0.7 + alto(lSub.length, L.sub * 1.35) + L.sub * 0.9;
  const ySub = vertical ? yCta - L.sub * 1.0 - alto(lSub.length - 1, L.sub * 1.35) : yUltima + tit * 0.7 + L.sub;
  // Foto: en vertical ocupa el hueco entre titular y subtítulo; en horizontal, la columna derecha.
  let fotoW: number, fotoH: number, fotoX: number, fotoY: number;
  if (vertical) {
    const hueco = ySub - L.sub - (yUltima + tit * 0.6) - 110;
    fotoH = Math.min(hueco, historia ? 760 : 520);
    fotoW = Math.min(fotoH * 0.86, W - P * 2 - 120);
    fotoX = (W - fotoW) / 2;
    fotoY = yUltima + tit * 0.6 + 55 + (hueco - fotoH) / 2;
  } else {
    fotoW = 360; fotoH = 410;
    fotoX = W - P - fotoW; fotoY = (H - fotoH) / 2;
  }

  const textoTitular = [
    ...lTit.map((l, i) => `<text x="${cx}" y="${yTit + i * salto}" class="t">${esc(l)}</text>`),
    ...lDest.map((l, i) => `<text x="${cx}" y="${yTit + (lTit.length + i) * salto}" class="t d">${esc(l)}</text>`),
  ].join('');
  const anchoDest = lDest[lDest.length - 1].length * tit * 0.5;
  const xSub = vertical ? W / 2 - anchoDest / 2 : P;
  const yS = yUltima + tit * 0.22;
  const subrayado = `<path d="M${xSub},${yS} Q${xSub + anchoDest / 2},${yS + tit * 0.22} ${xSub + anchoDest},${yS} Q${xSub + anchoDest / 2},${yS - tit * 0.12} ${xSub},${yS} Z" fill="${s.colorAcento}"/>`;

  const pildora = `<rect x="${pilX}" y="${pilY}" width="${pilW}" height="${pilH}" rx="${pilH / 2}" fill="#fff" stroke="${s.colorPrincipal}" stroke-opacity=".3" stroke-width="2"/>
    <circle cx="${pilX + L.pil * 1.3}" cy="${pilY + pilH / 2}" r="${L.pil * 0.3}" fill="${s.colorPrincipal}"/>
    <text x="${pilX + L.pil * 2.1}" y="${pilY + pilH / 2 + L.pil * 0.36}" class="p">${esc(pilTexto)}</text>`;

  const ctaX = vertical ? (W - ctaW) / 2 : P;
  const cta = `<rect x="${ctaX}" y="${yCta}" width="${ctaW}" height="${ctaH}" rx="${ctaH * 0.32}" fill="${s.colorAcento}" filter="url(#sombra)"/>
    <text x="${ctaX + ctaW / 2}" y="${yCta + ctaH / 2 + L.cta * 0.36}" class="c" text-anchor="middle">${esc(s.llamada)}</text>`;
  const sub = lSub.map((l, i) => `<text x="${cx}" y="${ySub + i * L.sub * 1.35}" class="s">${esc(l)}</text>`).join('');
  const web = `<text x="${cx}" y="${yWeb}" class="w">${esc(s.web)}</text>`;

  const bR = vertical ? 22 : 17;
  const badgeW = c.profesional.fpv.length * bR * 0.72 + bR * 2;
  const badgeH = bR * 2.2;
  const tarjeta = `
    <rect x="${fotoX - 22}" y="${fotoY - 22}" width="${fotoW + 44}" height="${fotoH + 44}" rx="46" fill="#fff" stroke="#91A7BB" stroke-opacity=".3" stroke-width="2" filter="url(#sombra)"/>
    <clipPath id="cf"><rect x="${fotoX}" y="${fotoY}" width="${fotoW}" height="${fotoH}" rx="34"/></clipPath>
    <image href="${foto}" x="${fotoX}" y="${fotoY}" width="${fotoW}" height="${fotoH}" preserveAspectRatio="xMidYMin slice" clip-path="url(#cf)"/>
    <rect x="${fotoX}" y="${fotoY}" width="${fotoW}" height="${fotoH}" rx="34" fill="none" stroke="${s.colorPrincipal}" stroke-opacity=".2" stroke-width="4"/>
    <rect x="${fotoX + fotoW - badgeW - 16}" y="${fotoY + fotoH - badgeH - 16}" width="${badgeW}" height="${badgeH}" rx="${badgeH / 2}" fill="${s.colorAcento}"/>
    <text x="${fotoX + fotoW - badgeW / 2 - 16}" y="${fotoY + fotoH - 16 - badgeH / 2 + bR * 0.36}" class="b" text-anchor="middle">${esc(c.profesional.fpv)}</text>`;
  const css2 = `
      .t{font-family:Roboto;font-weight:900;font-size:${tit}px;fill:#2A2A2A;letter-spacing:-1px${anchor}}
      .d{fill:${s.colorPrincipal}}
      .p{font-family:'Plus Jakarta Sans';font-weight:700;font-size:${L.pil}px;fill:${s.colorPrincipal};letter-spacing:1.5px}
      .s{font-family:'Plus Jakarta Sans';font-weight:600;font-size:${L.sub}px;fill:#2A2A2A;fill-opacity:.8${anchor}}
      .c{font-family:'Plus Jakarta Sans';font-weight:800;font-size:${L.cta}px;fill:#2A2A2A}
      .b{font-family:'Plus Jakarta Sans';font-weight:800;font-size:${bR}px;fill:#2A2A2A;letter-spacing:1.5px}
      .w{font-family:'Plus Jakarta Sans';font-weight:700;font-size:${L.sub * 0.8}px;fill:#91A7BB${anchor}}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <style>${css}${css2}
    </style>
    <radialGradient id="g1"><stop offset="0" stop-color="#6BD4FF" stop-opacity=".22"/><stop offset="1" stop-color="#6BD4FF" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2"><stop offset="0" stop-color="${s.colorAcento}" stop-opacity=".35"/><stop offset="1" stop-color="${s.colorAcento}" stop-opacity="0"/></radialGradient>
    <radialGradient id="g3"><stop offset="0" stop-color="${s.colorPrincipal}" stop-opacity=".14"/><stop offset="1" stop-color="${s.colorPrincipal}" stop-opacity="0"/></radialGradient>
    <filter id="sombra" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="${s.colorPrincipal}" flood-opacity=".18"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="${s.colorFondo}"/>
  <circle cx="${W * 0.85}" cy="${H * 0.12}" r="${W * 0.45}" fill="url(#g1)"/>
  <circle cx="${W * 0.1}" cy="${H * 0.9}" r="${W * 0.4}" fill="url(#g2)"/>
  <circle cx="${W * 0.5}" cy="${H * 0.5}" r="${W * 0.5}" fill="url(#g3)"/>
  <circle cx="${W - 40}" cy="40" r="${vertical ? 170 : 120}" fill="none" stroke="#6BD4FF" stroke-opacity=".25" stroke-width="${vertical ? 22 : 16}"/>
  <circle cx="40" cy="${H - 40}" r="${vertical ? 120 : 80}" fill="none" stroke="${s.colorAcento}" stroke-opacity=".45" stroke-width="${vertical ? 12 : 9}"/>
  ${pildora}
  ${subrayado}
  ${textoTitular}
  ${tarjeta}
  ${sub}
  ${cta}
  ${web}
</svg>`;
}

export async function pngDataUrl(c: Consulta, formato: Formato, tipo = 'image/png', calidad?: number) {
  const { ancho, alto } = FORMATOS[formato];
  const svg = await crearSvg(c, formato);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  await img.decode();
  const lienzo = document.createElement('canvas');
  lienzo.width = ancho; lienzo.height = alto;
  lienzo.getContext('2d')!.drawImage(img, 0, 0);
  return lienzo.toDataURL(tipo, calidad);
}

export async function descargarPng(c: Consulta, formato: Formato) {
  const a = document.createElement('a');
  a.download = `${FORMATOS[formato].archivo}.png`;
  a.href = await pngDataUrl(c, formato);
  a.click();
}

/** Guarda el diseño «enlace» como public/og.jpg (JPEG ligero: WhatsApp no muestra vistas previas pesadas). Solo en el Mac. */
export async function guardarOg(c: Consulta) {
  const r = await fetch('/__panel/og', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dataUrl: await pngDataUrl(c, 'enlace', 'image/jpeg', 0.86) }) });
  if (!r.ok) throw new Error((await r.json()).error);
}

export function VistaDiseno({ c, formato }: { c: Consulta; formato: Formato }) {
  const [src, setSrc] = useState('');
  const [ok, setOk] = useState('');
  useEffect(() => {
    let vivo = true;
    crearSvg(c, formato).then((s) => vivo && setSrc('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s)));
    return () => { vivo = false; };
  }, [c, formato]);
  const f = FORMATOS[formato];
  return (
    <figure className="space-y-2">
      <div className="rounded-2xl border border-[#91A7BB]/30 bg-white shadow-xs overflow-hidden" style={{ aspectRatio: `${f.ancho} / ${f.alto}` }}>
        {src && <img src={src} alt={f.nombre} className="w-full h-full object-contain" />}
      </div>
      <figcaption className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#2A2A2A]">{f.nombre} · {f.ancho}×{f.alto}</span>
        <span className="flex gap-2">
          {formato === 'enlace' && (
            <button
              onClick={() => guardarOg(c).then(() => setOk('Guardada como imagen del enlace'), (e) => setOk('Error: ' + e.message))}
              className="px-3 py-1.5 rounded-xl bg-[#FFE571] text-[#2A2A2A] font-bold hover:bg-[#ffe04d]"
            >
              {ok || 'Usar como imagen del enlace'}
            </button>
          )}
          <button onClick={() => descargarPng(c, formato)} className="px-3 py-1.5 rounded-xl bg-[#4D76B4] text-white font-bold inline-flex items-center gap-1.5 hover:bg-[#3d629a]">
            <Download className="w-3.5 h-3.5" /> PNG
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
