import React from 'react';
import { Compass, Award, Clock, UserCheck } from 'lucide-react';
import { differentiators } from '../data/projects';

const icons = [
  <Compass className="h-5 w-5 text-[#D97706]" key="0" />,
  <Award className="h-5 w-5 text-[#D97706]" key="1" />,
  <Clock className="h-5 w-5 text-[#D97706]" key="2" />,
  <UserCheck className="h-5 w-5 text-[#D97706]" key="3" />,
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-[#111315] py-16 text-white sm:py-24 bg-arch-grid-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: posicionamiento */}
          <div className="lg:col-span-4">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              04 // Por qué elegir metalka
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Calidad de taller que se nota en cada unión y herraje
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Sabemos que en construcción y remodelación los detalles definen el resultado. Nos enfocamos en fabricar estructuras sólidas, estéticas y durables adaptadas al clima húmedo de Coatepec y Xalapa.
            </p>

            <div className="mt-8 border-l-2 border-[#D97706] bg-white/[0.03] py-3 pl-4 pr-3">
              <p className="font-display text-sm font-semibold text-white">
                Cero subcontratación improvisada
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Supervisamos internamente el corte, soldadura, ensamble e instalación final en tu domicilio u obra.
              </p>
            </div>
          </div>

          {/* Columna derecha: 4 diferenciadores */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {differentiators.map((item, idx) => (
              <div
                key={item.title}
                className="border border-white/10 bg-[#1A1D21]/90 p-6 transition-colors hover:border-[#D97706]/60 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/10 bg-[#111315]">
                    {icons[idx]}
                  </div>
                  <span className="border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-amber-400">
                    {item.metric}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

