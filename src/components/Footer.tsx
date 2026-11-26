import React from 'react';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#111315] text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Marca y resumen */}
          <div className="md:col-span-5">
            <BrandLogo variant="light" showTagline />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Fabricación e instalación profesional de canceles de baño en cristal templado, aluminio arquitectónico y herrería moderna en Coatepec, Xalapa y alrededores.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Navegación
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#D97706]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="md:col-span-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-white">
              Contacto y Ubicación
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#D97706]" />
                <span>{siteConfig.city} (Servicio en Coatepec y Xalapa)</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D97706]" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D97706]" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              {siteConfig.socials.instagram && (
                <li>
                  <a
                    href={siteConfig.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#D97706]" />
                    <span>{siteConfig.socials.instagramHandle}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.brandName}. Todos los derechos reservados.
          </p>
          <p>Coatepec • Xalapa • Veracruz, México</p>
        </div>
      </div>
    </footer>
  );
};

