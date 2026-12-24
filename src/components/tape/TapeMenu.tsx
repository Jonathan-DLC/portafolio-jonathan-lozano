import { useRef } from 'react'
import type { Chapter } from './animations'

interface MenuItem {
  chapter: Chapter
  label: string
  /** Etiqueta de la línea de tiempo donde la sección ya terminó de encenderse. */
  timelineLabel: string
}

const ITEMS: MenuItem[] = [
  { chapter: 'Inicio', label: 'Inicio', timelineLabel: 'home' },
  { chapter: 'Sobre mí', label: 'Sobre mí', timelineLabel: 'about' },
  { chapter: 'Proyectos', label: 'Proyectos', timelineLabel: 'projects' },
  { chapter: 'Última experiencia', label: 'Experiencia', timelineLabel: 'experience' },
  { chapter: 'Habilidades', label: 'Habilidades', timelineLabel: 'skills' },
  { chapter: 'Contacto', label: 'Contacto', timelineLabel: 'contact' },
]

// A la izquierda del monograma y centrado con el modo de la cinta (ver Osd).
const cornerClass =
  'top-[calc(clamp(18px,3vh,32px)+clamp(28px,2.8vw,40px)/2-22px)] right-[calc(clamp(12px,3.4vw,40px)+clamp(44px,4vw,60px)+12px)] short:top-1'

const toggleClass = 'min-h-11 cursor-pointer border border-ink/50 bg-night/70 px-3 font-vhs text-2xl leading-none text-ink'

interface TapeMenuProps {
  chapter: Chapter
  onSelect: (timelineLabel: string) => void
}

/** Menú de secciones: enlaces a la vista en pantallas anchas y, en las demás, un botón que abre
 *  una pantalla completa como el menú de una videocasetera. */
export function TapeMenu({ chapter, onSelect }: TapeMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const selectFromDialog = (timelineLabel: string) => {
    // Primero se cierra: mientras está abierto, la página de atrás no tiene scroll.
    dialogRef.current?.close()
    onSelect(timelineLabel)
  }

  return (
    <>
      <nav aria-label="Secciones" className={`fixed z-50 ${cornerClass}`}>
        <ul className="m-0 hidden list-none gap-1 p-0 lg:flex">
          {ITEMS.map((item) => (
            <li key={item.chapter}>
              <button
                type="button"
                aria-current={item.chapter === chapter ? 'true' : undefined}
                onClick={() => onSelect(item.timelineLabel)}
                className="min-h-11 cursor-pointer px-2.5 font-vhs text-2xl leading-none text-dim underline-offset-8 transition-colors [text-shadow:2px_2px_0_rgb(0_0_0/0.6)] hover:text-signal aria-current:text-ink aria-current:underline aria-current:decoration-ember aria-current:decoration-2"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
          className={`${toggleClass} lg:hidden`}
        >
          Menú
        </button>
      </nav>

      {/* Se enciende como el resto de la cinta: de una línea a la pantalla completa. */}
      <dialog
        ref={dialogRef}
        aria-labelledby="tape-menu-title"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-night p-0 font-vhs text-ink transition-transform duration-200 motion-reduce:transition-none starting:open:scale-y-0"
      >
        <svg aria-hidden="true" className="pointer-events-none fixed inset-0 size-full">
          <rect width="100%" height="100%" fill="url(#tape-scanlines)" />
        </svg>
        <h2
          id="tape-menu-title"
          className="absolute top-[clamp(18px,3vh,32px)] left-[clamp(20px,4vw,48px)] m-0 text-[clamp(28px,2.8vw,40px)] leading-none font-normal short:top-3"
        >
          Menú
        </h2>
        <button type="button" onClick={() => dialogRef.current?.close()} className={`${toggleClass} absolute ${cornerClass}`}>
          Cerrar
        </button>
        <ul className="relative m-0 grid min-h-full list-none content-center gap-x-6 px-[clamp(20px,5vw,64px)] pt-(--osd-top) pb-6 short:grid-cols-2">
          {ITEMS.map((item) => (
            <li key={item.chapter}>
              <button
                type="button"
                aria-current={item.chapter === chapter ? 'true' : undefined}
                onClick={() => selectFromDialog(item.timelineLabel)}
                className="group flex min-h-14 w-full cursor-pointer items-center gap-3 text-left text-[34px] leading-none text-dim hover:text-signal aria-current:text-ink"
              >
                <span aria-hidden="true" className="w-6 text-[22px] text-ember opacity-0 group-aria-current:opacity-100">
                  ▶
                </span>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  )
}
