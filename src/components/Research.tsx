import { content } from '../data/content'
import { ChapterHeading } from './ChapterHeading'
import { RichText } from './RichText'

export function Research() {
  const { interests, current, publication, earlier } = content.research
  return (
    <section id="research" className="chapter" data-chapter="0" aria-labelledby="research-title">
      <div className="gate" data-beat="research">
        <ChapterHeading id="research-title" number={1} title="Research" />
      </div>
      <p className="chapter-lead"><RichText text={interests} /></p>

      <article className="card" data-beat="publication">
        <p className="card-top">
          <span className="tag tag-research">Preprint</span>
          <span>{publication.venue} · {publication.year}</span>
        </p>
        <h3 className="card-title card-title-small">Can a model fix its own code?</h3>
        <p>{publication.summary}</p>
        <p>{publication.contribution}</p>
        <dl className="results">
          {publication.results.map((result) => <div key={result.model}>
            <dt>{result.model}</dt>
            <dd><strong>{result.headline}</strong>{result.label}</dd>
          </div>)}
        </dl>
        <p className="paper-title">{publication.title}</p>
        <p className="authors">
          {publication.authors.map((author, index) => <span key={author}>
            {index > 0 && ', '}
            {author === content.name ? <strong>{author}</strong> : author}
          </span>)}
        </p>
        <div className="card-links">
          <a className="button button-ink" href={publication.link} target="_blank" rel="noopener noreferrer">Read the preprint ↗</a>
        </div>
      </article>

      <h3 className="subheading">Current research</h3>
      {current.map((project) => <article key={project.id} className="card" data-beat={project.id}>
        <p className="card-top"><span className="kicker">{project.status}</span></p>
        <h4 className="card-title">{project.name}</h4>
        <p className="question">{project.question}</p>
        <p>{project.line}</p>
        <p className="meta">{project.tags.join(' · ')}</p>
      </article>)}

      <h3 className="subheading">Earlier research</h3>
      <article className="card" data-beat="haze">
        <p className="card-top"><span className="kicker">{earlier.kicker}</span></p>
        <h4 className="card-title card-title-small">{earlier.title}</h4>
        <p>{earlier.summary}</p>
        {earlier.results.map((result) => <p key={result.headline}><strong>{result.headline}</strong> {result.label}</p>)}
      </article>
    </section>
  )
}
