# 🚀 Portafolio Espacial - Características

## ✨ Características Principales

### 🌌 Temática Espacial Inmersiva
- **Campo de estrellas animado** con efecto parallax en canvas HTML5
- **Planetas flotantes** con animaciones suaves usando Framer Motion
- **Meteoros ocasionales** cruzando la pantalla
- **Nebulosas animadas** en el fondo
- Gradientes espaciales profundos (violetas, azules, neones)

### 🎭 Efectos Parallax Multi-capa
- **Hero Section**: 5 capas de parallax con efectos de profundidad
- **Scroll-triggered animations**: Animaciones que se activan al hacer scroll
- **Transformaciones suaves**: Usando `useScroll` y `useTransform` de Framer Motion
- Avatar flotante con anillos orbitales giratorios

### 💼 CV Destacado (Foco Principal)

#### Timeline Espacial Interactivo
- Línea de tiempo vertical con gradiente espacial
- Puntos animados con efecto ping
- Tarjetas con efecto Tilt 3D al pasar el mouse
- Diseño responsive que se adapta a móviles

#### Secciones del CV:
1. **Experiencia Profesional**
   - Systems Engineer en Indra/Minsait
   - Support Engineer en INNOVATI
   - Full Stack Developer en C3 UNAM

2. **Formación Académica**
   - Licenciatura en Informática (UNAM)
   - Certificaciones (ASO Architecture, Scrum Master, etc.)
   - Idiomas (Español nativo, Inglés B1)

3. **Botón de Descarga de CV** con animaciones al hover

### 🛸 Skills - Sistema Solar Interactivo
- Cada skill es un "planeta" con:
  - Icono giratorio con gradiente único
  - Anillo orbital animado
  - Barra de progreso con animación de relleno
  - Efectos de hover con brillo
- Skills incluidas:
  - AI Tools (90%)
  - Java (85%)
  - Python (85%)
  - Jira (75%)
  - TypeScript (85%)
  - CSS/Tailwind (90%)

### ⭐ Soft Skills - Constelaciones
- Representación visual de soft skills como constelaciones
- Estrellas parpadeantes con animación secuencial
- Tarjetas con efecto Tilt 3D
- 4 competencias principales:
  - Trabajo en Equipo
  - Creatividad
  - Orientado a Resultados
  - Aprendizaje Continuo

### 🎨 Proyectos Template
- 3 tarjetas de proyectos con:
  - Gradientes vibrantes personalizados
  - Efecto de partículas flotantes
  - Hover effects con escala y rotación
  - Tecnologías mostradas como badges

### 📱 Optimización Móvil
- **Detección automática de dispositivo**
- Reducción de estrellas en móviles (50% menos)
- Planetas y meteoros deshabilitados en móviles
- Efectos Tilt reducidos en tablets
- Layout responsive con breakpoints optimizados
- Performance mejorado con GPU acceleration

### 🎨 Diseño y Estilo

#### Colores Espaciales Custom:
```js
space: {
  dark: '#0a0e27',
  darker: '#050810',
  navy: '#1a1f3a',
  purple: '#2d1b69',
  nebula: '#4a148c',
  cosmic: '#6a1b9a',
  violet: '#7b2cbf',
  neon: '#00f5ff',
  pink: '#ff006e',
  gold: '#ffbe0b',
}
```

#### Animaciones Personalizadas:
- `float`: Flotación suave
- `pulse-glow`: Pulsación con brillo
- `twinkle`: Parpadeo de estrellas
- `shooting-star`: Meteoros
- `orbit`: Rotación orbital
- `spin-slow`: Rotación lenta continua

### 🔧 Tecnologías Utilizadas
- **React 18** - Framework principal
- **Framer Motion** - Animaciones avanzadas y parallax
- **React Intersection Observer** - Detección de scroll
- **React Parallax Tilt** - Efectos 3D en tarjetas
- **Tailwind CSS** - Estilado utility-first
- **Lucide React** - Iconos modernos
- **Vite** - Build tool ultrarrápido

### 🎯 Características Técnicas

#### Performance:
- Lazy loading de animaciones
- `will-change` y `transform` para GPU acceleration
- Canvas optimizado para el campo de estrellas
- Reducción automática de efectos en dispositivos móviles

#### SEO Optimizado:
- Meta tags completos (Open Graph, Twitter)
- Descripción rica con keywords
- Theme color personalizado
- Viewport optimizado

#### Accesibilidad:
- Contraste adecuado de texto
- Animaciones suaves y no agresivas
- Responsive desde 320px hasta 4K

## 🚀 Cómo Usar

### Desarrollo
```bash
npm run dev
```

### Build para Producción
```bash
npm run build
```

### Preview de Build
```bash
npm run preview
```

## 📝 Personalización

### 1. Cambiar información personal
Edita el archivo [Portfolio.jsx](src/components/Portfolio.jsx:84-115) y modifica:
- Nombre
- Título profesional
- Links de redes sociales
- Experiencia laboral
- Educación
- Skills

### 2. Ajustar colores espaciales
Edita [tailwind.config.js](tailwind.config.js:22-33) en la sección `colors.space`

### 3. Modificar densidad de estrellas
En [Portfolio.jsx](src/components/Portfolio.jsx:122), cambia el valor de `density`

### 4. Personalizar animaciones
Modifica las duraciones en [tailwind.config.js](tailwind.config.js:41-52)

## 🎨 Capturas de Concepto

El diseño incluye:
- ✅ Hero con avatar flotante y anillos orbitales
- ✅ CV Timeline vertical con efecto espacial
- ✅ Skills como sistema solar interactivo
- ✅ Soft Skills como constelaciones
- ✅ Proyectos con tarjetas 3D flotantes
- ✅ Footer minimalista

## 🌟 Próximas Mejoras Sugeridas

1. Agregar tus proyectos reales
2. Conectar el botón de "Descargar CV" a un PDF real
3. Implementar formulario de contacto funcional
4. Agregar animación de carga inicial
5. Modo oscuro/claro (aunque ya es oscuro por defecto)
6. Internacionalización (ES/EN)
7. Blog o sección de artículos técnicos
