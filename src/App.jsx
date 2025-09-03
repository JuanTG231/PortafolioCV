import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Section from "./components/Section"
import Footer from "./components/Footer"
import WaveDivider from './components/WaveDivider'
import { techs } from "./data/techs";
import projects from "./data/projects.json";
import ProjectsCarousel from "./components/ProjectsCarousel";


export default function App() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100">
      <Navbar />

      {/* HERO — Fondo blanco (sin cortes) */}
      <section className="bg-white text-neutral-900">
        <div className="container py-10 md:py-28">
          <Hero />
        </div>
      </section>
       {/* Transición especial: onda azul */}
<WaveDivider color="#1e3a8a" heightClass="h-28 md:h-40" />

      {/* SOBRE MÍ — Gris claro con corte superior desde blanco */}
      <Section id="about" title="Tecnologías" variant="muted" withTopCut>
        <div className="mx-auto max-w-6xl">
    <p className="mb-6 text-sm text-zinc-600 dark:text-zinc-400">
      Stack con el que trabajo para construir interfaces limpias, accesibles y modernas.
    </p>

    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {techs.map((t) => (
        <li key={t.id} className="group relative">
          <div
            className={[
              'rounded-2xl p-5 text-white shadow-sm ring-1 ring-black/5',
              'bg-gradient-to-br', t.gradient ?? 'from-violet-600 to-indigo-700',
              'transition-transform duration-200',
              'hover:-translate-y-1 hover:shadow-2xl',
              'focus-within:-translate-y-1',
            ].join(' ')}
            role="article"
            aria-label={t.name}
            tabIndex={0}
          >
            <div className="flex items-start justify-between">
              <h3 className="text-2xl font-semibold leading-tight">{t.name}</h3>
<img 
    src={t.logo} 
    alt={t.name} 
    className="h-10 w-10 object-contain drop-shadow-md"
  />            </div>

            {t.blurb && (
              <p className="mt-2 text-sm/6 text-white/90">
                {t.blurb}
              </p>
            )}

            {/* borde luminoso sutil al hover/focus */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-0 ring-white/0 transition group-hover:ring-2 group-hover:ring-white/30 group-focus-within:ring-2 group-focus-within:ring-white/30" />
          </div>
        </li>
      ))}
    </ul>

    {/* nota accesible para teclado */}
    <p className="sr-only">Lista de tecnologías principales del portafolio.</p>
  </div>
      </Section>

      {/* PROYECTOS — Azul oscuro; tarjetas claras encima; cortes arriba y abajo */}
      <Section id="projects" title="Proyectos" variant="dark" withTopCut withBottomCut>
          <ProjectsCarousel projects={projects} />
      </Section>

      {/* CONTACTO — Degradado suave, corte superior desde azul oscuro */}
      <Section id="contact" title="Contacto" variant="grad" withTopCut>
        <p className="max-w-2xl mb-6">
          ¿Hablamos? Puedes contactarme por correo o redes — respondo rápido.
        </p>
        {/* Aquí pondrás tu formulario luego */}
        <a
          href="mailto:tucorreo@ejemplo.com"
          className="inline-block rounded-xl border px-4 py-2 hover:-translate-y-0.5 hover:shadow-lg transition"
        >
          Enviar correo
        </a>
      </Section>

      {/* FOOTER — negro (mantén tu componente actual) */}
      <Footer />
    </main>
  )
}