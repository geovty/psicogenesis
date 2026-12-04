import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, type Plugin } from 'vite';

/*
 * Guardado del PANEL DE CONTROL (solo en el Mac, nunca en la web publicada).
 * - Solo existe con `vite` en modo desarrollo (apply: 'serve').
 * - Solo acepta peticiones que llegan desde 127.0.0.1.
 * - Solo puede escribir 2 archivos JSON concretos y fotos en public/img/.
 * Fase 1 del paraguas: sin base de datos. Para publicar, se vuelve a generar la web.
 */
function panelGuardar(): Plugin {
  const raiz = __dirname;
  const ARCHIVOS: Record<string, string> = {
    consulta: path.join(raiz, 'src/config/consulta.json'),
    tests: path.join(raiz, 'src/config/tests.json'),
  };
  const leerCuerpo = (req: any) =>
    new Promise<string>((ok, mal) => {
      let datos = '';
      req.on('data', (t: Buffer) => {
        datos += t;
        if (datos.length > 8_000_000) mal(new Error('demasiado grande'));
      });
      req.on('end', () => ok(datos));
    });
  const esLocal = (req: any) => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket?.remoteAddress);

  return {
    name: 'panel-guardar',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        if (!req.url?.startsWith('/__panel/')) return next();
        const responder = (codigo: number, cuerpo: object) => {
          res.statusCode = codigo;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(cuerpo));
        };
        if (!esLocal(req)) return responder(403, { error: 'Solo desde este Mac' });
        // Anti-DNS-rebinding: el nombre pedido debe ser el propio Mac.
        const host = String(req.headers.host || '').replace(/:\d+$/, '');
        if (!['127.0.0.1', 'localhost', '[::1]'].includes(host)) return responder(403, { error: 'Host no permitido' });
        // Anti-CSRF: una web ajena abierta en tu navegador no puede usar el panel.
        const origen = req.headers.origin;
        const puerto = String(req.headers.host || '').split(':').pop();
        const origenesPropios = [`http://127.0.0.1:${puerto}`, `http://localhost:${puerto}`];
        if (origen && !origenesPropios.includes(origen)) return responder(403, { error: 'Origen no permitido' });
        const sitio = req.headers['sec-fetch-site'];
        if (sitio && !['same-origin', 'none'].includes(sitio)) return responder(403, { error: 'Petición entre sitios bloqueada' });
        if (req.method === 'POST' && !String(req.headers['content-type'] || '').startsWith('application/json'))
          return responder(415, { error: 'Solo JSON' });

        // Mapa de nodos de graphify, servido con la librería en LOCAL (nada sale a unpkg/jsdelivr: Proxy302).
        if (req.method === 'GET' && req.url === '/__panel/mapa') {
          const mapa = path.join(raiz, 'graphify-out/graph.html');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          if (!fs.existsSync(mapa)) return res.end('<p style="font-family:sans-serif;padding:2rem">Aún no hay mapa. Pide a Claude: «actualiza el mapa de nodos».</p>');
          const html = fs
            .readFileSync(mapa, 'utf-8')
            .replace(/https:\/\/unpkg\.com\/vis-network@[^"']+/g, '/__panel/vis-network.min.js')
            .replace(/<script[^>]+cdn\.jsdelivr\.net[^>]*><\/script>/g, '');
          return res.end(html);
        }
        if (req.method === 'GET' && req.url === '/__panel/vis-network.min.js') {
          res.setHeader('Content-Type', 'text/javascript');
          return res.end(fs.readFileSync(path.join(raiz, 'panel-mapa/vis-network.min.js')));
        }

        if (req.method !== 'POST') return responder(405, { error: 'Método no permitido' });
        try {
          const cuerpo = JSON.parse(await leerCuerpo(req));
          if (req.url === '/__panel/guardar') {
            const destino = ARCHIVOS[cuerpo.archivo];
            if (!destino || !cuerpo.datos || typeof cuerpo.datos !== 'object' || Array.isArray(cuerpo.datos))
              return responder(400, { error: 'Archivo no permitido' });
            // Segunda red de seguridad: no se acepta un archivo al que le falten secciones que ya existen.
            const actual = JSON.parse(fs.readFileSync(destino, 'utf-8'));
            const faltan = Object.keys(actual).filter((k) => !k.startsWith('_') && !(k in cuerpo.datos));
            if (faltan.length) return responder(400, { error: `Faltan secciones: ${faltan.join(', ')}` });
            // Copia de seguridad antes de sobrescribir
            const copias = path.join(raiz, 'copias-panel');
            fs.mkdirSync(path.join(copias, 'antiguas'), { recursive: true });
            const sello = new Date().toISOString().replace(/[:.]/g, '-');
            fs.copyFileSync(destino, path.join(copias, `${cuerpo.archivo}-${sello}.json`));
            // Conservar solo las 30 copias más recientes de cada archivo.
            fs.readdirSync(copias)
              .filter((f) => f.startsWith(`${cuerpo.archivo}-20`) && f.endsWith('.json'))
              .sort()
              .slice(0, -30)
              .forEach((f) => fs.renameSync(path.join(copias, f), path.join(copias, 'antiguas', f)));
            fs.writeFileSync(destino, JSON.stringify(cuerpo.datos, null, 1) + '\n', 'utf-8');
            return responder(200, { ok: true });
          }
          if (req.url === '/__panel/og') {
            const m = /^data:image\/jpeg;base64,(.+)$/.exec(String(cuerpo.dataUrl || ''));
            if (!m) return responder(400, { error: 'JPEG no válido' });
            fs.writeFileSync(path.join(raiz, 'public/og.jpg'), Buffer.from(m[1], 'base64'));
            return responder(200, { ok: true, ruta: '/og.jpg' });
          }
          if (req.url === '/__panel/imagen') {
            const nombre = String(cuerpo.nombre || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
            const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(String(cuerpo.dataUrl || ''));
            if (!nombre || !m) return responder(400, { error: 'Imagen no válida' });
            const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
            const archivo = `${nombre}.${ext}`;
            fs.writeFileSync(path.join(raiz, 'public/img', archivo), Buffer.from(m[2], 'base64'));
            return responder(200, { ok: true, ruta: `/img/${archivo}` });
          }
          return responder(404, { error: 'No existe' });
        } catch (e: any) {
          return responder(400, { error: e.message });
        }
      });
    },
  };
}

