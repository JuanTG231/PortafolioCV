// src/components/ProjectsCarousel.jsx
import { useEffect, useRef, useState } from "react";

// Recibe items: { title, description, stack[], demo, repo, image }
export default function ProjectsCarousel({ projects = [] }) {
  const [current, setCurrent] = useState(0);
  const len = projects.length;
  const wrap = (i) => (i + len) % len;

  // Teclado
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") setCurrent((c) => wrap(c + 1));
      if (e.key === "ArrowLeft") setCurrent((c) => wrap(c - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [len]);

  // Swipe
  const startX = useRef(null);
  const onPointerDown = (e) =>
    (startX.current = e.clientX ?? e.touches?.[0]?.clientX);
  const onPointerUp = (e) => {
    const endX = e.clientX ?? e.changedTouches?.[0]?.clientX;
    if (startX.current == null || endX == null) return;
    const dx = endX - startX.current;
    if (Math.abs(dx) > 40) setCurrent((c) => wrap(c + (dx < 0 ? 1 : -1)));
    startX.current = null;
  };

  // Posiciones relativas (desktop). Abrimos las separaciones para cards más grandes.
  const posClass = (i) => {
    if (!len) return "hidden";
    const diff = (i - current + len) % len;

    if (diff === 0) return "z-30 opacity-100 scale-100 translate-x-0 shadow-2xl";
    if (diff === 1)
      return "z-20 opacity-80 scale-95 translate-x-[28%] xl:translate-x-[26%]";
    if (diff === 2)
      return "z-10 opacity-50 scale-90 translate-x-[56%] xl:translate-x-[52%] blur-[1px]";
    if (diff === len - 1)
      return "z-20 opacity-80 scale-95 -translate-x-[28%] xl:-translate-x-[26%]";
    if (diff === len - 2)
      return "z-10 opacity-50 scale-90 -translate-x-[56%] xl:-translate-x-[52%] blur-[1px]";
    return "hidden xl:block opacity-0 pointer-events-none";
  };

  const Chip = ({ children }) => (
    <span className="rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-xs text-neutral-700">
      {children}
    </span>
  );

  const Card = ({ item }) => (
    <article
      className="bg-white text-neutral-900 rounded-2xl w-full shadow-lg ring-1 ring-black/5
                 p-3 sm:p-4 lg:p-5 transition-all duration-300 ease-out motion-reduce:transition-none"
      role="group"
      aria-label={item.title}
      tabIndex={0}
    >
      {/* Imagen: un poco más compacta en móvil; en escritorio 16:9 */}
      <div className="aspect-[16/9] sm:aspect-video rounded-lg bg-neutral-100 mb-3 overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
            width="1600"
            height="900"
          />
        ) : null}
      </div>

      <div className="min-h-[80px]">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-sm text-neutral-600">{item.description}</p>
      </div>

      {Array.isArray(item.stack) && item.stack.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {item.stack.map((t, i) => (
            <Chip key={i}>{t}</Chip>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        {item.demo && (
          <a
            href={item.demo}
            className="rounded-lg border px-3 py-1 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
            target="_blank"
            rel="noreferrer"
          >
            Demo
          </a>
        )}
        {item.repo && (
          <a
            href={item.repo}
            className="rounded-lg border px-3 py-1 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
            target="_blank"
            rel="noreferrer"
          >
            Código
          </a>
        )}
      </div>
    </article>
  );

  if (!len) return null;

  return (
    <div
      className="relative isolate mx-auto mt-2 max-w-7xl overflow-x-hidden"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onTouchStart={onPointerDown}
      onTouchEnd={onPointerUp}
      aria-roledescription="carousel"
      aria-label="Carrusel de proyectos"
    >
      {/* Alto del carrusel: más alto en desktop para cards grandes */}
      <div className="relative h-[400px] sm:h-[480px] md:h-[540px] lg:h-[580px] xl:h-[620px]">
        {/* ===== MÓVIL (≤650px): una card centrada ===== */}
        <div className="flex min-[651px]:hidden h-full items-center justify-center">
          <div className="w-[min(82vw,360px)]">
            <Card item={projects[current]} />
          </div>
        </div>

        {/* Flechas móvil */}
        <div className="pointer-events-none absolute inset-0 z-[60] flex min-[651px]:hidden items-center justify-center">
          <div className="relative w-[min(82vw,360px)]">
            <button
              className="pointer-events-auto absolute -left-5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/60"
              aria-label="Anterior"
              onClick={() => setCurrent((c) => wrap(c - 1))}
            >
              ←
            </button>
            <button
              className="pointer-events-auto absolute -right-5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/60"
              aria-label="Siguiente"
              onClick={() => setCurrent((c) => wrap(c + 1))}
            >
              →
            </button>
          </div>
        </div>

        {/* ===== DESKTOP (≥651px): efecto stacked y ancho GRANDE ===== */}
        <div className="absolute inset-0 hidden min-[651px]:block">
          <div
            className="
              absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
              w-[min(84vw,960px)]   /* 🟢 ancho grande en desktop */
              "
          >
            {projects.map((item, i) => (
              <div
                key={item.title + i}
                className={[
                  "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
                  "transition-all duration-300 ease-out will-change-transform motion-reduce:transition-none",
                  posClass(i),
                ].join(" ")}
              >
                <Card item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Flechas desktop */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-[60] hidden min-[651px]:flex items-center justify-between px-4 sm:px-6">
          <button
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/60"
            aria-label="Anterior"
            onClick={() => setCurrent((c) => wrap(c - 1))}
          >
            ←
          </button>
          <button
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/60"
            aria-label="Siguiente"
            onClick={() => setCurrent((c) => wrap(c + 1))}
          >
            →
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className={[
              "h-2.5 rounded-full p-1.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50",
              current === i ? "w-6 bg-white/90" : "w-2.5 bg-white/50 hover:bg-white/70",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
