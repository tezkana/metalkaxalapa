import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Ruler, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#111315] text-white bg-arch-grid-dark">
      {/* Iluminación técnica sutil en esquina superior */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#D97706]/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna de texto e impacto comercial */}
          <div className="lg:col-span-7">
            {/* Etiqueta superior de ubicación */}
            <div className="mb-6 inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
              <span className="h-2 w-2 bg-[#D97706]" aria-hidden="true" />
              <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">
                {siteConfig.regionBadge}
              </span>
            </div>

            {/* H1 directo y potente */}
            <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Precisión arquitectónica en{' '}
              <span className="text-[#D97706]">aluminio, cristal</span> y herrería moderna.
            </h1>

            {/* Subtítulo claro */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Fabricamos e instalamos <strong className="font-medium text-white">canceles de baño en cristal templado</strong>,{' '}
              <strong className="font-medium text-white">ventanería de aluminio arquitectónico</strong> y{' '}
              <strong className="font-medium text-white">herrería residencial a medida</strong> con acabados limpios, sellado hermético y entrega puntual para hogares, arquitectos y constructoras.
            </p>

            {/* Botones de acción (CTAs) */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2.5 bg-[#D97706] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#B45309] active:scale-[0.99]"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/[0.03] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-white/50 hover:bg-white/[0.08]"
              >
                <span>Ver proyectos</span>
              </a>
            </div>

            {/* Indicadores rápidos de confianza */}
            <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300 sm:text-sm">
                <Ruler className="h-4 w-4 shrink-0 text-[#D97706]" />
                <span>Levantamiento en sitio</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300 sm:text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#D97706]" />
                <span>Cristal y herraje certificado</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D97706]" />
                <span>Trato directo de taller</span>
              </div>
            </div>
          </div>

          {/* Composición visual arquitectónica de alto contraste */}
          <div className="relative lg:col-span-5">
            <div className="relative border border-white/15 bg-[#1A1D21] p-2 sm:p-3">
              {/* Esquinas técnicas decorativas */}
              <span
                className="absolute -top-1 -left-1 h-4 w-4 border-t-2 border-l-2 border-[#D97706]"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#D97706]"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900 sm:aspect-[4/4.3]">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
                  alt="Cancelería moderna en aluminio negro y cristal arquitectónico instalada en residencia"
                  className="h-full w-full object-cover object-center brightness-95 contrast-105"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/20 to-transparent" />

                {/* Tarjeta superpuesta de especificación técnica */}
                <div className="absolute right-4 bottom-4 left-4 border border-white/15 bg-[#111315]/90 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-widest text-[#D97706]">
                    <span>Especificación Estándar</span>
                    <span>Coatepec / Xalapa</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
                    Perfilería Serie Española, Cristal Templado &amp; Acero Estructural
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>Atención a proyectos residenciales, comerciales y obra nueva</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

