export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center p-6">
      <p>&copy; {new Date().getFullYear()} JuanTorres. Todos los derechos reservados.</p>
      <p className="text-sm mt-2">
        Sígueme en redes:{" "}
        <a
          href="https://twitter.com/tuusuario"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:underline"
        >
          Linkedin
        </a>{" "}
        •{" "}
        <a
          href="https://github.com/tuusuario"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:underline"
        >
          GitHub
        </a>
      </p>
    </footer>
  )
}