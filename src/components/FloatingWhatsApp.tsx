import React from 'react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hola metalka, me gustaría cotizar un trabajo de aluminio / herrería.'
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 border border-white/15 bg-[#111315] px-4 py-3 text-white shadow-xl shadow-black/30 transition-all duration-200 hover:border-[#D97706] hover:bg-[#D97706]"
    >
      {/* Icono oficial vectorial limpio de WhatsApp */}
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-current text-[#25D366] transition-colors group-hover:text-white"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.763.459 3.478 1.331 4.988L2 22l5.188-1.362a9.927 9.927 0 0 0 4.843 1.259h.004c5.515 0 9.965-4.453 9.965-9.969A9.908 9.908 0 0 0 19.08 4.91 9.905 9.905 0 0 0 12.031 2zm5.822 14.272c-.244.688-1.425 1.316-1.978 1.397-.506.075-1.147.106-1.853-.119-.428-.137-.978-.319-1.681-.622-2.959-1.278-4.891-4.259-5.038-4.456-.147-.197-1.203-1.6-1.203-3.053 0-1.453.763-2.166 1.034-2.463.272-.297.594-.372.791-.372.197 0 .394.003.569.01.181.009.425-.069.666.509.244.591.838 2.044.912 2.191.075.147.125.319.025.516-.1.197-.15.319-.297.491-.147.172-.312.384-.444.516-.147.147-.303.306-.131.603.172.297.766 1.263 1.644 2.047 1.131 1.009 2.084 1.322 2.381 1.469.297.147.469.125.641-.075.172-.197.741-.863.938-1.159.197-.297.394-.247.666-.147.272.1 1.725.813 2.022.962.297.147.494.222.569.344.075.122.075.709-.169 1.397z" />
      </svg>
      <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">
        WhatsApp Directo
      </span>
    </a>
  );
};

