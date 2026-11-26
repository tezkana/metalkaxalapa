import React from 'react';
import {
  Droplets,
  Maximize2,
  Shield,
  Layers,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { servicePillars, ServicePillar } from '../data/projects';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ServicesProps {
  onSelectServiceForQuote: (serviceOption: string) => void;
}

const iconMap: Record<ServicePillar['iconName'], React.ReactNode> = {
  shower: <Droplets className="h-5 w-5 text-[#D97706]" />,
  window: <Maximize2 className="h-5 w-5 text-[#D97706]" />,
  gate: <Shield className="h-5 w-5 text-[#D97706]" />,
  layers: <Layers className="h-5 w-5 text-[#D97706]" />,
};

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForQuote }) => {
  return (
    <section
      id="servicios"
      className="scroll-mt-18 bg-[#F4F5F7] py-16 sm:py-24 bg-arch-grid-light border-b border-zinc-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-300 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              01 // Especialidades de Taller
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Soluciones fabricadas a medida para durar décadas
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
            Ejecutamos desde un cancel de baño individual hasta toda la ventanería y herrería estructural de tu obra nueva.
          </p>
        </div>

        {/* Grid de 4 pilares */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {servicePillars.map((service) => {
            const directWaUrl = buildWhatsAppUrl({
              service: service.title,
              comments: `Me gustaría recibir asesoría y cotización para ${service.title}.`,
            });

            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between border border-zinc-200/90 bg-white p-6 transition-all duration-200 hover:border-[#111315] hover:shadow-xl hover:shadow-zinc-900/5 sm:p-8"
              >
                <div>
                  {/* Barra superior técnica */}
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#111315]">
                        {iconMap[service.iconName]}
                      </div>
                      <span className="font-display text-xs font-semibold uppercase tracking-widest text-zinc-400">
                        {service.code}
                      </span>
                    </div>
                    <span className="bg-[#F4F5F7] px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                      {service.specHighlight}
                    </span>
                  </div>

                  {/* Título y descripción */}
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#111315]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                    {service.shortDesc}
                  </p>

                  {/* Viñetas de aplicaciones */}
                  <ul className="mt-5 space-y-2.5 border-t border-zinc-100 pt-5">
                    {service.applications.map((app, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm text-zinc-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Acciones rápidas de conversión */}
                <div className="mt-7 flex flex-col gap-2.5 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#111315] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#D97706]"
                  >
                    <span>Cotizar {service.title}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <a
                    href="#contacto"
                    onClick={() => onSelectServiceForQuote(service.quoteOption)}
                    className="inline-flex items-center justify-center py-2 text-xs font-semibold text-zinc-600 underline-offset-4 hover:text-[#D97706] hover:underline"
                  >
                    Ingresar medidas aproximadas →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

