import { useEffect, useRef, useState } from 'react'
import type { Room as Scene } from '../scenes/room'
import { usePlain } from '../hooks/usePlain'
import { content } from '../data/content'
import { Navbar } from './Navbar'

/**
 * The 3D room, on a canvas behind the whole page (see `scenes/room.ts`). Over it: a tag beside each corner of the
 * room in the hero, a caption saying what is on show during the tour, and a pause button.
 */
export function Room() {
  const plain = usePlain()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const captionRef = useRef<HTMLParagraphElement>(null)
  const tagRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const sceneRef = useRef<Scene | null>(null)
  const [running, setRunning] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (plain) return
    const canvas = canvasRef.current
    const caption = captionRef.current
    const hero = document.querySelector<HTMLElement>('.hero')
    const intro = document.querySelector<HTMLElement>('.hero-intro')
    const tour = document.querySelector<HTMLElement>('.tour')
    const column = document.querySelector<HTMLElement>('.chapters')
    const header = document.querySelector<HTMLElement>('.site-header')
    const sections = [...document.querySelectorAll<HTMLElement>('.chapter')]
    if (!canvas || !caption || !hero || !intro || !tour || !column || !header) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setRunning(!reducedMotion)
    let disposed = false
    // three.js is loaded only in the browser, after the page's text is already readable.
    import('../scenes/room')
      .then(async ({ createRoom }) => {
        if (disposed) return
        const scene = await createRoom(canvas, {
          hero, intro, tour, column, sections, header, caption,
          tags: tagRefs.current.filter((tag): tag is HTMLAnchorElement => tag !== null),
          running: !reducedMotion, reducedMotion,
        })
        if (disposed) return scene.dispose()
        sceneRef.current = scene
        setReady(true)
      })
      .catch(() => {
        // No WebGL: the page reads as a plain list, with a still of the room in the hero.
        if (!disposed) document.documentElement.classList.add('no-room')
      })
    return () => {
      disposed = true
      sceneRef.current?.dispose()
      sceneRef.current = null
      // The room marks the page live on its first frame; with it gone the page goes back to plain paper.
      document.documentElement.classList.remove('room-live')
      setReady(false)
    }
  }, [plain])

  const toggle = () => {
    sceneRef.current?.setRunning(!running)
    setRunning(!running)
  }

  const label = running ? 'Pause room animation' : 'Play room animation'
  return <>
    <Navbar playback={<button type="button" disabled={!ready} className="nav-button nav-icon room-pause" onClick={toggle} aria-label={label} title={label}>
      <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
        <path d={running ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 2l13 8-13 8z'} />
      </svg>
    </button>} />
    <canvas ref={canvasRef} className="room-canvas" aria-hidden />
    <nav className="room-tags" aria-label="Corners of the room">
      {content.nav.map((corner, index) => <a key={corner.href} ref={(node) => { tagRefs.current[index] = node }} className="room-tag" href={corner.href}>
        <span>0{index + 1}</span>{corner.label}
      </a>)}
    </nav>
    <p ref={captionRef} className="room-caption" aria-hidden />
  </>
}
