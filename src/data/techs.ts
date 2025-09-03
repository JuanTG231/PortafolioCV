// src/data/techs.ts
export type Tech = {
  id: string;
  name: string;
  logo: string;        // ahora será imagen
  blurb?: string;
  gradient?: string;
};

export const techs: Tech[] = [
  { id: 'react', name: 'React', logo: '/logos/react.png', blurb: 'UI componible', gradient: 'from-sky-600 to-blue-700' },
  { id: 'js', name: 'JavaScript', logo: '/logos/javascript.png', blurb: 'Lógica y eventos', gradient: 'from-amber-500 to-yellow-600' },
  { id: 'css', name: 'CSS', logo: '/logos/css.png', blurb: 'Diseño y layout', gradient: 'from-fuchsia-600 to-violet-700' },
  { id: 'html', name: 'HTML', logo: '/logos/html.png', blurb: 'Semántica y accesible', gradient: 'from-orange-500 to-red-600' },
  { id: 'tailwind', name: 'TailwindCSS', logo: '/logos/tailwind.png', blurb: 'Estilos utilitarios', gradient: 'from-cyan-600 to-teal-700' },
  { id: 'python', name: 'Python', logo: '/logos/python.png', blurb: 'Scripting y tooling', gradient: 'from-emerald-600 to-green-700' },
  { id: 'git', name: 'Git/GitHub', logo: '/logos/git.png', blurb: 'Flujo y versiones', gradient: 'from-slate-600 to-zinc-700' },
];