export interface Project {
  name: string
  stack: string[]
  /** Versión publicada. Todos los proyectos la necesitan para el botón «Visitar». */
  demo: string
  code: string
  /** Color de la franja del casete. */
  color: string
}

export const projects: Project[] = [
  {
    name: 'Planificador Escampa',
    stack: ['JavaScript', 'Bootstrap', 'Java', 'Spring Boot', 'PostgreSQL'],
    demo: 'https://jonathan-dlc.github.io/planificador-tareas-web/',
    code: 'https://github.com/Jonathan-DLC/planificador-tareas-web',
    color: 'var(--color-dim)',
  },
  {
    name: 'PequePlan',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    demo: 'https://pequeplan.vercel.app',
    code: 'https://github.com/Jonathan-DLC/pequeplan',
    color: 'var(--color-signal)',
  },
  {
    name: 'Pasión Viajera',
    stack: ['JavaScript', 'Bootstrap', 'Java', 'Spring Boot', 'PostgreSQL'],
    demo: 'https://sebastiangarcia333.github.io/Proyecto_Gestion_de_reservas/',
    code: 'https://github.com/SebastianGarcia333/Proyecto_Gestion_de_reservas',
    color: 'var(--color-ember)',
  },
  {
    name: 'Juegosdiarios.gg',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'EmulatorJS'],
    demo: 'https://juegosdiarios-gg.vercel.app',
    code: 'https://github.com/Jonathan-DLC/Juegosdiarios.gg',
    color: 'var(--color-glow)',
  },
  {
    name: 'MiFutbolitoFc',
    stack: ['Next.js', 'JavaScript', 'PostgreSQL'],
    demo: 'https://mi-futbolitofc.vercel.app',
    code: 'https://github.com/Jonathan-DLC/MiFutbolitoFc',
    color: 'var(--color-flare)',
  },
]
