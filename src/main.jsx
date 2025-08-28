import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
<App />
</React.StrictMode>,
)

export default function App() {
return (
<main className="min-h-screen">
<section id="inicio" className="container py-20">
<h1 className="text-3xl md:text-4xl font-bold tracking-tight">Portfolio — Base</h1>
<p className="mt-2 text-neutral-600 dark:text-neutral-300">
Fase 0 lista. A continuación construiremos por etapas. 🚀
</p>
<button className="mt-6 rounded-xl border px-4 py-2 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring">
Botón de prueba (Tailwind OK)
</button>
</section>
</main>
)
}