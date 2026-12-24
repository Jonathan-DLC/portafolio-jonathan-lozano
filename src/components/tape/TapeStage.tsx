import { useRef, useState, type FocusEvent } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { AboutLayer } from './AboutLayer'
import {
  buildTapeTimeline,
  chapterAt,
  playIntro,
  scrollToReveal,
  startAmbient,
  trackingGlitch,
  type Chapter,
  type TapeMode,
} from './animations'
import { ContactLayer } from './ContactLayer'
import { ExperienceLayer } from './ExperienceLayer'
import { HeroLayer } from './HeroLayer'
import { Osd } from './Osd'
import { ProjectsLayer } from './ProjectsLayer'
import { SkillsLayer } from './SkillsLayer'
import { TapeDefs } from './TapeDefs'
import { TapeMenu } from './TapeMenu'
import { VhsOverlay } from './VhsOverlay'

/**
 * La página entera es una pista alta con un escenario fijo encima: el scroll no mueve el
 * contenido, avanza la línea de tiempo que apaga una sección y enciende la siguiente.
 */
export function TapeStage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tapeRef = useRef<gsap.core.Timeline | null>(null)
  const [mode, setMode] = useState<TapeMode>('PLAY ▶')
  const [chapter, setChapter] = useState<Chapter>('Inicio')

  useGSAP(
    () => {
      const q = gsap.utils.selector(rootRef)
      const mm = gsap.matchMedia()
      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', calm: '(prefers-reduced-motion: reduce)' },
        (context) => {
          const { motion } = context.conditions as { motion: boolean }
          let nextGlitch: gsap.core.Tween | null = null
          let idleTimer = 0

          if (motion) {
            startAmbient(q)
            const loopGlitch = () => {
              trackingGlitch(q).eventCallback('onComplete', () => {
                nextGlitch = gsap.delayedCall(gsap.utils.random(3, 6), loopGlitch)
              })
            }
            playIntro(q).call(loopGlitch, undefined, '+=1')
          }

          const tape = buildTapeTimeline(q, trackRef.current!, !motion)
          tapeRef.current = tape

          // El OSD imita los botones de la videocasetera: avanza o rebobina mientras hay scroll
          // y vuelve a PLAY (o STOP al final) cuando el scroll se detiene.
          ScrollTrigger.create({
            trigger: trackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
              setChapter(chapterAt(tape, self.progress))
              setMode(self.direction < 0 ? 'REW ◀◀' : 'FF ▶▶')
              window.clearTimeout(idleTimer)
              idleTimer = window.setTimeout(() => {
                setMode(self.progress > 0.97 ? 'STOP ■' : 'PLAY ▶')
              }, 350)
            },
          })

          return () => {
            nextGlitch?.kill()
            window.clearTimeout(idleTimer)
          }
        },
      )

      // Las fuentes cambian la altura de los textos; se recalculan las posiciones al cargarlas.
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
      return () => mm.revert()
    },
    { scope: rootRef },
  )

  const skipTo = (label: string) => {
    const trigger = tapeRef.current?.scrollTrigger
    if (!trigger) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: trigger.labelToScroll(label), behavior: calm ? 'instant' : 'smooth' })
  }

  // Con Tab se puede llegar a un enlace que todavía está fuera de la zona visible.
  const revealFocused = (event: FocusEvent<HTMLElement>) => {
    if (!tapeRef.current || !event.target.matches(':focus-visible')) return
    const top = scrollToReveal(tapeRef.current, event.target)
    // Un cuadro después: al enfocar, el navegador hace su propio scroll y pisaría este.
    if (top !== null) requestAnimationFrame(() => window.scrollTo({ top }))
  }

  return (
    <div ref={rootRef} className="bg-void text-ink">
      <TapeDefs />
      <TapeMenu chapter={chapter} onSelect={skipTo} />

      <div ref={trackRef} onFocus={revealFocused} className="relative h-[860svh]">
        <div className="sticky top-0 h-svh overflow-hidden bg-void">
          <ContactLayer />
          <SkillsLayer />
          <ExperienceLayer />
          <ProjectsLayer />
          <AboutLayer />
          <HeroLayer />
          {['intro-line', 'line'].map((name) => (
            <div
              key={name}
              data-tape={name}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -mt-px h-0.5 bg-ink opacity-0 shadow-[0_0_18px_#f8fafc,0_0_40px_rgb(0_240_255/0.8)]"
            />
          ))}
          <VhsOverlay />
          <Osd mode={mode} chapter={chapter} />
        </div>
      </div>
    </div>
  )
}
