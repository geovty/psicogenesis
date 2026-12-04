import React, { useEffect, useState } from 'react';
import {
  AlertTriangle, PhoneCall, X, CheckCircle2, Calendar, ArrowRight, MessageCircle, Menu, Shield, Scale, HeartHandshake,
  MapPin, Phone, LifeBuoy, Mail, Star, Download, ChevronDown, Clock, ClipboardList, Cloud, Wind, Zap, Feather, Compass, User,
  Quote, Target, Instagram, Youtube, Facebook, Globe, Video, Sparkles,
} from 'lucide-react';
import { BrandLogo } from './components/BrandLogo';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { SiteBrandConfig } from './types';
import { enlaceWhatsApp, useContenido } from './contenido';
import { Revelar, useContacto, btnAmarillo, btnBlanco, btnAzul, pildora } from './ui';

// Solo lo que usa el logo (antes venía de los datos de ejemplo de la V4, que no deben publicarse).
/** Icono según el enlace de la red (TikTok no está en lucide: se dibuja aquí). */
function IconoRed({ url, className }: { url: string; className?: string }) {
  const u = url.toLowerCase();
  if (u.includes('instagram.')) return <Instagram className={className} />;
  if (u.includes('youtube.') || u.includes('youtu.be')) return <Youtube className={className} />;
  if (u.includes('facebook.') || u.includes('fb.com')) return <Facebook className={className} />;
  if (u.includes('tiktok.'))
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z" />
      </svg>
    );
  return <Globe className={className} />;
}


/*
 * V7 · FASE 1. Estética V4 (mismas clases) + contenido 100 % editable desde el panel.
 */

const ICONOS: Record<string, React.ElementType> = { cloud: Cloud, wind: Wind, zap: Zap, feather: Feather, compass: Compass, shield: Shield, user: User, target: Target };
const TONOS = ['bg-[#4D76B4]/10 text-[#3D629A]', 'bg-[#6BD4FF]/20 text-[#007da8]', 'bg-[#FFE571]/40 text-[#7a6400]'];

function useInstalar() {
  const [evento, setEvento] = useState<any>(null);
  useEffect(() => {
    const guardar = (e: Event) => { e.preventDefault(); setEvento(e); };
    window.addEventListener('beforeinstallprompt', guardar);
    return () => window.removeEventListener('beforeinstallprompt', guardar);
  }, []);
  return evento ? () => { evento.prompt(); setEvento(null); } : null;
}

/** Título de sección con píldora (patrón de la V4). */
function Encabezado({ pild, icono: Icono, titulo, texto, grande = false }: { pild: string; icono?: React.ElementType; titulo: string; texto?: string; grande?: boolean }) {
  return (
    <Revelar className="text-center max-w-3xl mx-auto space-y-3 mb-12">
      <div className={pildora}>{Icono && <Icono className="w-3.5 h-3.5" />}{pild}</div>
      <h2 className={`${grande ? 'text-3xl sm:text-4xl lg:text-5xl font-black' : 'text-3xl sm:text-4xl font-bold'} text-[#2A2A2A]`}>{titulo}</h2>
      {texto && <p className="text-sm sm:text-base text-[#2A2A2A]/75">{texto}</p>}
    </Revelar>
  );
}

