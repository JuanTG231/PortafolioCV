{/*export default function Section({ id, title, children }) {
  return (
    <section id={id} className="container py-20">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      {children}
    </section>
  )
}*/}

// src/components/Section.jsx
import SectionDivider from "./SectionDivider"

const variants = {
  light: {
    section: "bg-white text-neutral-900",
    container: "py-20 md:py-28",
  },
  // ⚙️ Variante compacta pensada para ir justo después del Hero (sin hueco arriba)
  muted: {
    // -mt-* elimina el “hueco” solapando el borde superior con lo que venga antes (ej. tu wave)
    section: "bg-neutral-50 text-neutral-900 -mt-8 md:-mt-12",
    // Sin padding arriba para que quede pegado al separador, solo padding abajo
    container: "pt-0 pb-20 md:pb-28",
  },
  dark: {
    section: "bg-blue-900 text-white",
    container: "py-20 md:py-28",
  },
  grad: {
    section: "bg-gradient-to-br from-blue-50 to-indigo-100 text-neutral-900",
    container: "py-20 md:py-28",
  },
}

export default function Section({
  id,
  title,
  children,
  variant = "light",
  withTopCut = false,       // ⬅ por defecto, sin divisores (evita SVG extra)
  withBottomCut = false,
  className = "",
  containerClassName = "",
}) {
  const v = variants[variant] ?? variants.light

  return (
    <section id={id} className={`${v.section} ${className}`}>
      {/* Renderiza divisores solo si se piden explícitamente */}
      {withTopCut && <SectionDivider /* from/to según tu implementación */ />}

      <div className={`container ${v.container} ${containerClassName}`}>
        {title && <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>}
        {children}
      </div>

      {withBottomCut && <SectionDivider flip /* from/to según tu implementación */ />}
    </section>
  )
}

