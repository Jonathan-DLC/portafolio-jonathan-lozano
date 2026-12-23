import type { ReactNode } from 'react'

interface LayerRegionProps {
  children: ReactNode
  /** Clases de la caja del contenido, por ejemplo para repartirlo en columnas. */
  className?: string
}

/**
 * Zona libre entre los indicadores de arriba y los de abajo. Si el contenido no cabe, el scroll
 * lo sube con `--advance` (0 = comienzo, 1 = final) antes de pasar a la siguiente sección. El
 * recorrido lo calcula CSS, así que sigue siendo correcto al girar el celular o ampliar el texto.
 */
export function LayerRegion({ children, className = '' }: LayerRegionProps) {
  return (
    <div
      data-tape="region"
      className="absolute inset-x-0 top-(--osd-top) bottom-(--osd-bottom) flex flex-col justify-center-safe overflow-clip [container-type:size] mask-[linear-gradient(transparent,#000_12px,#000_calc(100%-12px),transparent)]"
    >
      <div
        data-tape="content"
        className={`mx-auto w-full max-w-[1180px] flex-none translate-y-[calc(var(--advance,0)*min(0px,100cqh-100%))] px-[clamp(20px,5vw,64px)] py-3 ${className}`}
      >
        {children}
      </div>
    </div>
  )
}
