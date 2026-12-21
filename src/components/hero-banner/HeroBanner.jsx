import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="hero-copy">
        <div className="eyebrow"><span className="sparkle">✳</span> THE INTERFACE PLAYGROUND <span className="eyebrow-line" /></div>
        <h1>Beautiful UI.<br /><span>Built to be explored.</span></h1>
        <p className="hero-description">A curated universe of interface pieces, patterns, and inspiration for your next big idea.</p>
        <div className="hero-actions">
          <Link to="/components" className="button button-primary">Explore components <span>↗</span></Link>
          <Link to="/categories" className="button button-quiet">Browse categories <span>→</span></Link>
        </div>
        <div className="hero-note"><div className="avatar-stack"><span>✦</span><span>◉</span><span>✳</span></div><span>Made for curious creators</span><b>·</b><span className="note-live">Always growing</span></div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-glow" />
        <div className="art-window">
          <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>your next idea</span><span className="window-menu">•••</span></div>
          <div className="window-content"><div className="art-kicker"><span /> DESIGN SYSTEM / 001</div><div className="art-heading">Make room<br />for <em>magic.</em></div><div className="art-paragraph">A little detail goes a<br />long way.</div><div className="art-button">Get inspired <span>↗</span></div><div className="art-footer"><span>GOOD THINGS<br />ARE COMING</span><div className="sunburst">✳</div></div></div>
        </div>
        <div className="floating-tag tag-top"><span className="tag-dot purple" /> Thoughtful by design</div>
        <div className="floating-tag tag-bottom"><span className="tag-spark">✦</span> 01 / 04 <span className="tag-divider" /> Little things, big energy</div>
      </div>
      <div className="hero-index"><span>01</span><i /> 04</div>
    </section>
  )
}
