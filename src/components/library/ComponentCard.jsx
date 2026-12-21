export default function ComponentCard({ number, title, type, tone, preview, description }) {
  return (
    <article className="component-card">
      <div className={`card-preview ${tone}`}>
        <div className="preview-top"><span>{type}</span><span className="preview-number">{number}</span></div>
        <div className="preview-center">{preview}</div>
        <span className="preview-arrow">↗</span>
      </div>
      <div className="card-meta"><div><h3>{title}</h3><p>{description}</p></div><button className="card-add" aria-label={`Explore ${title}`}>↗</button></div>
    </article>
  )
}
