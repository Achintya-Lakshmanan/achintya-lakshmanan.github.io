import { useRef, useState } from 'react'
import { content, type SoftwareProject } from '../data/content'
import { ChapterHeading } from './ChapterHeading'
import { RichText } from './RichText'

function ProjectScreens({ project }: { project: SoftwareProject }) {
  const [index, setIndex] = useState(0)
  const viewer = useRef<HTMLDialogElement>(null)
  const { images, title, caption } = project
  const image = images?.[index]
  if (!images || !image) return null

  const select = (i: number) => {
    setIndex(i)
    const card = viewer.current?.closest('article')
    // More than one project can be visible. Aim the camera at the one being explored.
    if (card && !card.classList.contains('is-current') && !viewer.current?.open &&
      document.documentElement.matches('.room-live:not(.plain)') && window.innerWidth >= 900) {
      card.scrollIntoView({ block: 'start' })
    }
  }
  const controls = <div className="shot-controls" role="group" aria-label={title + ' screenshots'}>
    {images.map((shot, i) => <button key={shot.src} type="button" aria-pressed={i === index}
      onClick={() => select(i)}>{shot.label}</button>)}
  </div>
  const screen = <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />

  return <figure className="shots" data-screen={image.src}>
    <div className="shot-bar">
      {controls}
      <button className="expand-shot" type="button" aria-label={'Enlarge ' + title + ' screenshot'} onClick={() => viewer.current?.showModal()}>
        <span>Enlarge</span>
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M2 8V2h6m4 0h6v6m0 4v6h-6m-4 0H2v-6" />
        </svg>
      </button>
    </div>
    <button type="button" className="shot-preview" onClick={() => viewer.current?.showModal()}>{screen}</button>
    {caption && <figcaption>{caption}</figcaption>}
    <dialog ref={viewer} aria-label={title + ' screenshots'} onClick={event => {
      if (event.target === event.currentTarget) viewer.current?.close()
    }}>
      <div className="shot-bar">
        {controls}
        <button type="button" onClick={() => viewer.current?.close()}>Close ×</button>
      </div>
      {screen}
    </dialog>
  </figure>
}

export function Engineering() {
  return (
    <section id="engineering" className="chapter" data-chapter="1" aria-labelledby="engineering-title">
      <div className="gate" data-beat="engineering">
        <ChapterHeading id="engineering-title" number={2} title="Projects" />
      </div>
      {content.software.map((project) => <article key={project.id} id={project.id} className="card project" data-beat={project.id}>
        <p className="card-top">
          <span className="kicker">{project.label}</span>
          {project.badge && <span className="tag tag-mint">{project.badge}</span>}
        </p>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-lead">{project.tagline}</p>
        {project.stats && <dl className="results">
          {project.stats.map((stat) => <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd><strong>{stat.value}</strong></dd>
          </div>)}
        </dl>}
        <ProjectScreens project={project} />
        <h4 className="kicker">What I built</h4>
        <ul className="points">{project.built.map((line) => <li key={line}><RichText text={line} /></li>)}</ul>
        {project.team && <p className="muted">{project.team}</p>}
        <p className="meta">{project.tags.join(' · ')}</p>
        {project.links && <div className="card-links">
          {project.links.map((link, index) => <a key={link.href} className={'button' + (index === 0 ? ' button-ink' : '')} href={link.href}
            target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}
        </div>}
      </article>)}
    </section>
  )
}
