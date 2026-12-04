# Andrés Rojas · Psicólogo clínico (F.P.V. 17.522)

Web estática (Vite + React + Tailwind). Sin servidor ni base de datos: los textos viven en
`src/config/consulta.json` y `src/config/tests.json`.

```bash
npm ci
npm run dev       # http://127.0.0.1:3007  ·  panel de edición en #/panel (solo en local)
npm run build     # genera dist/ (incluye _headers de seguridad para Netlify / Cloudflare Pages)
npm run pruebas   # cálculo de los tests
npm run lint      # comprobación de tipos
```

Vista previa en GitHub Pages: `main` → `/psicogenesis/`, rama `auditoria` → `/psicogenesis/propuesta/`.