export default function Pagina() {
  const { c, t } = useContenido();
  const abrirContacto = useContacto();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [activa, setActiva] = useState('inicio');
  const instalar = useInstalar();
  const pro = c.profesional;
  const marca = { siteTitle: c.marca.titulo, headerSubtitle: c.marca.subtitulo, logoType: 'official_svg' } as SiteBrandConfig;
  const redes = c.redes.lista.filter((r) => r.activo && /^https?:\/\//.test(r.url) && r.nombre.trim());
  const [principal, ...resto] = c.tarifas.lista;
  const NAV = c.navegacion;
  const testsActivos = t.lista.filter((x) => x.activo);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [NAV]);

  // Al volver desde un test (#tests), desplazarse a la sección.
  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (h && !h.startsWith('/')) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 50);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-3 focus:rounded-xl">Saltar al contenido</a>

      {/* ───────── BARRA DE NAVEGACIÓN (Navbar V4) ───────── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#91A7BB]/20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#inicio" className="text-left rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#4D76B4] focus-visible:ring-offset-2" aria-label={`Ir al inicio - ${pro.nombre}`}>
              <BrandLogo variant="horizontal" size="md" brandConfig={marca} showSubtitle={true} />
            </a>
            <nav className="hidden lg:flex items-center space-x-1 whitespace-nowrap" aria-label="Navegación principal">
              {NAV.map((n) => {
                const on = activa === n.id;
                return (
                  <a key={n.id} href={`#${n.id}`} className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all relative flex items-center gap-1 ${on ? 'text-[#3D629A] bg-[#4D76B4]/10 font-bold' : 'text-[#2A2A2A] hover:text-[#4D76B4] hover:bg-[#91A7BB]/10'}`}>
                    <span>{n.texto}</span>
                    {on && <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#4D76B4] rounded-full" />}
                  </a>
                );
              })}
            </nav>
            <div className="hidden lg:flex items-center gap-2">
              <button onClick={() => abrirContacto()} className="px-4 py-2.5 rounded-xl bg-[#FFE571] text-[#2A2A2A] font-bold text-sm shadow-xs hover:bg-[#ffe04d] hover:shadow-md transition-all flex items-center gap-2">
                <Calendar className="w-4 h-4" /><span>{c.botones.agendar}</span>
              </button>
            </div>
            <div className="flex lg:hidden items-center gap-2">
              <button onClick={() => abrirContacto()} className="hidden sm:flex px-3 py-2 rounded-xl bg-[#FFE571] text-[#2A2A2A] font-bold text-xs shadow-xs items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /><span>{c.botones.agendarCorto}</span>
              </button>
              <button onClick={() => setMenuAbierto(!menuAbierto)} className="p-2 rounded-xl text-[#2A2A2A] hover:bg-gray-100" aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuAbierto}>
                {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {menuAbierto && (
          <div className="lg:hidden border-t border-[#91A7BB]/20 bg-white px-4 pt-3 pb-6 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenuAbierto(false)} className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${activa === n.id ? 'bg-[#4D76B4]/10 text-[#3D629A] font-bold' : 'text-[#2A2A2A] hover:bg-gray-100'}`}>
                {n.texto}
              </a>
            ))}
            <a href="#urgencias" onClick={() => setMenuAbierto(false)} className="block px-4 py-3 text-xs font-semibold text-[#5F7389]">{c.pie.enlaceAyuda}</a>
          </div>
        )}
      </header>

      <main id="contenido" className="flex-1 space-y-24 pb-24">
        {/* ───────── PORTADA (V4) ───────── */}
        <section id="inicio" className="relative overflow-hidden pt-8 lg:pt-16 pb-12 bg-gradient-to-b from-white via-[#4D76B4]/5 to-white">
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#6BD4FF]/10 via-[#FFE571]/15 to-[#4D76B4]/10 rounded-full blur-3xl pointer-events-none -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 inline-flex flex-wrap justify-center items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#4D76B4]/30 shadow-xs">
                  <span className="flex h-2 w-2 rounded-full bg-[#4D76B4] animate-pulse" />
                  <span className="text-xs font-bold text-[#4D76B4] uppercase tracking-wider">{c.portada.pildora}</span>
                  <span className="text-[#5F7389]">•</span>
                  <span className="text-xs font-bold text-[#2A2A2A] bg-[#FFE571] px-2.5 py-0.5 rounded-full">{c.portada.pildoraDestacada}</span>
                </div>
                <h1 className="animate-in fade-in slide-in-from-bottom-4 duration-500 font-black text-[#2A2A2A] tracking-tight leading-[1.15] text-4xl sm:text-5xl lg:text-6xl" style={{ animationDelay: '80ms' }}>
                  {c.portada.titularInicio}{' '}
                  <span className="text-[#4D76B4] relative inline-block">
                    {c.portada.titularDestacado}
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FFE571] subrayado-dibujar" viewBox="0 0 100 20" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
                      <path d="M0,10 Q50,20 100,10 Q50,0 0,10 Z" />
                    </svg>
                  </span>
                </h1>
                <p className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-[#2A2A2A]/80 leading-relaxed font-normal text-base sm:text-lg" style={{ animationDelay: '160ms' }}>{c.portada.texto}</p>
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4" style={{ animationDelay: '240ms' }}>
                  <button onClick={() => abrirContacto()} className={btnAmarillo}>
                    <MessageCircle className="w-4 h-4 text-[#2A2A2A]" /><span>{c.portada.botonPrincipal}</span>
                  </button>
                  <a href="#tests" className={btnBlanco}>
                    <ClipboardList className="w-4 h-4" /><span>{c.tests.titulo}</span>
                  </a>
                </div>
                <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-[#2A2A2A]/85">
                  {c.portada.ventajas.map((v, i) => (
                    <Revelar key={v} retraso={300 + i * 80} className="flex items-center gap-2 justify-center lg:justify-start">
                      <CheckCircle2 className="w-4 h-4 text-[#4D76B4] flex-shrink-0" /><span>{v}</span>
                    </Revelar>
                  ))}
                </div>
              </div>

              {/* Tarjeta con la foto (V4) */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="animate-in fade-in zoom-in-95 duration-500 w-full max-w-md bg-white rounded-3xl border border-[#91A7BB]/30 p-6 sm:p-8 shadow-xl relative overflow-hidden text-center space-y-5 ar-flotar" style={{ animationDelay: '200ms' }}>
                  <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full border-8 border-[#6BD4FF]/15 pointer-events-none ar-girar-lento" />
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-4 border-[#FFE571]/30 pointer-events-none" />
                  <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white ring-2 ring-[#4D76B4]/20">
                    <img src={pro.foto} alt={pro.fotoAlt} width={192} height={192} className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#FFE571] text-[#2A2A2A] text-[10px] font-black uppercase tracking-wider shadow-xs">{pro.fpv}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#91A7BB]/10 border border-[#91A7BB]/20 text-left space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#4D76B4]">
                      <span>{pro.nombre.toUpperCase()}</span>
                      <span className="text-[11px] font-bold text-[#4D76B4] bg-white px-2 py-0.5 rounded-md border border-[#4D76B4]/20">{pro.titulo}</span>
                    </div>
                    <p className="text-xs text-[#2A2A2A]/85 leading-relaxed font-normal">{pro.modalidad}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#91A7BB]/20 text-center">
                    {c.portada.datos.map((d) => (
                      <div key={d.valor} className="p-2 rounded-xl bg-gray-50">
                        <span className="block text-lg font-black text-[#4D76B4]">{d.valor}</span>
                        <span className="text-[10px] text-[#5F7389] font-semibold">{d.texto}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── MOTIVOS (ar-card V4) ───────── */}
        <section id="ayuda" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Encabezado pild={c.motivos.pildora} icono={HeartHandshake} titulo={c.motivos.titulo} texto={c.motivos.nota} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.motivos.lista.map((m, i) => (
              <Revelar key={m} retraso={(i % 3) * 90} as="button" onClick={() => abrirContacto({ motivo: m })} className="ar-card p-6 flex items-start gap-4 group text-left hover:-translate-y-1">
                <span className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${TONOS[i % 3]}`}><CheckCircle2 className="w-5 h-5" /></span>
                <span className="space-y-1">
                  <span className="block text-base font-bold text-[#2A2A2A] leading-snug">{m}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5F7389] group-hover:text-[#4D76B4] transition-colors">{c.motivos.enlace} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></span>
                </span>
              </Revelar>
            ))}
          </div>
        </section>

        {/* ───────── TESTS ───────── */}
        {testsActivos.length > 0 && (
          <section id="tests" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Encabezado pild={c.tests.pildora} icono={ClipboardList} titulo={c.tests.titulo} texto={c.tests.subtitulo} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {testsActivos.map((x, i) => {
                const Icono = ICONOS[x.icono] ?? ClipboardList;
                return (
                  <Revelar key={x.id} retraso={(i % 4) * 80} as="a" href={`#/test/${x.id}`} className="ar-card p-5 flex flex-col gap-3 group hover:-translate-y-1">
                    <div className="flex items-center justify-between">
                      <span className={`w-11 h-11 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform ${TONOS[i % 3]}`}><Icono className="w-5 h-5" /></span>
                      <span className="px-2 py-0.5 rounded-full bg-[#FFE571] text-[#2A2A2A] text-[10px] font-black">{x.minutos} min</span>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#5F7389]">{x.area}</p>
                      <h3 className="text-base font-bold text-[#2A2A2A] leading-snug">{x.siglas}</h3>
                    </div>
                    <p className="text-xs text-[#2A2A2A]/75 leading-relaxed flex-1">{x.descripcion}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#4D76B4]">{c.tests.boton} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></span>
                  </Revelar>
                );
              })}
            </div>
            {c.registro.activo && (
              <Revelar as="a" href="#/registro" className="mt-6 ar-card p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-5 group hover:-translate-y-1 relative overflow-hidden">
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full border-8 border-[#FFE571]/30 pointer-events-none" />
                <span className="w-14 h-14 rounded-2xl bg-[#4D76B4] text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-md group-hover:rotate-3 transition-transform">ABC</span>
                <div className="flex-1 text-center sm:text-left space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5F7389]">{c.registro.pildora}</p>
                  <h3 className="text-lg font-black text-[#2A2A2A]">{c.registro.titulo}</h3>
                  <p className="text-sm text-[#2A2A2A]/75">{c.registro.subtitulo}</p>
                </div>
                <span className="px-4 py-2.5 rounded-xl bg-[#FFE571] text-[#2A2A2A] font-black text-sm inline-flex items-center gap-2 flex-shrink-0">{c.registro.boton} <ArrowRight className="w-4 h-4" /></span>
              </Revelar>
            )}
            <Revelar className="mt-6 text-center text-xs text-[#5F7389] max-w-2xl mx-auto space-y-1">
              <p>{t.avisoGeneral}</p>
              <p className="font-semibold text-[#2A2A2A]/75">{c.tests.notaAnalisisFuncional}</p>
            </Revelar>
          </section>
        )}

        {/* ───────── MÉTODO (V4) ───────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Revelar className="bg-[#4D76B4]/5 rounded-3xl p-8 lg:p-12 border border-[#4D76B4]/20 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3D629A]">{c.metodo.pildora}</span>
              <h2 className="text-3xl font-bold text-[#2A2A2A]">{c.metodo.titulo}</h2>
              <p className="text-sm text-[#2A2A2A]/75">{c.metodo.subtitulo}</p>
            </div>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {c.metodo.pasos.map((p, i) => (
                <Revelar as="li" key={p.titulo} retraso={i * 120} className="bg-white p-6 rounded-2xl border border-[#91A7BB]/30 space-y-3">
                  <span className="w-8 h-8 rounded-full bg-[#4D76B4] text-white flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <h3 className="font-bold text-[#2A2A2A]">{p.titulo}</h3>
                  <p className="text-xs text-[#2A2A2A]/75 leading-relaxed">{p.texto}</p>
                </Revelar>
              ))}
            </ol>
            <div className="text-center pt-2">
              <button onClick={() => abrirContacto({ extra: ' Quisiera agendar una primera consulta.' })} className={btnAzul}>
                <Calendar className="w-4 h-4 text-[#FFE571]" /><span>{c.metodo.boton}</span>
              </button>
            </div>
          </Revelar>
        </section>

        {/* ───────── PRIMERA CONSULTA ───────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Encabezado pild={c.primeraConsulta.pildora} icono={Video} titulo={c.primeraConsulta.titulo} />
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="hidden md:block absolute top-9 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#4D76B4]/20 via-[#6BD4FF]/50 to-[#FFE571]" aria-hidden="true" />
            {c.primeraConsulta.pasos.map((p, i) => (
              <Revelar key={p.titulo} retraso={i * 140} className="ar-card p-6 space-y-3 relative text-center">
                <span className={`mx-auto w-12 h-12 rounded-2xl flex items-center justify-center font-black ${TONOS[i % 3]}`}>{React.createElement([Calendar, Video, CheckCircle2][i % 3], { className: 'w-5 h-5' })}</span>
                <h3 className="text-lg font-bold text-[#2A2A2A]">{p.titulo}</h3>
                <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">{p.texto}</p>
              </Revelar>
            ))}
          </div>
          <Revelar className="mt-6 p-4 rounded-2xl bg-[#FFE571]/20 border border-[#FFE571] text-sm text-[#2A2A2A] flex items-start gap-2 max-w-3xl mx-auto">
            <Sparkles className="w-4 h-4 text-[#7a6400] flex-shrink-0 mt-0.5" /> {c.primeraConsulta.nota}
          </Revelar>
        </section>

        {/* ───────── TARIFAS (V4) ───────── */}
        <section id="tarifas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Encabezado pild={c.tarifas.pildora} icono={Scale} titulo={c.tarifas.titulo} grande />
          <Revelar className="bg-gradient-to-br from-[#4D76B4]/5 via-white to-[#6BD4FF]/10 rounded-3xl border-2 border-[#4D76B4]/30 p-6 sm:p-10 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#91A7BB]/20">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4D76B4] bg-[#4D76B4]/10 px-2.5 py-1 rounded-md">{c.tarifas.etiquetaBloque}</span>
                <h3 className="text-2xl font-black text-[#2A2A2A] mt-1.5">{c.tarifas.tituloBloque}</h3>
              </div>
              {c.tarifas.porConfirmar && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#91A7BB]/30 text-xs text-[#2A2A2A] font-semibold">
                  <Clock className="w-4 h-4 text-[#4D76B4]" /><span>{c.tarifas.avisoPorConfirmar}</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              {principal && (
                <div className="sm:col-span-2 bg-white rounded-2xl p-6 border-2 border-[#4D76B4] shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
                    <span>{principal.nombre}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FFE571] text-[#2A2A2A] text-[10px] font-black">{c.tarifas.etiquetaPrincipal}</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2 flex-wrap">
                    <span className="text-5xl font-black text-[#4D76B4] tabular-nums">${principal.precio}</span>
                    <span className="text-sm font-bold text-[#5F7389]">{c.tarifas.moneda} · {principal.detalle}</span>
                  </div>
                  <p className="text-xs text-[#2A2A2A]/80 mt-2 leading-relaxed">{c.tarifas.textoPrincipal}</p>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#4D76B4]">
                    {c.tarifas.ventajasPrincipal.map((v) => <span key={v} className="inline-flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" />{v}</span>)}
                  </div>
                </div>
              )}
              {resto.map((x, i) => {
                const ultima = i === resto.length - 1;
                return (
                  <div key={x.nombre} className={ultima ? 'bg-[#FFE571]/20 rounded-2xl p-6 border-2 border-[#FFE571] shadow-xs hover:-translate-y-1 transition-transform' : 'bg-white rounded-2xl p-6 border border-[#91A7BB]/30 shadow-xs hover:border-[#4D76B4]/50 hover:-translate-y-1 transition-all'}>
                    <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider ${ultima ? 'text-[#2A2A2A]' : 'text-[#5F7389]'}`}>
                      <span>{x.nombre}</span><Shield className="w-4 h-4 text-[#4D76B4]" />
                    </div>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="text-4xl font-black text-[#2A2A2A] tabular-nums">${x.precio}</span>
                      <span className="text-xs font-semibold text-[#5F7389]">{c.tarifas.moneda}</span>
                    </div>
                    <p className="text-[11px] text-[#2A2A2A]/70 mt-2 leading-relaxed">{x.detalle}</p>
                  </div>
                );
              })}
            </div>
            <div className="pt-8 flex justify-center">
              <button onClick={() => abrirContacto({ extra: ' Quisiera saber disponibilidad y tarifas.' })} className={btnAmarillo}>
                <MessageCircle className="w-4 h-4 text-[#2A2A2A]" /><span>{c.tarifas.boton}</span>
              </button>
            </div>
          </Revelar>
          <Revelar className="bg-[#4D76B4]/5 border border-[#4D76B4]/20 rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...c.tarifas.avisos, c.tarifas.cancelacion].map((a, i) => {
                const Icono = [MessageCircle, Shield, CheckCircle2, Calendar][i % 4];
                return (
                  <div key={a.titulo} className="space-y-1.5">
                    <h4 className="font-bold text-[#3D629A] text-xs flex items-center gap-1.5 uppercase tracking-wider"><Icono className="w-4 h-4 text-[#4D76B4]" />{a.titulo}</h4>
                    <p className="text-xs text-[#2A2A2A]/80 leading-relaxed">{a.texto}</p>
                  </div>
                );
              })}
            </div>
          </Revelar>
        </section>

        {/* ───────── SOBRE MÍ (V4) ───────── */}
        <section id="sobre-mi" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Revelar className="ar-card p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full border-8 border-[#6BD4FF]/15 pointer-events-none" />
            <div className="md:col-span-4 flex justify-center">
              <div className="w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-lg border-4 border-white ring-2 ring-[#4D76B4]/20">
                <img src={pro.foto} alt={pro.fotoAlt} width={224} height={224} loading="lazy" className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
            <div className="md:col-span-8 space-y-4">
              <div className={pildora}><Shield className="w-3.5 h-3.5" />{pro.fpv}</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2A2A2A]">{c.sobreMi.titulo}</h2>
              {c.sobreMi.parrafos.map((p) => <p key={p} className="text-sm sm:text-base text-[#2A2A2A]/80 leading-relaxed">{p}</p>)}
              <div className="flex flex-wrap gap-2 pt-1">
                {c.sobreMi.etiquetas.map((x) => <span key={x} className="px-2.5 py-0.5 rounded-full bg-[#4D76B4]/10 text-[#3D629A] text-[11px] font-bold">{x}</span>)}
              </div>
            </div>
          </Revelar>
        </section>

        {/* ───────── TESTIMONIOS (solo si hay reales) ───────── */}
        {c.testimonios.activo && (c.testimonios.lista.filter((x: any) => x.texto?.trim()).length > 0 || /^https:\/\//.test(c.testimonios.enlaceResenas)) && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Encabezado pild={c.testimonios.pildora} icono={Quote} titulo={c.testimonios.titulo} texto={c.testimonios.aviso} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(c.testimonios.lista as any[]).filter((x) => x.texto?.trim()).map((x, i) => (
                <Revelar key={i} retraso={(i % 3) * 100} as="figure" className="ar-card p-6 space-y-4 relative">
                  <Quote className="w-8 h-8 text-[#FFE571]" />
                  <blockquote className="text-sm text-[#2A2A2A]/85 leading-relaxed">«{x.texto}»</blockquote>
                  <figcaption className="text-xs font-bold text-[#4D76B4]">{x.autor}{x.motivo && <span className="text-[#5F7389] font-semibold"> · {x.motivo}</span>}</figcaption>
                </Revelar>
              ))}
            </div>
            {/^https:\/\//.test(c.testimonios.enlaceResenas) && (
              <div className="mt-6 flex justify-center">
                <a href={c.testimonios.enlaceResenas} target="_blank" rel="noopener noreferrer" className={btnBlanco}><Star className="w-4 h-4 text-[#F59E0B]" />{c.testimonios.textoResenas}</a>
              </div>
            )}
          </section>
        )}

        {/* ───────── PREGUNTAS (ar-card V4) ───────── */}
        <section id="preguntas" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Encabezado pild={c.preguntasTitulo.pildora} titulo={c.preguntasTitulo.titulo} />
          <div className="space-y-3">
            {c.preguntas.map((q, i) => (
              <Revelar key={q.p} retraso={i * 60} as="details" className="ar-card group">
                <summary className="flex items-center justify-between gap-4 p-5 font-bold text-[#2A2A2A] text-sm sm:text-base">
                  {q.p}<ChevronDown className="w-5 h-5 text-[#4D76B4] flex-shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 -mt-1 text-sm text-[#2A2A2A]/80 leading-relaxed">{q.r}</p>
              </Revelar>
            ))}
          </div>
        </section>

        {/* ───────── CUÁNDO NO ES LO INDICADO ───────── */}
        {c.limites.activo && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Revelar className="ar-card p-6 sm:p-8 space-y-4">
              <div className={pildora}><Shield className="w-3.5 h-3.5" />{c.limites.pildora}</div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2A2A2A]">{c.limites.titulo}</h2>
              <p className="text-sm sm:text-base text-[#2A2A2A]/80 leading-relaxed">{c.limites.texto}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {c.limites.lista.map((x) => (
                  <li key={x} className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#91A7BB]/10 text-sm text-[#2A2A2A]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#4D76B4] flex-shrink-0 mt-0.5" />{x}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-[#2A2A2A]/80">{c.limites.cierre} <a href="#urgencias" className="font-bold text-[#4D76B4] underline">{c.pie.enlaceAyuda}</a>.</p>
            </Revelar>
          </section>
        )}

        {/* ───────── REDES SOCIALES ───────── */}
        {c.redes.activo && redes.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Revelar className="ar-card p-6 sm:p-8 flex flex-col lg:flex-row items-center gap-6">
              <span className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-[#FFE571] via-[#6BD4FF] to-[#4D76B4] text-white flex items-center justify-center shadow-md flex-shrink-0"><Instagram className="w-8 h-8" /></span>
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-xl font-black text-[#2A2A2A]">{c.redes.titulo}</h2>
                <p className="text-sm text-[#2A2A2A]/75">{c.redes.texto}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {redes.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="group px-4 py-2.5 rounded-xl bg-[#4D76B4] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#3d629a] hover:-translate-y-0.5 transition-all">
                    <IconoRed url={r.url} className="w-4 h-4" />{r.nombre}<ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </Revelar>
          </section>
        )}

        {/* ───────── LLAMADA FINAL (V4) ───────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Revelar className="relative overflow-hidden rounded-3xl bg-[#4D76B4] text-white p-8 sm:p-12 text-center space-y-5 shadow-xl">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full border-[10px] border-[#6BD4FF]/25 pointer-events-none ar-girar-lento" />
            <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full border-8 border-[#FFE571]/30 pointer-events-none" />
            <h2 className="relative text-3xl sm:text-4xl font-black">{c.cierre.titulo}</h2>
            <p className="relative max-w-xl mx-auto text-sm sm:text-base text-white">{c.contacto.horario} {c.contacto.tiempoRespuesta}</p>
            <div className="relative flex justify-center">
              <button onClick={() => abrirContacto()} className={btnAmarillo}><MessageCircle className="w-4 h-4 text-[#2A2A2A]" /><span>{c.botones.whatsapp}</span></button>
            </div>
            {/@/.test(c.contacto.correo) && (
              <p className="relative text-sm text-white/85">¿Prefieres correo? <a href={`mailto:${c.contacto.correo}`} className="font-bold text-[#FFE571] underline">{c.contacto.correo}</a></p>
            )}
          </Revelar>
        </section>

        {/* ───────── AYUDA URGENTE (discreta, al final) ───────── */}
        <section id="urgencias" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Revelar className="rounded-3xl border border-[#91A7BB]/30 bg-[#91A7BB]/5 p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-2xl bg-white border border-[#91A7BB]/30 text-[#4D76B4] flex items-center justify-center flex-shrink-0"><LifeBuoy className="w-5 h-5" /></span>
              <div className="space-y-1">
                <h2 className="text-lg sm:text-xl font-black text-[#2A2A2A]">{c.crisis.titulo}</h2>
                <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">{c.crisis.texto}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {c.crisis.lineas.map((l) => (
                <a key={l.telefono} href={`tel:${l.telefono.replace(/[^0-9+]/g, '')}`} className="p-4 rounded-2xl bg-white border border-[#91A7BB]/30 hover:border-[#4D76B4] transition-colors space-y-0.5 block">
                  <span className="flex items-center gap-1.5 font-black text-[#2A2A2A] tabular-nums"><Phone className="w-4 h-4 text-[#4D76B4]" />{l.telefono}</span>
                  <span className="block text-xs text-[#2A2A2A]/80">{l.nombre}</span>
                  <span className="block text-[11px] text-[#5F7389]">{l.horario}</span>
                </a>
              ))}
            </div>
            <p className="text-xs text-[#5F7389]">
              <a href={c.crisis.otrosPaises} target="_blank" rel="noopener noreferrer" className="font-bold text-[#3D629A] underline">{c.crisis.otrosPaisesTexto}</a> · {c.crisis.verificado}
            </p>
          </Revelar>
        </section>
      </main>

      {/* ───────── PIE (Footer V4) ───────── */}
      <footer className="bg-white border-t border-[#91A7BB]/30 pt-16 pb-28 lg:pb-12 overflow-hidden relative">
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#91A7BB]/10 blur-3xl pointer-events-none -ml-28 -mb-28" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#6BD4FF]/10 blur-3xl pointer-events-none -mr-32 -mt-32" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#91A7BB]/20">
            <div className="lg:col-span-2 space-y-4">
              <BrandLogo variant="horizontal" size="md" brandConfig={marca} showSubtitle={false} />
              <div className="p-4 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3D629A] uppercase tracking-wider"><Shield className="w-4 h-4 text-[#4D76B4]" />{c.pie.privacidadTitulo}</div>
                <p className="text-xs text-[#2A2A2A]/75 leading-relaxed">{c.pie.privacidad}</p>
                <a href="#/privacidad" className="inline-flex items-center gap-1 py-1 text-xs font-bold text-[#3D629A] hover:underline">{c.pie.enlacePrivacidad} <ArrowRight className="w-3.5 h-3.5" /></a>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4D76B4]">{c.pie.seccionesTitulo}</h4>
              <ul className="space-y-2 text-sm">
                {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="inline-block py-1 text-[#2A2A2A]/80 hover:text-[#4D76B4] transition-colors">{n.texto}</a></li>)}
                <li><a href="#/privacidad" className="inline-block py-1 text-[#2A2A2A]/80 hover:text-[#4D76B4] transition-colors">{c.pie.enlacePrivacidad}</a></li>
                <li><a href="#urgencias" className="inline-block py-1 text-[#2A2A2A]/80 hover:text-[#4D76B4] transition-colors">{c.pie.enlaceAyuda}</a></li>
              </ul>
            </div>
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4D76B4]">{c.pie.contactoTitulo}</h4>
              <div className="space-y-2.5 text-xs text-[#2A2A2A]/80">
                <a href={enlaceWhatsApp(c)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-1 hover:text-[#4D76B4]"><Phone className="w-4 h-4 text-[#5F7389] flex-shrink-0" /><span>{c.contacto.whatsappVisible} (WhatsApp)</span></a>
                {redes.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {redes.map((r) => (
                      <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nombre} title={r.nombre} className="w-9 h-9 rounded-xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 text-[#4D76B4] flex items-center justify-center hover:bg-[#4D76B4] hover:text-white transition-all">
                        <IconoRed url={r.url} className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#5F7389] flex-shrink-0" /><span>{c.pie.ubicacion}</span></div>
                {/@/.test(c.contacto.correo) && (
                  <a href={`mailto:${c.contacto.correo}`} className="flex items-center gap-2 py-1 hover:text-[#4D76B4]"><Mail className="w-4 h-4 text-[#5F7389] flex-shrink-0" /><span>{c.contacto.correo}</span></a>
                )}
                <a href="#urgencias" className="p-2.5 rounded-xl bg-[#91A7BB]/10 border border-[#91A7BB]/25 text-[11px] text-[#2A2A2A]/80 leading-snug flex items-start gap-1.5 mt-2 hover:border-[#4D76B4]">
                  <LifeBuoy className="w-3.5 h-3.5 text-[#4D76B4] flex-shrink-0 mt-0.5" /><span><strong>{c.pie.avisoTitulo}:</strong> {c.pie.aviso}</span>
                </a>
                {instalar && (
                  <button onClick={instalar} className="mt-2 px-4 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs shadow-xs hover:bg-[#3d629a] transition-all inline-flex items-center gap-2">
                    <Download className="w-4 h-4" />{c.botones.instalar}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5F7389]">
            <span>© {new Date().getFullYear()} {pro.nombre} · {pro.titulo}, {pro.fpv}.</span>
            <span className="inline-flex items-center gap-1 text-[#2A2A2A]/70">
              {c.pie.valores.map((v, i) => (
                <React.Fragment key={v}><span className={`w-2 h-2 rounded-full ${i ? 'ml-1' : ''}`} style={{ background: ['#FFE571', '#6BD4FF', '#4D94FF'][i % 3] }} /> {v}</React.Fragment>
              ))}
            </span>
          </div>
        </div>
      </footer>

      <WhatsAppFloatingButton phoneNumber={c.contacto.whatsappNumero} prefilledText={c.contacto.mensajeInicial} texto={c.flotante.texto} titulo={c.flotante.titulo} mensaje={c.flotante.mensaje} />
    </div>
  );
}
