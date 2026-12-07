import pasionViajeraLogo from '@/assets/pasion-viajera.png'

export function ExperienceLayer() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      data-tape="layer-experience"
      className="absolute inset-0 flex items-center bg-night"
    >
      <div className="mx-auto w-full max-w-[1180px] px-[clamp(20px,5vw,64px)]">
        <h2 id="experiencia-titulo" className="mb-4 font-vhs text-[clamp(40px,5vw,64px)] leading-none text-signal">
          Última experiencia
        </h2>
        <article className="relative grid overflow-hidden rounded-sm border-l-[6px] border-ember bg-label text-[#191919] shadow-[0_16px_30px_-12px_rgb(0_0_0/0.8)] md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="px-[clamp(16px,3vw,42px)] py-[clamp(14px,3vh,32px)]">
            <p className="font-vhs text-[clamp(19px,2vw,24px)] leading-none">Proyecto en equipo · Generation Colombia</p>
            <h3 className="mt-2 w-fit max-w-full rounded-sm bg-[#12212c] px-3 py-2">
              <img
                src={pasionViajeraLogo}
                alt="Pasión Viajera"
                width={680}
                height={168}
                className="block h-auto w-[clamp(176px,21vw,272px)] max-w-full"
              />
            </h3>
            <p className="mt-3 max-w-[48ch] text-[clamp(16px,1.6vw,22px)] leading-snug">
              Conecté el carrito «Mi viaje» con la API de reservas. Al confirmar un paquete, el sitio
              envía la reserva desde JavaScript a Spring Boot y la guarda en PostgreSQL.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-1 border-t-2 border-dashed border-black/35 px-[clamp(16px,3vw,42px)] py-3 md:border-t-0 md:border-l-2">
            <code className="font-mono text-[clamp(14px,1.4vw,19px)]">POST /api/reservas</code>
            <div className="flex flex-wrap gap-x-5 md:mt-2 md:flex-col md:items-start">
              <a className="experience-link" href="https://sebastiangarcia333.github.io/Proyecto_Gestion_de_reservas/" target="_blank" rel="noreferrer">
                Ver demo <span aria-hidden="true">↗</span>
              </a>
              <a className="experience-link" href="https://github.com/SebastianGarcia333/Proyecto_Gestion_de_reservas" target="_blank" rel="noreferrer">
                Frontend <span aria-hidden="true">↗</span>
              </a>
              <a className="experience-link" href="https://github.com/Jonathan-DLC/pasion-viajera-backend" target="_blank" rel="noreferrer">
                Backend <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
