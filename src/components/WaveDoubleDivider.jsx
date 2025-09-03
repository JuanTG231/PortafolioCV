// src/components/WaveDoubleDivider.jsx
export default function WaveDoubleDivider({
  from = "#ffffff",         // color de la sección de arriba (Hero)
  to = "#f8fafc",           // color de la sección de abajo (ej. muted)
  gradLeft = "#3b82f6",     // azul izq  (tailwind blue-500)
  gradRight = "#1e40af",    // azul der  (tailwind blue-900)
  height = "h-28 md:h-40",  // alto del divisor
  overlapTop = "0",         // ej. "-mb-6" si quieres que se solape hacia arriba
  overlapBottom = "-mb-10 md:-mb-16", // solape hacia la sección de abajo (quita el hueco)
}) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${overlapBottom} pointer-events-none`}>
      <svg
        className={`block w-full ${height}`}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* fondo del color superior para evitar líneas de unión */}
        <rect x="0" y="0" width="1440" height="320" fill={from} />

        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradLeft} />
            <stop offset="100%" stopColor={gradRight} />
          </linearGradient>
        </defs>

        {/* Onda principal mirando hacia abajo */}
        <path
          fill="url(#waveGrad)"
          d="M0,96L48,122.7C96,149,192,203,288,208C384,213,480,171,576,149.3C672,128,768,128,864,149.3C960,171,1056,213,1152,213.3C1248,213,1344,171,1392,149.3L1440,128L1440,0L0,0Z"
        />

        {/* Onda espejo (mirando hacia arriba) */}
        <path
          fill="url(#waveGrad)"
          opacity="0.9"
          d="M0,224L48,213.3C96,203,192,181,288,176C384,171,480,181,576,186.7C672,192,768,192,864,181.3C960,171,1056,149,1152,144C1248,139,1344,149,1392,154.7L1440,160L1440,320L0,320Z"
        />

        {/* Relleno hacia el color inferior para cerrar la figura sin banda blanca */}
        <rect x="0" y="250" width="1440" height="70" fill={to} />
      </svg>
    </div>
  );
}
