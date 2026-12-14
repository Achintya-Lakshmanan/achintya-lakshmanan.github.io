import { content } from '../data/content'
import { IconArrowDown, IconGitHub, IconLinkedIn } from './Icons'
import { RichText } from './RichText'

const [github, linkedin] = content.socials

export function Hero() {
  const [first, last] = content.name.split(' ')
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="page-width hero-grid">
        <div className="hero-intro">
          <p className="eyebrow">{content.hero.availability}</p>
          <h1 id="hero-title" className="hero-name">
            <span>{first}<svg aria-hidden viewBox="0 0 80 70">
              <path d="M7 35 17 4M27 44 64 14M38 61 75 56" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg></span>{' '}
            <span>{last}</span>
          </h1>
          <p className="hero-claim">{content.hero.role}</p>
          <p className="hero-sub"><RichText text={content.hero.sub} /></p>
          <div className="hero-actions">
            <a className="button button-ink button-large" href="#engineering">View projects <IconArrowDown /></a>
            <a className="button button-large" href="#research">Research <IconArrowDown /></a>
            {github && <a className="social-link" href={github.href} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><IconGitHub size={23} /></a>}
            {linkedin && <a className="social-link" href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><IconLinkedIn size={21} /></a>}
          </div>
        </div>
        <div className="hero-still" role="img" aria-label="My desk with two monitors and a laptop, a whiteboard with a travel map, bookshelves and a musical keyboard." />
      </div>
    </section>
  )
}
