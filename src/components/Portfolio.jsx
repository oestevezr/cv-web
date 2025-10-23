import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, Linkedin, Mail, Code, Lightbulb, Users, Target, ChevronDown, Download, Rocket, Zap, Brain, Star } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import StarField from './StarField';
import FloatingPlanets from './FloatingPlanets';
import ShootingStars from './ShootingStars';
import useDeviceDetect from '../hooks/useDeviceDetect';

export default function Portfolio() {
  const { isMobile, isTablet } = useDeviceDetect();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();

  // Parallax transformations
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const skills = [
    { name: 'AI Tools', level: 90, icon: <Brain className="w-5 h-5" />, color: 'from-purple-500 to-pink-500' },
    { name: 'Java', level: 85, icon: <Code className="w-5 h-5" />, color: 'from-orange-500 to-red-500' },
    { name: 'Python', level: 85, icon: <Zap className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
    { name: 'Jira', level: 75, icon: <Target className="w-5 h-5" />, color: 'from-blue-600 to-indigo-600' },
    { name: 'TypeScript', level: 85, icon: <Code className="w-5 h-5" />, color: 'from-cyan-500 to-blue-500' },
    { name: 'CSS/Tailwind', level: 90, icon: <Star className="w-5 h-5" />, color: 'from-pink-500 to-violet-500' }
  ];

  const softSkills = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Trabajo en Equipo',
      desc: 'Colaboración efectiva y comunicación clara',
      constellation: ['★', '★', '★', '★', '★'],
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Creatividad',
      desc: 'Soluciones innovadoras a problemas complejos',
      constellation: ['★', '★', '★', '★', '★'],
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Orientado a Resultados',
      desc: 'Enfoque en objetivos y entrega de calidad',
      constellation: ['★', '★', '★', '★', '★'],
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Aprendizaje Continuo',
      desc: 'Adaptación a nuevas tecnologías',
      constellation: ['★', '★', '★', '★', '★'],
    }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      desc: 'Plataforma completa de comercio electrónico con pasarela de pagos',
      tech: ['React', 'Node.js', 'MongoDB'],
      gradient: 'from-cyan-500 via-blue-500 to-purple-500',
    },
    {
      title: 'Task Manager App',
      desc: 'Aplicación de gestión de tareas con colaboración en tiempo real',
      tech: ['TypeScript', 'Firebase', 'Tailwind'],
      gradient: 'from-teal-500 via-cyan-500 to-blue-500',
    },
    {
      title: 'Analytics Dashboard',
      desc: 'Dashboard interactivo para visualización de datos empresariales',
      tech: ['React', 'D3.js', 'Express'],
      gradient: 'from-violet-500 via-purple-500 to-pink-500',
    }
  ];

  const experience = [
    {
      role: 'Systems Engineer',
      company: 'Indra / Minsait',
      period: '2024 - Presente',
      description: [
        'Desarrollo de aplicaciones web escalables con React y Node.js',
        'Liderazgo de equipo de 5 desarrolladores',
        'Implementación de arquitecturas cloud (AWS)'
      ],
    },
    {
      role: 'Support Engineer',
      company: 'INNOVATI Consulting Group',
      period: '2024 - 2024',
      description: [
        'Desarrollo de sistemas web personalizados',
        'Integración de APIs REST y GraphQL',
        'Optimización de rendimiento y SEO'
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'C3 UNAM',
      period: '2023 - 2024',
      description: [
        'Mantenimiento y mejora de aplicaciones existentes',
        'Colaboración en proyectos ágiles (Scrum)',
        'Aprendizaje de mejores prácticas de desarrollo'
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-space-darker via-space-dark to-space-navy text-white overflow-x-hidden">
      {/* Background Effects - Optimizado para móviles */}
      <StarField density={isMobile ? 100 : 150} />
      {!isMobile && <FloatingPlanets />}
      {!isMobile && <ShootingStars />}

      {/* Hero Section con Parallax */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: y1, opacity }}
        >
          <div className="absolute w-96 h-96 bg-space-violet rounded-full blur-3xl opacity-30 top-1/4 left-1/4 animate-pulse-glow" />
          <div className="absolute w-96 h-96 bg-space-cosmic rounded-full blur-3xl opacity-20 bottom-1/4 right-1/4 animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          {/* Avatar con efecto flotante */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8 inline-block"
          >
            <div className="relative w-48 h-48 mx-auto">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-full h-full"
              >
                <div className="relative w-full h-full bg-gradient-to-br from-space-violet/20 to-space-cosmic/20 backdrop-blur-md rounded-3xl p-1 border border-space-neon/30 shadow-2xl shadow-space-neon/20">
                  <div className="w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-space-purple/50 to-space-cosmic/50 flex items-center justify-center">
                    <img
                      src="./src/assets/images/profile_pic.jpg"
                      alt="Orlando Estevez"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Anillos orbitales */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-space-neon/20"
                style={{ scale: 1.3 }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-space-pink/20"
                style={{ scale: 1.5 }}
              />

              {/* Brillo exterior */}
              <div className="absolute -inset-4 bg-gradient-to-r from-space-neon/20 via-space-violet/20 to-space-pink/20 rounded-full blur-2xl animate-pulse-glow" />
            </div>
          </motion.div>

          {/* Nombre con efecto de texto espacial */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-space-neon via-space-violet to-space-pink bg-clip-text text-transparent"
            style={{
              textShadow: '0 0 40px rgba(0, 245, 255, 0.3)',
            }}
          >
            Orlando Estevez
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl text-space-neon mb-8 font-light tracking-wide"
          >
            Systems Engineer
            <span className="ml-3 inline-block">
              <Rocket className="inline w-8 h-8 animate-bounce" />
            </span>
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-6 justify-center mb-12"
          >
            {[
              { icon: <Github className="w-6 h-6" />, href: '#' },
              { icon: <Linkedin className="w-6 h-6" />, href: '#' },
              { icon: <Mail className="w-6 h-6" />, href: '#' },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.href}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:border-space-neon/50 hover:bg-space-neon/10 transition-all group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  {social.icon}
                </motion.div>
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-space-neon"
          >
            <ChevronDown className="w-10 h-10 mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* CV Section - Timeline Espacial */}
      <Section title="Mi Viaje Profesional" subtitle="Experiencia & Formación">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Experience Timeline */}
            <TimelineSection title="Experiencia" items={experience} />

            {/* Education */}
            <div>
              <h3 className="text-3xl font-bold mb-8 text-space-neon flex items-center gap-3">
                <Star className="w-8 h-8" />
                Formación Académica
              </h3>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.2}>
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-neon/50 transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-xl font-bold text-space-neon">Licenciatura en Informática</h4>
                      <span className="text-sm text-space-violet px-3 py-1 bg-space-violet/20 rounded-full">2020 - 2024</span>
                    </div>
                    <p className="text-space-neon/80 mb-2 font-semibold">Facultad de Contaduría y Administración - UNAM</p>
                    <p className="text-gray-400 text-sm">Especialización en IA</p>
                  </div>
                </Tilt>

                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.2}>
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-neon/50 transition-all">
                    <h4 className="text-xl font-bold text-space-neon mb-4 flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      Certificaciones
                    </h4>
                    <div className="space-y-3">
                      {[
                        { name: 'ASO Architecture', org: 'Netec', year: '2025' },
                        { name: 'Professional Scrum Master I', org: 'Scrum.org', year: '2022' },
                        { name: 'Scrum', org: 'Certiprof', year: '2024' },
                      ].map((cert, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-space-neon rounded-full mt-2 animate-pulse" />
                          <div>
                            <p className="text-gray-300 font-semibold">{cert.name}</p>
                            <p className="text-gray-500 text-sm">{cert.org} - {cert.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tilt>

                <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.2}>
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-neon/50 transition-all">
                    <h4 className="text-xl font-bold text-space-neon mb-4">Idiomas</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Español</span>
                        <span className="text-space-neon font-semibold">Nativo</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Inglés</span>
                        <span className="text-space-violet font-semibold">Intermedio (B1)</span>
                      </div>
                    </div>
                  </div>
                </Tilt>
              </motion.div>
            </div>
          </div>

          {/* Download CV Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-space-neon/20 to-space-violet/20 backdrop-blur-xl border border-space-neon/50 rounded-full text-lg font-semibold text-space-neon hover:shadow-2xl hover:shadow-space-neon/30 transition-all inline-flex items-center gap-3 group"
            >
              <Download className="w-6 h-6 group-hover:animate-bounce" />
              Descargar CV Completo
            </motion.button>
          </motion.div>
        </div>
      </Section>

      {/* Skills Section - Sistema Solar */}
      <Section title="Habilidades Técnicas" subtitle="Mi Arsenal Tecnológico">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <SkillOrbit key={idx} skill={skill} index={idx} />
          ))}
        </div>
      </Section>

      {/* Soft Skills - Constelaciones */}
      <Section title="Soft Skills" subtitle="Constelaciones de Competencias">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {softSkills.map((skill, idx) => (
            <ConstellationCard key={idx} skill={skill} index={idx} />
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section title="Proyectos Destacados" subtitle="Exploraciones Tecnológicas">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>
      </Section>

      {/* Contact Section - Estación Espacial */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-space-purple/20 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="mb-8 inline-block"
          >
            <Rocket className="w-24 h-24 text-space-neon" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-space-neon via-space-violet to-space-pink bg-clip-text text-transparent">
            Iniciemos un Nuevo Proyecto
          </h2>

          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            ¿Listo para llevar tu proyecto al siguiente nivel? Conectemos y hagamos algo increíble juntos.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-gradient-to-r from-space-neon to-space-violet rounded-full text-lg font-bold text-white hover:shadow-2xl hover:shadow-space-neon/50 transition-all"
          >
            Contáctame
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-8 px-6 border-t border-white/5 bg-black/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p className="flex items-center justify-center gap-2">
            © 2025 Orlando Estevez
            <span className="text-space-neon">•</span>
            Creado con
            <Star className="w-4 h-4 text-space-neon inline animate-pulse" />
            y código
          </p>
        </div>
      </footer>
    </div>
  );
}

// Componentes auxiliares
function Section({ title, subtitle, children }) {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-space-neon via-space-violet to-space-pink bg-clip-text text-transparent">
            {title}
          </h2>
          <p className="text-xl text-gray-400">{subtitle}</p>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function TimelineSection({ title, items }) {
  return (
    <div>
      <h3 className="text-3xl font-bold mb-8 text-space-neon flex items-center gap-3">
        <Rocket className="w-8 h-8" />
        {title}
      </h3>

      <div className="relative">
        {/* Línea de tiempo vertical */}
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-space-neon via-space-violet to-space-pink" />

        <div className="space-y-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8"
            >
              {/* Punto en la línea */}
              <div className="absolute left-0 top-3 w-4 h-4 bg-space-neon rounded-full animate-pulse" style={{ left: '-7px' }}>
                <div className="absolute inset-0 bg-space-neon rounded-full animate-ping opacity-75" />
              </div>

              <Tilt tiltMaxAngleX={5} tiltMaxAngleY={5} glareEnable={true} glareMaxOpacity={0.2}>
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-neon/50 transition-all">
                  <div className="flex flex-wrap justify-between items-start mb-3 gap-2">
                    <h4 className="text-xl font-bold text-space-neon">{item.role}</h4>
                    <span className="text-sm text-space-violet px-3 py-1 bg-space-violet/20 rounded-full whitespace-nowrap">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-space-neon/80 mb-3 font-semibold">{item.company}</p>
                  <ul className="text-gray-400 space-y-1 text-sm">
                    {item.description.map((desc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-space-neon mt-1">▸</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillOrbit({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable={true} glareMaxOpacity={0.3}>
        <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-neon/50 transition-all group h-full">
          {/* Icono orbital */}
          <div className="relative mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${skill.color} p-0.5`}
            >
              <div className="w-full h-full rounded-full bg-space-dark flex items-center justify-center">
                {skill.icon}
              </div>
            </motion.div>

            {/* Anillo orbital */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-white/20"
              style={{ scale: 1.3 }}
            />
          </div>

          <h3 className="text-xl font-bold mb-3 text-center text-space-neon">{skill.name}</h3>

          {/* Barra de progreso circular */}
          <div className="relative">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">Nivel</span>
              <span className="text-sm text-space-neon font-bold">{skill.level}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 }}
                className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
              >
                <div className="absolute inset-0 bg-white/30 animate-pulse" />
              </motion.div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}

function ConstellationCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} glareEnable={true} glareMaxOpacity={0.3}>
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-space-violet/50 hover:bg-white/10 transition-all h-full">
          {/* Constelación */}
          <div className="mb-4 h-16 flex items-center justify-center gap-1">
            {skill.constellation.map((star, idx) => (
              <motion.span
                key={idx}
                animate={{
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: idx * 0.2,
                }}
                className="text-2xl text-space-neon"
              >
                {star}
              </motion.span>
            ))}
          </div>

          {/* Icono */}
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-space-violet to-space-pink rounded-xl flex items-center justify-center">
            {skill.icon}
          </div>

          <h3 className="text-xl font-bold mb-2 text-center text-space-neon">{skill.title}</h3>
          <p className="text-gray-400 text-center text-sm">{skill.desc}</p>
        </div>
      </Tilt>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable={true} glareMaxOpacity={0.4} scale={1.05}>
        <div className="group bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-space-neon/50 transition-all h-full">
          {/* Header con gradiente */}
          <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Code className="w-20 h-20 text-white opacity-70 group-hover:opacity-100 transition-all" />
            </motion.div>

            {/* Partículas flotantes */}
            <div className="absolute inset-0">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -100],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.6,
                  }}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${20 + i * 15}%`,
                    bottom: 0,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3 text-space-neon">{project.title}</h3>
            <p className="text-gray-400 mb-4">{project.desc}</p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-space-neon/10 text-space-neon rounded-full text-sm border border-space-neon/30 hover:bg-space-neon/20 transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
}