/*
 * CABECERAS DE SEGURIDAD de la web publicada. Se escriben en dist/_headers (Cloudflare Pages y Netlify las aplican)
 * y se usan también en `vite preview` para probarlas antes de publicar.
 * - CSP: solo se ejecuta código de la propia web; nada de scripts, fuentes ni rastreadores de terceros.
 * - Sin marcos (nadie puede incrustar la web para engañar), sin cámara/micrófono/ubicación.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ');
export const CABECERAS: Record<string, string> = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
// En la vista previa por HTTP (teléfono en la Wi-Fi) no se fuerza HTTPS.
const CABECERAS_PREVIA = Object.fromEntries(
  Object.entries(CABECERAS)
    .filter(([k]) => k !== 'Strict-Transport-Security')
    .map(([k, v]) => [k, k === 'Content-Security-Policy' ? v.replace('; upgrade-insecure-requests', '') : v])
);

/*
 * SEO: título, descripción, Open Graph, datos estructurados, robots.txt y sitemap.xml
 * se generan desde consulta.json («seo», «profesional», «contacto»). Nada se envía a terceros.
 */
function seo(): Plugin {
  const leer = () => JSON.parse(fs.readFileSync(path.join(__dirname, 'src/config/consulta.json'), 'utf-8'));
  const e = (x: string) => String(x).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return {
    name: 'seo',
    transformIndexHtml(html) {
      const c = leer();
      const d = c.seo.dominio.replace(/\/$/, '');
      const ld = {
        '@context': 'https://schema.org',
        '@type': 'Psychologist',
        name: `${c.profesional.nombre} · ${c.profesional.titulo}`,
        description: c.seo.descripcion,
        url: d,
        image: d + c.profesional.foto,
        telephone: '+' + c.contacto.whatsappNumero,
        areaServed: 'VE',
        availableLanguage: 'es',
        identifier: c.profesional.fpv,
        sameAs: c.redes.lista.filter((r: any) => r.activo && /^https:\/\//.test(r.url)).map((r: any) => r.url),
        priceRange: `${Math.min(...c.tarifas.lista.map((x: any) => x.precio))}–${Math.max(...c.tarifas.lista.map((x: any) => x.precio))} ${c.tarifas.moneda}`,
      };
      const metas = `
    <title>${e(c.seo.titulo)}</title>
    <meta name="description" content="${e(c.seo.descripcion)}" />
    <meta name="keywords" content="${e(c.seo.palabras.join(', '))}" />
    <link rel="canonical" href="${d}/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_VE" />
    <meta property="og:title" content="${e(c.seo.titulo)}" />
    <meta property="og:description" content="${e(c.seo.descripcion)}" />
    <meta property="og:url" content="${d}/" />
    <meta property="og:image" content="${d}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
      return html
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/\s*<meta name="description"[^>]*>/, '')
        .replace(/\s*<meta (property|name)="(og|twitter):[^>]*>/g, '')
        .replace('</head>', metas + '\n  </head>');
    },
    generateBundle() {
      const c = leer();
      const d = c.seo.dominio.replace(/\/$/, '');
      const lineas = Object.entries(CABECERAS).map(([k, v]) => `  ${k}: ${v}`).join('\n');
      this.emitFile({ type: 'asset', fileName: '_headers', source: `/*\n${lineas}\n/sw.js\n  Cache-Control: no-cache\n` });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${d}/sitemap.xml\n` });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${d}/</loc><changefreq>monthly</changefreq></url></urlset>\n` });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), panelGuardar(), seo()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    preview: { headers: CABECERAS_PREVIA },
    server: {
      host: '127.0.0.1',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : { ignored: ['**/copias-panel/**', '**/graphify-out/**'] },
    },
  };
});
