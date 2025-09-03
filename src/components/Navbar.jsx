import { useState } from "react"

export default function Navbar() {
  // Estado para abrir/cerrar menú móvil
  const [isOpen, setIsOpen] = useState(false)

  // Tus enlaces del menú
  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#about", label: "Tecnologías" },
    { href: "#projects", label: "Proyectos" },
    { href: "#contact", label: "Contacto" },
  ]

  return (
    
    <nav className="bg-gray-900 text-white px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo o título */}
       <div className="flex items-center space-x-2">
          <img
            src="/img/logo.png"        // coloca aquí tu logo en /public/img/logo.png
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-xxl">Juan Torres</span>
        </div>

        {/* Botón hamburguesa */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
          aria-label="Abrir menú"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        {/* Menú escritorio */}
        <ul className="hidden md:flex space-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-blue-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Menú móvil (se muestra solo cuando isOpen === true) */}
      {isOpen && (
        <ul className="md:hidden mt-3 space-y-2 text-center">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="no-underline block hover:text-blue-400 transition-colors"
                onClick={() => setIsOpen(false)} // cerrar al hacer click
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}