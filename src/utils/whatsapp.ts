import { siteConfig } from '../data/siteConfig';

export interface QuotePayload {
  name?: string;
  service?: string;
  dimensions?: string;
  location?: string;
  comments?: string;
  projectTitle?: string;
}

/**
 * Construye un enlace directo a WhatsApp (wa.me) con formato limpio y estructurado.
 */
export function buildWhatsAppUrl(payload?: QuotePayload | string): string {
  const phone = siteConfig.whatsappRaw;

  if (!payload) {
    const defaultMsg =
      'Hola metalka, me gustaría solicitar información y cotización para un proyecto de aluminio o herrería.';
    return `https://wa.me/${phone}?text=${encodeURIComponent(defaultMsg)}`;
  }

  if (typeof payload === 'string') {
    return `https://wa.me/${phone}?text=${encodeURIComponent(payload)}`;
  }

  const lines: string[] = ['Hola *metalka*, solicito una cotización desde su sitio web:'];

  if (payload.projectTitle) {
    lines.push(`• *Referencia de proyecto:* ${payload.projectTitle}`);
  }
  if (payload.name?.trim()) {
    lines.push(`• *Nombre:* ${payload.name.trim()}`);
  }
  if (payload.service?.trim()) {
    lines.push(`• *Servicio de interés:* ${payload.service.trim()}`);
  }
  if (payload.dimensions?.trim()) {
    lines.push(`• *Medidas aproximadas:* ${payload.dimensions.trim()}`);
  }
  if (payload.location?.trim()) {
    lines.push(`• *Ubicación / Zona:* ${payload.location.trim()}`);
  }
  if (payload.comments?.trim()) {
    lines.push(`• *Detalles adicionales:* ${payload.comments.trim()}`);
  }

  lines.push('\n¿Podrían brindarme asesoría y disponibilidad para revisión?');

  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}

