export default function WaveDivider({
  color = "#1e3a8a",
  opacity = 1,
  heightClass = "h-24",
  flip = false,
  className = "",
}) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${className}`}>
      <svg
        className={`block w-full ${heightClass}`}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        {flip ? (
          // 🔄 versión espejo (invertida verticalmente)
          <g transform="scale(1,-1) translate(0,-320)">
            <path
              fill={color}
              fillOpacity={opacity}
              d="M0,224L48,208C96,192,192,160,288,149.3C384,139,480,149,576,133.3C672,117,768,75,864,64C960,53,1056,75,1152,106.7C1248,139,1344,181,1392,202.7L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
            />
          </g>
        ) : (
          // ✅ tu SVG original tal cual
          <path
            fill={color}
            fillOpacity={opacity}
            d="M0,224L48,208C96,192,192,160,288,149.3C384,139,480,149,576,133.3C672,117,768,75,864,64C960,53,1056,75,1152,106.7C1248,139,1344,181,1392,202.7L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        )}
      </svg>
    </div>
  )
}
