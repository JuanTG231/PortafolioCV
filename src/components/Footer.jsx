export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center p-6">
      <p>&copy; {new Date().getFullYear()} JuanTorres. Todos los derechos reservados.</p>
      <p className="text-sm mt-2">
        Sígueme en redes:{" "}
        <a
          href="https://www.linkedin.com/in/juan-jos%C3%A9-torres-grimaldo-aa773a21b/"
          target="_blank"
          rel="noreferrer"
          className="text-blue-400 hover:underline"
        >
          Linkedin
        </a>{" "}
        •{" "}
        <a
          href="https://github.com/JuanTG231"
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