import React from 'react';
import { FileSpreadsheet, MessageSquare } from 'lucide-react';
import { workProcess } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const Process: React.FC = () => {
  const architectsWaUrl = buildWhatsAppUrl(
    'Hola metalka, soy arquitecto / constructor y me gustaría cotizar un catálogo o planos de cancelería y herrería.'
  );

  return (
    <section
      id="proceso"
      className="scroll-mt-18 bg-[#F4F5F7] py-16 sm:py-24 border-y border-zinc-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-2xl">
          <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
            03 // Metodología de Ejecución
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
            Un proceso ordenado, sin improvisaciones en tu obra
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Desde la primera medición hasta el sellado final, cuidamos cada etapa para garantizar medidas exactas y limpieza total en casa u obra.
          </p>
        </div>

        {/* 4 Pasos */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {workProcess.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col justify-between border border-zinc-200 bg-white p-6 sm:p-7"
            >
              {/* Barra superior de progreso */}
              <div>
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <span className="font-display text-3xl font-bold text-[#111315]">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D97706]">
                    Paso {idx + 1} de 4
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#111315]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-100 pt-3.5">
                <span className="inline-block bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                  ✓ {item.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Franja especial para Arquitectos y Constructores */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-zinc-300 bg-white p-6 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#111315] text-[#D97706]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#111315] sm:text-lg">
                ¿Eres arquitecto, ingeniero o constructor en Xalapa o Coatepec?
              </h3>
              <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm">
                Envíanos tu cuadro de cancelería, planos en PDF/DWG o generadores de obra para cotización por volumen.
              </p>
            </div>
          </div>

          <a
            href={architectsWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 border border-[#111315] bg-[#111315] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#D97706] hover:bg-[#D97706]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Atención a Arquitectos</span>
          </a>
        </div>
      </div>
    </section>
  );
};

