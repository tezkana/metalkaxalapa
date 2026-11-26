import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Clock,
  MapPin,
  Mail,
  Phone,
  Instagram,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface QuoteSectionProps {
  preselectedService?: string;
}

const quickZones = ['Coatepec', 'Xalapa', 'Bosque Briones', 'Las Ánimas', 'Monte Magno'];

export const QuoteSection: React.FC<QuoteSectionProps> = ({ preselectedService }) => {
  const [name, setName] = useState('');
  const [service, setService] = useState(siteConfig.serviceOptions[0]);
  const [dimensions, setDimensions] = useState('');
  const [location, setLocation] = useState('Coatepec');
  const [comments, setComments] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl({
      name,
      service,
      dimensions,
      location,
      comments,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="scroll-mt-18 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Formulario inteligente hacia WhatsApp */}
          <div className="border border-zinc-200 bg-[#F4F5F7] p-6 sm:p-10 lg:col-span-7">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              05 // Cotizador Directo
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111315] sm:text-3xl">
              Solicita tu cotización por WhatsApp en menos de 1 minuto
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Completa los datos básicos y abriremos WhatsApp con tu solicitud estructurada para atenderte de inmediato.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Nombre */}
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111315]"
                  >
                    Tu nombre *
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Arq. Carlos Méndez / Ana López"
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-3 text-sm text-[#111315] placeholder:text-zinc-400 focus:border-[#111315] focus:outline-none"
                  />
                </div>

                {/* Servicio de interés */}
                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111315]"
                  >
                    Servicio de interés *
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-3 text-sm text-[#111315] focus:border-[#111315] focus:outline-none"
                  >
                    {siteConfig.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Medidas aproximadas */}
                <div>
                  <label
                    htmlFor="quote-dimensions"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111315]"
                  >
                    Medidas aproximadas{' '}
                    <span className="font-normal lowercase text-zinc-500">(opcional)</span>
                  </label>
                  <input
                    id="quote-dimensions"
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Ej. 1.60 m ancho x 1.90 m alto"
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-3 text-sm text-[#111315] placeholder:text-zinc-400 focus:border-[#111315] focus:outline-none"
                  />
                </div>

                {/* Zona / Ciudad */}
                <div>
                  <label
                    htmlFor="quote-location"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111315]"
                  >
                    Zona o Ciudad *
                  </label>
                  <input
                    id="quote-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ej. Coatepec, Las Ánimas, Xalapa..."
                    className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-3 text-sm text-[#111315] placeholder:text-zinc-400 focus:border-[#111315] focus:outline-none"
                  />
                  {/* Selección rápida de zonas frecuentes */}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {quickZones.map((zone) => (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setLocation(zone)}
                        className={`cursor-pointer px-2 py-0.5 text-[11px] font-medium transition-colors ${location === zone
                          ? 'bg-[#111315] text-white'
                          : 'bg-zinc-200/80 text-zinc-700 hover:bg-zinc-300'
                          }`}
                      >
                        {zone}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Comentarios adicionales */}
              <div>
                <label
                  htmlFor="quote-comments"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111315]"
                >
                  Comentarios o detalles del proyecto{' '}
                  <span className="font-normal lowercase text-zinc-500">(opcional)</span>
                </label>
                <textarea
                  id="quote-comments"
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Ej. Busco acabado negro mate, requiero visita para tomar medidas o tengo fotos del espacio..."
                  className="mt-1.5 w-full border border-zinc-300 bg-white px-3.5 py-3 text-sm text-[#111315] placeholder:text-zinc-400 focus:border-[#111315] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer flex w-full items-center justify-center gap-2.5 bg-[#D97706] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#B45309] active:scale-[0.99]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Abrir WhatsApp con mi solicitud</span>
              </button>

              <p className="text-center text-xs text-zinc-500">
                Sin compromiso • Respuesta rápida directamente de nuestro taller en Coatepec.
              </p>
            </form>
          </div>

          {/* Columna de información directa, horarios y cobertura */}
          <div className="flex flex-col justify-between border border-zinc-200 bg-[#111315] p-6 text-white sm:p-10 lg:col-span-5">
            <div className="space-y-8">
              <div>
                <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
                  Contacto Directo
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Atención en Coatepec, Xalapa y alrededores
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  También puedes llamarnos, escribirnos por correo o enviarnos fotos/planos de tu espacio directamente.
                </p>
              </div>

              {/* Datos clave */}
              <div className="space-y-4 border-t border-white/10 pt-6">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/[0.06] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-zinc-400">
                      WhatsApp y Teléfono
                    </span>
                    <span className="font-display text-lg font-bold text-white group-hover:text-[#D97706] transition-colors">
                      {siteConfig.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/[0.06] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-zinc-400">
                      Correo electrónico
                    </span>
                    <span className="text-sm font-medium text-white group-hover:text-[#D97706] transition-colors">
                      {siteConfig.email}
                    </span>
                  </div>
                </a>
              </div>

              {/* Zona de cobertura */}
              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D97706]">
                  <MapPin className="h-4 w-4" />
                  <span>Zona de Cobertura</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  Taller base en {siteConfig.city}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {siteConfig.coverageAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Horarios */}
              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D97706]">
                  <Clock className="h-4 w-4" />
                  <span>Horarios de Atención</span>
                </div>
                <dl className="mt-3 space-y-2 text-xs">
                  {siteConfig.schedule.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4">
                      <dt className="text-zinc-400">{row.days}</dt>
                      <dd className="text-right font-medium text-zinc-200">{row.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Redes Sociales */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <span className="block text-xs uppercase tracking-wider text-zinc-400">
                Síguenos y conoce trabajos recientes
              </span>
              <div className="mt-3 flex flex-wrap gap-3">
                {siteConfig.socials.instagram && (
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#D97706] hover:bg-[#D97706]"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>Instagram {siteConfig.socials.instagramHandle}</span>
                  </a>
                )}
                {siteConfig.socials.facebook && (
                  <a
                    href={siteConfig.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#D97706] hover:bg-[#D97706]"
                  >
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

