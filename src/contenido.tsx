import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import consultaInicial from './config/consulta.json';
import testsInicial from './config/tests.json';
import { errores, erroresTests } from './validar';

/*
 * Contenido de la web (fase 1, sin base de datos).
 * - Los textos viven en src/config/consulta.json y src/config/tests.json.
 * - El panel (#/panel, solo en el Mac) edita un BORRADOR que se ve al instante en la página
 *   y, al pulsar «Guardar», lo escribe en esos archivos (ver vite.config.ts).
 */

export type Consulta = typeof consultaInicial;
export type Tests = typeof testsInicial;
export type Test = Tests['lista'][number];

interface Ctx {
  c: Consulta;
  t: Tests;
  setC: (c: Consulta) => void;
  setT: (t: Tests) => void;
  sucio: boolean;
  guardar: () => Promise<string>;
  descartar: () => void;
}

const Contexto = createContext<Ctx | null>(null);

const copia = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export function ContenidoProvider({ children }: { children: React.ReactNode }) {
  const [c, setCState] = useState<Consulta>(() => copia(consultaInicial));
  const [t, setTState] = useState<Tests>(() => copia(testsInicial));
  const [sucio, setSucio] = useState(false);

  // Si el archivo cambia en disco (HMR) y no hay cambios sin guardar, se recarga.
  useEffect(() => {
    if (!sucio) {
      setCState(copia(consultaInicial));
      setTState(copia(testsInicial));
    }
  }, [consultaInicial, testsInicial]); // eslint-disable-line react-hooks/exhaustive-deps

  const setC = useCallback((nuevo: Consulta) => { setCState(nuevo); setSucio(true); }, []);
  const setT = useCallback((nuevo: Tests) => { setTState(nuevo); setSucio(true); }, []);

  const guardar = useCallback(async () => {
    if (!import.meta.env.DEV) return 'El panel solo funciona en el Mac.';
    const fallos = [...errores(consultaInicial, c, 'Mi consulta'), ...erroresTests(testsInicial as any, t)];
    if (fallos.length) throw new Error('No guardé para no romper la web. ' + fallos.join(' '));
    for (const [archivo, datos] of [['consulta', c], ['tests', t]] as const) {
      const r = await fetch('/__panel/guardar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ archivo, datos }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `Error ${r.status}`);
    }
    setSucio(false);
    return 'Guardado en los archivos de la web. Se hizo una copia de seguridad en copias-panel/.';
  }, [c, t]);

  const descartar = useCallback(() => {
    setCState(copia(consultaInicial));
    setTState(copia(testsInicial));
    setSucio(false);
  }, []);

  return <Contexto.Provider value={{ c, t, setC, setT, sucio, guardar, descartar }}>{children}</Contexto.Provider>;
}

export function useContenido() {
  const v = useContext(Contexto);
  if (!v) throw new Error('useContenido fuera de ContenidoProvider');
  return v;
}

/** Enlace de WhatsApp con el mensaje inicial + extra opcional. */
export function enlaceWhatsApp(c: Consulta, extra = '') {
  return `https://wa.me/${c.contacto.whatsappNumero}?text=${encodeURIComponent(c.contacto.mensajeInicial + extra)}`;
}

/** Ruta por almohadilla: #/test/phq9, #/privacidad, #/panel. Las anclas normales (#tarifas) siguen siendo la página. */
export function useRuta() {
  const leer = () => {
    const h = window.location.hash;
    return h.startsWith('#/') ? h.slice(2) : '';
  };
  const [ruta, setRuta] = useState(leer);
  useEffect(() => {
    const cambio = () => setRuta(leer());
    window.addEventListener('hashchange', cambio);
    return () => window.removeEventListener('hashchange', cambio);
  }, []);
  return ruta;
}
