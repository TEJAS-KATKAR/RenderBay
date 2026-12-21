import { Link } from 'react-router-dom'
import HeroBanner from '../components/hero-banner/HeroBanner'
import ComponentCard from '../components/library/ComponentCard'

const components = [
  { number: '01', title: 'Buttons', type: 'INTERACTION', tone: 'preview-lilac', preview: <button className="demo-button">Button <span>↗</span></button>, description: 'Small click, big impact' },
  { number: '02', title: 'Navigation', type: 'STRUCTURE', tone: 'preview-peach', preview: <div className="demo-nav"><span className="demo-logo">◈</span><span>Explore</span><span>About</span><span className="demo-menu">☰</span></div>, description: 'Find your way around' },
  { number: '03', title: 'Search bars', type: 'INPUT', tone: 'preview-blue', preview: <div className="demo-search"><span>⌕</span><span>Find something...</span><kbd>⌘ K</kbd></div>, description: 'Good ideas start here' },
  { number: '04', title: 'Cards', type: 'CONTENT', tone: 'preview-yellow', preview: <div className="demo-mini-card"><span>✳</span><b>A little inspiration</b><i>↗</i></div>, description: 'A home for your content' },
]

export default function HomePage() {
  return <>
    <HeroBanner />
    <section className="library-section">
      <div className="section-heading"><div><div className="eyebrow section-eyebrow">A FEW GOOD STARTING POINTS</div><h2>Little things, <em>great details.</em></h2></div><Link to="/components" className="text-link">View all components <span>↗</span></Link></div>
      <div className="component-grid">{components.map((component) => <ComponentCard key={component.number} {...component} />)}</div>
    </section>
    <section className="bottom-banner"><div className="bottom-icon">✳</div><div><span className="bottom-kicker">YOUR NEXT FAVORITE THING</span><h2>Good ideas start with a <em>little curiosity.</em></h2></div><Link to="/categories" className="button button-dark">Take a look around <span>↗</span></Link></section>
  </>
}
