import React from 'react';
import { ArrowLeft, Shield, MessageCircle } from 'lucide-react';
import { useContenido } from './contenido';
import { Revelar, useContacto, btnAmarillo, pildora } from './ui';

export default function Privacidad() {
  const { c } = useContenido();
  const abrirContacto = useContacto();
  const p = c.privacidad;
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <a href="#inicio" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4D76B4] hover:underline"><ArrowLeft className="w-4 h-4" /> Volver a la web</a>
      <div className="space-y-3">
        <div className={pildora}><Shield className="w-3.5 h-3.5" />{c.profesional.fpv}</div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#2A2A2A]">{p.titulo}</h1>
        <p className="text-xs text-[#5F7389]">Actualizado: {p.actualizado}</p>
      </div>
      <div className="space-y-4">
        {p.secciones.map((s, i) => (
          <Revelar key={s.titulo} retraso={i * 60} className="ar-card p-6 space-y-2">
            <h2 className="text-lg font-bold text-[#2A2A2A] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#4D76B4] text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>{s.titulo}
            </h2>
            <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">{s.texto}</p>
          </Revelar>
        ))}
      </div>
      <button onClick={() => abrirContacto({ extra: ' Tengo una pregunta sobre privacidad.' })} className={btnAmarillo}><MessageCircle className="w-4 h-4" /> {c.botones.contactame}</button>
    </div>
  );
}
