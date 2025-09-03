// src/components/Contact.jsx
import { useState } from "react";

export default function Contact() {
  // 👉 reemplaza por tus datos reales
  const EMAIL = "juan.jose.torres231@gmail.com";
  const LINKEDIN_URL = "https://www.linkedin.com/in/juan-jos%C3%A9-torres-grimaldo-aa773a21b/";
  const GITHUB_URL = "https://github.com/JuanTG231";
  const CV_PATH = "/cv_juantorres.pdf";

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState(null); // "ok" | "error" | null

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.prompt("Copia el correo:", EMAIL);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // Boceto sin backend (Fase 5: cambia a Formspree/endpoint)
    window.location.href = `mailto:${EMAIL}`;
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
        {/* ===== Columna izquierda ===== */}
        <aside className="min-w-0 w-full max-w-full overflow-hidden">
          <Panel>
            <h3 className="text-lg font-semibold">Hablemos</h3>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              Abierto a roles Frontend (React). Respondo en 24–48 h.
            </p>

            <div className="mt-5 space-y-3">
              {/* Email + Copiar — FIX móvil: min-w-0 + truncate */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/80 dark:bg-white/5 px-3 py-2 ring-1 ring-black/10 text-sm max-w-full overflow-hidden">
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{EMAIL}</span>
                </span>
                <button
                  onClick={copyEmail}
                  className="shrink-0 rounded-lg border px-3 py-2 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {copied ? "Copiado" : "Copiar"}
                </button>
              </div>

              {/* Acciones rápidas — flex-wrap para móvil */}
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white px-3 py-2 text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <MailIcon className="h-4 w-4" />
                  Enviar correo
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={CV_PATH}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Descargar CV
                </a>
              </div>
            </div>
          </Panel>
        </aside>

        {/* ===== Columna derecha (form) ===== */}
        <Panel
          as="form"
          onSubmit={onSubmit}
          aria-describedby="form-status"
          className="min-w-0 w-full max-w-full overflow-hidden"
        >
          <h3 className="text-lg font-semibold">Envíame un mensaje</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
            Si prefieres, completa este formulario.
          </p>

          {/* Honeypot anti-spam */}
          <input type="text" name="_gotcha" className="hidden" tabIndex={-1} />

          <div className="mt-4 grid gap-4">
            <div className="grid gap-1">
              <label htmlFor="name" className="text-sm font-medium">
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                className="w-full max-w-full rounded-lg border bg-white/90 px-3 py-2 outline-none ring-0 focus:ring-2 focus:ring-indigo-500"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="grid gap-1">
              <label htmlFor="email" className="text-sm font-medium">
                Correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="w-full max-w-full rounded-lg border bg-white/90 px-3 py-2 outline-none ring-0 focus:ring-2 focus:ring-indigo-500"
                placeholder="tu@correo.com"
                required
              />
            </div>

            <div className="grid gap-1">
              <label htmlFor="message" className="text-sm font-medium">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full max-w-full rounded-lg border bg-white/90 px-3 py-2 outline-none ring-0 focus:ring-2 focus:ring-indigo-500"
                placeholder="Cuéntame sobre la vacante o proyecto…"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 text-white px-4 py-2 text-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Enviar
            </button>
            <span id="form-status" className="text-sm" aria-live="polite">
              {status === "ok" && "¡Gracias! Te respondo pronto."}
              {status === "error" && "Hubo un problema. Escríbeme por correo."}
            </span>
          </div>

          <p className="mt-3 text-xs text-neutral-500">
            Tu mensaje llega a mi correo. No comparto tu información.
          </p>
        </Panel>
      </div>
    </div>
  );
}

/** Panel reutilizable con estilos iguales para aside y form */
function Panel({ as = "div", className = "", children, ...props }) {
  const Comp = as;
  return (
    <Comp
      className={[
        "w-full max-w-full overflow-hidden", // evita desbordes en móvil
        "rounded-2xl bg-white/70 dark:bg-white/10 backdrop-blur",
        "p-4 sm:p-6 lg:p-8 shadow-lg ring-1 ring-black/5",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </Comp>
  );
}

/* ====== Iconos inline (sin libs) ====== */
function MailIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v15H0V8zm7.5 0h4.8v2.05h.07c.67-1.26 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.66V23H18v-6.95c0-1.66-.03-3.79-2.31-3.79-2.31 0-2.66 1.8-2.66 3.66V23H7.5V8z" />
    </svg>
  );
}
function GitHubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5A12 12 0 0 0 0 12.7c0 5.4 3.4 10 8.2 11.6.6.1.8-.3.8-.6v-2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.5-1.8-1.5-1.8-1.3-.9.1-.9.1-.9 1.4.1 2.1 1.5 2.1 1.5 1.2 2.1 3.2 1.5 4 .9.1-.9.5-1.5.8-1.8-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.3 11.3 0 0 1 6 0C18 4.2 19 4.5 19 4.5c.6 1.6.2 2.9.1 3.2.8.9 1.2 2 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.5.4.9 1.2.9 2.3v3.4c0 .3.2.7.9.6A12.3 12.3 0 0 0 24 12.7 12 12 0 0 0 12 .5z" />
    </svg>
  );
}
function DownloadIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3v10m0 0l4-4m-4 4l-4-4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 17h16v3H4z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
