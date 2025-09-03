// Igual que tu WaveDivider, pero espejado verticalmente.
// Truco: scaleY(-1) + translate(0, -altoDelViewBox) para mantenerlo visible.
export default function WaveDividerMirror() {
  return (
    <div className="w-full overflow-hidden leading-[0]">
      <svg
        className="relative block w-full h-24"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <g transform="scale(1,-1) translate(0,-320)">
          <path
            fill="url(#grad1)"
            d="M0,64L48,74.7C96,85,192,107,288,117.3C384,128,480,128,576,122.7C672,117,768,107,864,128C960,149,1056,203,1152,229.3C1248,256,1344,256,1392,256L1440,256L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          />
        </g>
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" /> {/* azul-500 */}
            <stop offset="100%" stopColor="#1e40af" /> {/* azul-900 */}
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
