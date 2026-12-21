export default function LibraryCard({ number, label, title, className = '', children }) {
  return (
    <article className={`library-card ${className}`}>
      <div className="library-card-heading"><span>{label}</span><span>{number}</span></div>
      <h2>{title}</h2>
      <div className="library-card-preview">{children}</div>
    </article>
  )
}
