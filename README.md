# Andrés Rojas · Psicólogo clínico (F.P.V. 17.522)

Web estática (Vite + React + Tailwind). Sin servidor ni base de datos: los textos viven en
`src/config/consulta.json` y `src/config/tests.json`.

```bash
npm ci
npm run dev       # http://127.0.0.1:3008  ·  panel de edición en #/panel (solo en local)
npm run build     # genera dist/ (incluye _headers de seguridad para Netlify / Cloudflare Pages)
npm run pruebas   # cálculo de los tests
npm run lint      # comprobación de tipos
```

Versión V8 (03/12/2026): base V7 + arreglos de auditoría (ayuda urgente, PHQ-9, foco, caché) + mejoras de la auditoría móvil
(sin huecos al desplazarse, letra mínima 12 px, títulos llanos en los tests, tarifas, portada y redes).
