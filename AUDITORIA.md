# Auditoría de la web · 3 de diciembre de 2026

Rama `auditoria` frente a `main` (versión V7 original).
Herramientas: revisión de código ponytail (nivel ultra) + guía de UI/UX ui-ux-pro-max + pruebas en Chromium (escritorio 1366 px y móvil 390 px).

- Original: https://geovty.github.io/psicogenesis/
- Propuesta: https://geovty.github.io/psicogenesis/propuesta/

**Qué es esta web:** la página de un psicólogo clínico. Explica los servicios y las tarifas, ofrece 8 tests autoaplicados y un registro ABC que funcionan solo en el teléfono del paciente, y lleva el contacto a WhatsApp. No tiene servidor ni base de datos. **Carga supuesta:** cientos de visitas al día; como todo ocurre en el navegador, la carga no es un riesgo.

## Resumen

| | Encontrado | Arreglado en la propuesta | Necesita decisión |
|---|---|---|---|
| Hay que arreglar | 3 | 2 | 1 |
| Conviene arreglar | 7 | 5 | 2 |
| Mejoras de diseño y contenido | 6 | 1 | 5 |

**Lo más importante:** dos fallos afectaban a la seguridad del paciente y ya están corregidos: el enlace de «Ayuda urgente» y el salto de la pregunta de riesgo del PHQ-9.

---

## Hay que arreglar

### 1. «Ayuda urgente» llevaba a la sección equivocada ✅ arreglado
- **Qué es:** el enlace «Ayuda urgente» aparece en el menú del móvil, el pie de página, el aviso de urgencias y la sección «Cuándo no es lo indicado».
- **Problema:** dos secciones tenían el mismo nombre interno (`id="ayuda"`): «¿En qué puedo ayudarte?» y «¿Necesitas ayuda urgente?». El navegador siempre iba a la primera. Una persona en crisis que pulsaba «Ayuda urgente» llegaba a la lista de motivos de consulta, no a los teléfonos de emergencia. Lo comprobé en el navegador.
- **Arreglo:** la sección de crisis se llama ahora `#urgencias` y los 4 enlaces apuntan ahí. Comprobado: el enlace lleva a «¿Necesitas ayuda urgente?».

### 2. Un doble toque en un test se saltaba una pregunta, también la de riesgo ✅ arreglado
- **Qué es:** al tocar una respuesta, el test pasa solo a la siguiente pregunta a los 0,2 s.
- **Problema:** si el paciente cambiaba de idea y tocaba dos opciones seguidas, el test avanzaba dos preguntas. La pregunta saltada contaba como 0. En el PHQ-9, un doble toque en la pregunta 8 llevaba directo al resultado: **la pregunta 9 (pensamientos de hacerse daño) no se mostraba y la alerta con las líneas de crisis no aparecía nunca**. Lo reproduje en el móvil.
- **Arreglo:** cada respuesta solo puede avanzar desde su propia pregunta (`src/tests/TestPagina.tsx`, 2 líneas). Comprobado: tras el doble toque se queda en la pregunta 9 de 9.

### 3. El código público contiene datos personales y de pago del psicólogo ⚠️ necesita decisión
- **Qué es:** el repositorio de GitHub es público, por decisión tomada para usar GitHub Pages gratis.
- **Problema:** `src/data/mockData.ts`, del prototipo de AI Studio, incluye la cédula, el número de Pago Móvil y el ID de Binance. Cualquiera puede verlos en GitHub.
- **Arreglo en la propuesta:** el archivo ya no está en la rama `auditoria` (ver punto 5). Pero **sigue en `main` y en el historial**.
- **Para cerrarlo del todo:** hacer el repositorio privado (en GitHub Pages hace falta GitHub Pro; Netlify y Cloudflare Pages son gratis), o, cuando el cliente apruebe la propuesta, borrar el historial y volver a subir.

## Conviene arreglar

### 4. La ventana de contacto perdía el foco del teclado ✅ arreglado
- **Problema:** al elegir horario o modalidad con el teclado, el foco saltaba al principio de la página. Además, al abrirse, la ventana no recibía el foco: quien usa teclado o lector de pantalla seguía detrás de ella.
- **Arreglo:** el foco entra en la ventana al abrirla, se queda en la opción elegida y vuelve al botón de origen al cerrar (`src/ui.tsx`). Comprobado en el navegador.

