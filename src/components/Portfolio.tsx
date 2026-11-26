import React, { useState, useEffect } from 'react';
import { MapPin, Expand, X, MessageSquare, Layers } from 'lucide-react';
import {
  portfolioProjects,
  projectCategories,
  ProjectCategory,
  ProjectItem,
} from '../data/projects';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'Todos'
      ? portfolioProjects
      : portfolioProjects.filter((item) => item.category === activeCategory);

  // Cerrar modal con tecla Escape y bloquear scroll de fondo
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="proyectos" className="scroll-mt-18 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado y filtros */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#D97706]">
              02 // Portafolio de Obra
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111315] sm:text-4xl">
              Acabados reales en residencias y proyectos de la región
            </h2>
            <p className="mt-3 text-sm text-zinc-600 sm:text-base">
              Selecciona una categoría o haz clic en cualquier trabajo para revisar materiales, acabados y cotizar un diseño similar.
            </p>
          </div>

          {/* Botones de filtro interactivo */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrar proyectos por especialidad"
          >
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'Todos'
                  ? portfolioProjects.length
                  : portfolioProjects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${isActive
                    ? 'bg-[#111315] text-white shadow-sm'
                    : 'bg-[#F4F5F7] text-zinc-700 hover:bg-zinc-200'
                    }`}
                >
                  {category}{' '}
                  <span
                    className={`ml-1 text-[11px] ${isActive ? 'text-[#D97706]' : 'text-zinc-400'
                      }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid responsive de proyectos */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer border border-zinc-200 bg-[#F4F5F7] transition-all duration-200 hover:border-[#111315]"
            >
              {/* Contenedor de imagen con hover limpio */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={project.image}
                  alt={`${project.title} en ${project.location}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111315]/90 via-[#111315]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Etiqueta de categoría */}
                <span className="absolute top-3 left-3 bg-[#111315]/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
                  {project.category}
                </span>

                {/* Icono de ampliar */}
                <span
                  className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center bg-white/90 text-[#111315] opacity-90 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#D97706] group-hover:text-white"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>

                {/* Información sobre imagen */}
                <div className="absolute right-4 bottom-3 left-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Pie técnico de la tarjeta */}
              <div className="flex items-center justify-between bg-white px-4 py-3.5">
                <p className="truncate text-xs font-medium text-zinc-600">
                  {project.materials}
                </p>
                <span className="ml-3 shrink-0 text-xs font-semibold text-[#111315] group-hover:text-[#D97706]">
                  Detalles →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal / Lightbox de Proyecto */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="cursor-pointer absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center bg-[#111315] text-white transition-colors hover:bg-[#D97706]"
              aria-label="Cerrar vista de proyecto"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Imagen en grande */}
              <div className="bg-zinc-900 md:col-span-7">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-64 w-full object-cover sm:h-80 md:h-full"
                />
              </div>

              {/* Ficha técnica + CTA directo a WhatsApp */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <span className="inline-block bg-[#F4F5F7] px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    {selectedProject.category}
                  </span>

                  <h3
                    id="modal-project-title"
                    className="mt-3 font-display text-2xl font-bold text-[#111315]"
                  >
                    {selectedProject.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>{selectedProject.location}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                    {selectedProject.description}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-zinc-200 pt-4 text-xs">
                    <div>
                      <span className="font-semibold uppercase tracking-wider text-zinc-400">
                        Materiales empleados:
                      </span>
                      <p className="mt-0.5 flex items-center gap-1.5 font-medium text-[#111315]">
                        <Layers className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                        {selectedProject.materials}
                      </p>
                    </div>
                    <div>
                      <span className="font-semibold uppercase tracking-wider text-zinc-400">
                        Acabado:
                      </span>
                      <p className="mt-0.5 font-medium text-[#111315]">
                        {selectedProject.finish}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-200 pt-5">
                  <a
                    href={buildWhatsAppUrl({
                      projectTitle: `${selectedProject.title} (${selectedProject.location})`,
                      service: selectedProject.category,
                      comments: `Me interesa cotizar un trabajo similar con especificaciones: ${selectedProject.materials}.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 bg-[#D97706] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B45309]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Quiero algo similar</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

