import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    'Hola metalka, vengo de su sitio web y me gustaría solicitar una cotización.'
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-[#111315]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20'
          : 'bg-[#111315] border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logotipo a la izquierda */}
        <a
          href="#"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          aria-label="metalka - Inicio"
        >
          <BrandLogo variant="light" showTagline />
        </a>

        {/* Navegación Desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D97706] after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Derecha Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#B45309] active:scale-[0.99]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>

        {/* Botón Menú Móvil */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#D97706] px-3 py-2 text-xs font-semibold text-white hover:bg-[#B45309]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Cotizar</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-zinc-200 hover:bg-white/5 hover:text-white"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable Mobile-First */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#111315] px-4 pt-3 pb-6 md:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/5 py-3.5 text-base font-medium text-zinc-200 hover:text-[#D97706]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#D97706] px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#B45309]"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Cotizar por WhatsApp ({siteConfig.phoneDisplay})</span>
            </a>
            <p className="text-center text-xs text-zinc-400">
              Servicio en {siteConfig.regionBadge}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};

