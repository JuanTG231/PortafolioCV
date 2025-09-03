// src/components/Hero.jsx
export default function Hero() {
  return (
    <header id="inicio" className="container py-10 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 text-center md:text-left place-items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Hola, soy <span className="text-blue-500">Juan Torres</span>
          </h1>
          <p className="mt-4 text-neutral-600 dark:text-neutral-300 max-w-xl">
Desarrollador Frontend con experiencia en <span className="font-bold">HTML, CSS, JavaScript, Python y React</span>, creando interfaces limpias, funcionales y centradas en la experiencia del usuario.          </p>
        </div>

        {/* Columna DER: imagen/ilustración */}
        {/* En móvil: se centra y se separa del texto con mt-8.
            En desktop: sigue centrada en su columna. */}
        <div className="w-full flex justify-center md:justify-center mt-8 md:mt-0">
          {/*imagen:*/}
          <img src="/img/hero.png" alt="Ilustración"
                     className="w-80 md:w-[420px] object-cover" />
        </div>
      </div>
    </header>
  )
}