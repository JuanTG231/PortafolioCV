// Un separador diagonal simple usando SVG.
// colócalo al inicio o final de una sección para crear el “corte” visual.
export default function SectionDivider({ from = "white", to = "#f5f5f5", flip = false }) {
  return (
    <div className="w-full overflow-hidden leading-[0]">
      <svg
        className={`block w-full ${flip ? "rotate-180" : ""}`}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M1200 0L0 0 0 120 1200 0z" fill={to} />
        {/* Tira fina para un borde más nítido */}
        <path d="M1200 0L0 0 0 2 1200 0z" fill={from} opacity="0.6" />
      </svg>
    </div>
  )
}
