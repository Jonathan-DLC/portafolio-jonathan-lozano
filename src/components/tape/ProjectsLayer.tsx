import { projects } from '@/data/projects'
import { LayerRegion } from './LayerRegion'

const buttonClass =
  'inline-flex min-h-11 items-center border border-ink px-2.5 py-1 font-vhs text-xl text-ink sm:px-3 sm:text-2xl no-underline transition-colors hover:bg-ink hover:text-night'

export function ProjectsLayer() {
  return (
    <section
      id="proyectos"
      data-tape="layer-projects"
      aria-labelledby="proyectos-titulo"
      className="absolute inset-0 z-[3] bg-night"
    >
      <LayerRegion>
        <h2
          id="proyectos-titulo"
          className="mt-0 mb-[clamp(18px,3vh,32px)] font-vhs text-[clamp(40px,5vw,64px)] leading-none font-normal text-signal"
        >
          Proyectos
        </h2>
        {/* Filas de igual alto: todas las tarjetas miden lo mismo aunque una lista ocupe dos líneas. */}
        <ul className="m-0 grid auto-rows-fr list-none gap-[clamp(12px,2.2vh,20px)] p-0">
          {projects.map((project) => (
            <li
              key={project.name}
              data-tape="cassette"
              className="relative flex flex-wrap items-stretch overflow-hidden rounded-md bg-tape pl-[18px] shadow-[0_16px_30px_-12px_rgb(0_0_0/0.8)]"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[18px]" style={{ background: project.color }} />
              <div className="flex min-w-0 flex-[1_1_320px] flex-col justify-center gap-1 bg-label px-[22px] py-3 text-[#141414]">
                <h3 className="m-0 font-marker text-[clamp(24px,3.2vw,44px)] leading-[1.1] font-normal">
                  {project.name}
                </h3>
                <p className="m-0 font-mono text-[13px]">{project.stack.join(' · ')}</p>
              </div>
              <div className="flex flex-none items-center gap-2 px-3 py-2.5 sm:gap-2.5 sm:px-[18px] sm:py-3">
                <a className={buttonClass} href={project.demo} target="_blank" rel="noreferrer">
                  ▶ Visitar
                </a>
                <a className={buttonClass} href={project.code} target="_blank" rel="noreferrer">
                  Código
                </a>
              </div>
            </li>
          ))}
        </ul>
      </LayerRegion>
    </section>
  )
}
