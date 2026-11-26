# metalka — Sitio Web Oficial (Coatepec & Xalapa, Veracruz)

Sitio web de alta conversión para **metalka**, taller especializado en **aluminio arquitectónico, canceles de baño en cristal templado y herrería moderna**.

## Stack Tecnológico
- **React 18 + Vite 6 + TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (iconografía limpia y ligera)
- **Docker Multi-Stage + Nginx Alpine** (listo para Coolify)

## Cómo correr en local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (http://localhost:5173)
npm run dev

# 3. Generar build estático de producción (carpeta dist/)
npm run build

# 4. Previsualizar build de producción
npm run preview
```

## Cómo personalizar textos, datos y fotografías (Sin tocar componentes)
- **`src/data/siteConfig.ts`**: Edita teléfono, número de WhatsApp (`whatsappRaw`), correo, zonas de cobertura, horarios y enlaces a Instagram / Facebook.
- **`src/data/projects.ts`**: Edita las 4 especialidades de servicio, la lista de proyectos del portafolio filtrable (título, ubicación, materiales, fotos reales), pasos de trabajo y diferenciadores.

## Despliegue en Coolify / Docker
El repositorio incluye `Dockerfile` multi-stage y `nginx.conf` con compresión Gzip y caché de estáticos. En Coolify basta con conectar el repositorio, seleccionar **Dockerfile** y exponer el puerto `80`.
