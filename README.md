# Portafolio Profesional

Portafolio web profesional desarrollado con React, Vite y Tailwind CSS.

## Estructura del Proyecto

```
CV/
├── public/                 # Archivos públicos estáticos
│   └── index.html         # HTML principal
├── src/                   # Código fuente
│   ├── components/        # Componentes React
│   │   └── Portfolio.jsx  # Componente principal del portafolio
│   ├── assets/           # Recursos del proyecto
│   │   ├── images/       # Imágenes (fotos, logos, etc.)
│   │   ├── styles/       # Archivos CSS
│   │   │   └── index.css # Estilos globales con Tailwind
│   │   ├── fonts/        # Fuentes personalizadas
│   │   └── docs/         # Documentos (CV en PDF, etc.)
│   ├── hooks/            # Custom React Hooks
│   ├── utils/            # Funciones de utilidad
│   ├── App.jsx           # Componente raíz de la aplicación
│   └── main.jsx          # Punto de entrada de React
├── .gitignore            # Archivos ignorados por Git
├── package.json          # Dependencias y scripts
├── vite.config.js        # Configuración de Vite
├── tailwind.config.js    # Configuración de Tailwind CSS
└── postcss.config.js     # Configuración de PostCSS

```

## Tecnologías Utilizadas

- **React 18** - Biblioteca para construir interfaces de usuario
- **Vite** - Build tool y dev server ultrarrápido
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Iconos SVG modernos
- **PostCSS** - Procesador de CSS

## Instalación

1. Instala las dependencias:
```bash
npm install
```

## Scripts Disponibles

### Modo Desarrollo
```bash
npm run dev
```
Inicia el servidor de desarrollo en [http://localhost:3000](http://localhost:3000)

### Build de Producción
```bash
npm run build
```
Genera una versión optimizada para producción en la carpeta `dist/`

### Preview de Producción
```bash
npm run preview
```
Previsualiza la versión de producción localmente

### Linting
```bash
npm run lint
```
Ejecuta ESLint para verificar la calidad del código

## Personalización

### 1. Información Personal
Edita el archivo [src/components/Portfolio.jsx](src/components/Portfolio.jsx):
- Nombre y título profesional
- Enlaces a redes sociales (GitHub, LinkedIn, Email)
- Descripción personal
- Experiencia laboral
- Formación académica
- Certificaciones
- Habilidades técnicas y soft skills

### 2. Proyectos
En el mismo archivo, modifica el array `projects` para incluir tus proyectos.

### 3. Imágenes
Coloca tus imágenes en [src/assets/images/](src/assets/images/):
- Foto de perfil
- Capturas de proyectos
- Iconos de habilidades

### 4. CV en PDF
Agrega tu CV en formato PDF a [src/assets/docs/](src/assets/docs/) y actualiza el enlace del botón "Descargar CV".

### 5. Colores y Estilos
Modifica [tailwind.config.js](tailwind.config.js) para personalizar la paleta de colores.

## Mejores Prácticas Implementadas

- ✅ Estructura de carpetas organizada y escalable
- ✅ Componentes React reutilizables
- ✅ Estilos con Tailwind CSS (utility-first)
- ✅ Configuración de Vite para desarrollo rápido
- ✅ Diseño responsivo (mobile-first)
- ✅ Animaciones CSS personalizadas
- ✅ Optimización para producción
- ✅ .gitignore configurado correctamente

## Deployment

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Sube la carpeta dist/ a Netlify
```

### GitHub Pages
Agrega a `package.json`:
```json
"homepage": "https://tu-usuario.github.io/tu-repo",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

## Licencia

Este proyecto es de uso personal para portafolio profesional.
