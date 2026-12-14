import { useEffect, useRef } from 'react'
import { About } from './About'
import { Contact } from './Contact'
import { Engineering } from './Engineering'
import { Experience } from './Experience'
import { Research } from './Research'

/**
 * The room follows the card crossing the reading line. A chapter's opening shot
 * lasts until its first card reaches that line.
 */
export function Tour() {
  const tourRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tour = tourRef.current
    if (!tour) return
    const beats = [...tour.querySelectorAll<HTMLElement>('[data-beat]')]
    let frame = 0
    const follow = () => {
      frame = 0
      const line = window.innerHeight * (window.innerWidth < 900 ? 0.62 : 0.42)
      let current: HTMLElement | undefined
      for (const beat of beats) {
        const box = beat.getBoundingClientRect()
        // (A filtered-out card has no box: it is not being read.)
        if (box.height && box.top <= line) current = beat
      }
      const chapter = current?.closest<HTMLElement>('[data-chapter]')?.dataset.chapter ?? '-1'
      const beat = current?.dataset.beat ?? 'top'
      if (tour.dataset.beat !== beat) {
        tour.dataset.beat = beat
        // The card being read gets the violet shadow, matching what lights up in the room.
        beats.forEach((element) => element.classList.toggle('is-current', element === current))
      }
      if (tour.dataset.chapter !== chapter) tour.dataset.chapter = chapter
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(follow) }
    follow()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  return (
    <div ref={tourRef} className="tour" data-chapter="-1" data-beat="top">
      <div className="page-width tour-grid">
        <div className="chapters">
          <Research />
          <Engineering />
          <Experience />
          <About />
          <Contact />
        </div>
      </div>
    </div>
  )
}