### 5. 19.300 líneas de código que la web no usa ✅ arreglado
- **Problema:** 31 archivos del prototipo de AI Studio (panel de administración, comunidad, vlog, reservas, datos de ejemplo…) que nunca se cargan, y 8 dependencias sin uso (`@google/genai`, `express`, `dotenv`, `motion`, `autoprefixer`, `esbuild`, `tsx`, `@types/express`). Además, Tailwind generaba estilos para esos archivos.
- **Arreglo:** borrados. **El CSS publicado baja de 95 KB a 57 KB** (comprimido, de 15 KB a 10 KB). Comprobé que la página se ve idéntica píxel a píxel y con la misma altura en móvil y en escritorio.

### 6. La comprobación de tipos fallaba ✅ arreglado
- **Problema:** `npm run lint` daba 5 errores en `pruebas/calculo.test.ts`.
- **Arreglo:** un ajuste de tipos en la prueba. Ahora: 0 errores y 9 de 9 pruebas pasan.

### 7. La app instalada podía mostrar una foto vieja para siempre ✅ arreglado
- **Problema:** el service worker (lo que hace que la web funcione como app y sin conexión) servía la foto, los iconos y la imagen del enlace desde su copia guardada, sin volver a pedirlos. Si se cambiaba la foto con el mismo nombre, quien ya había visitado la web seguía viendo la antigua.
- **Arreglo:** esos archivos se piden primero a la red y la copia solo se usa sin conexión. Los archivos de `/assets/` llevan una huella en el nombre y siguen saliendo de la copia.

### 8. Un texto sobre fondo azul no se leía bien ✅ arreglado
- «Respondo de lunes a viernes…», en la llamada final: contraste 3,8:1, por debajo del mínimo AA de 4,5:1. Ahora es blanco puro, con 4,6:1. Tras el cambio no queda ningún texto por debajo del mínimo.

### 9. GitHub Pages no aplica las cabeceras de seguridad ⚠️ necesita decisión
- `dist/_headers` (CSP, HSTS, X-Frame-Options…) solo lo aplican Netlify o Cloudflare Pages. GitHub Pages sirve para la vista previa; **la web final debería publicarse en Netlify o Cloudflare Pages** para mantener esa protección.

### 10. Los dos fallos graves no tenían prueba automática ⚠️ propuesta
- Las pruebas actuales solo cubren el cálculo de los tests. Los fallos 1 y 2 están en la pantalla. Los verifiqué con un script de navegador (Playwright); se puede añadir al repositorio como `npm run pruebas-web` si se quiere vigilarlos en cada cambio.

## Diseño y contenido: preguntas para el cliente

11. **El test TIPI está activo.** La auditoría del 02/12 decidió desactivarlo, porque mide rasgos y no encaja con el enfoque conductual. Hoy aparece en la web. ¿Se deja?
12. **Tarifas:** «Plan de 4 sesiones: 46 USD» cuando una sesión suelta cuesta 25 USD (4 × 25 = 100). ¿Son 46 USD por sesión, 96 USD en total o es un error? Las tarifas siguen marcadas «por confirmar».
13. **Foto de perfil:** mide 320×320 y se muestra a 184 px en pantallas de doble densidad, que necesitan unos 400 px: se ve algo borrosa. Hace falta una foto de 800×800 o más.
14. **Letra pequeña:** 36 textos miden 10–11 px (etiquetas, notas, «min» de los tests). La guía recomienda 12 px como mínimo para leer cómodo en el móvil. Propuesta: subirlos a 12 px (cambia ligeramente el aspecto, por eso pregunto antes).
15. **Página muy larga en el móvil:** unos 13.300 px. Los 8 tests y los 9 motivos van en una sola columna de tarjetas grandes. Propuesta: tests en 2 columnas compactas en el móvil.
16. **Sin correo de contacto:** el campo está vacío, así que WhatsApp es la única vía. Para quien no quiere dar su número, conviene un correo.
17. ✅ *(menor, arreglado)* Los puntos que parpadean ahora se detienen si el sistema pide «reducir movimiento».

**Revisado y correcto:** puntos de corte de PHQ-9, DASS-21 (ansiedad y estrés), AAQ-II y PCL-5; ASRS con corte 12, según su fuente (Ramos-Quiroga 2009); VLQ (Wilson 2010); alertas en el ítem 9 del PHQ-9 y el 16 del PCL-5; la validación del panel; sin errores en la consola; sin desplazamiento lateral en el móvil; todas las imágenes con texto alternativo; un solo H1.

**Veredicto:** después de esta rama, la web está sana. Lo siguiente es decidir el punto 3 (datos públicos) y el 9 (dónde se publica la versión final), y responder las preguntas 11–16.

**Limpieza:** −23.458 líneas y −8 dependencias.

**Dependencias:** `npm audit` → 0 vulnerabilidades conocidas.

**No revisado:** el panel de edición (`src/panel/`, solo funciona en el Mac del dueño; ya lo revisó la auditoría anterior); Safari en iPhone (solo Chromium).
