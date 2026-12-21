import ComponentCard from '../components/library/ComponentCard'

const components = [
  { number: '01', title: 'Buttons', type: 'INTERACTION', tone: 'preview-lilac', preview: <button className="demo-button">Button <span>↗</span></button>, description: 'Small click, big impact' },
  { number: '02', title: 'Navigation', type: 'STRUCTURE', tone: 'preview-peach', preview: <div className="demo-nav"><span className="demo-logo">◈</span><span>Explore</span><span>About</span><span className="demo-menu">☰</span></div>, description: 'Find your way around' },
  { number: '03', title: 'Search bars', type: 'INPUT', tone: 'preview-blue', preview: <div className="demo-search"><span>⌕</span><span>Find something...</span><kbd>⌘ K</kbd></div>, description: 'Good ideas start here' },
  { number: '04', title: 'Cards', type: 'CONTENT', tone: 'preview-yellow', preview: <div className="demo-mini-card"><span>✳</span><b>A little inspiration</b><i>↗</i></div>, description: 'A home for your content' },
  { number: '05', title: 'Notifications', type: 'FEEDBACK', tone: 'preview-green', preview: <div className="demo-toast"><span>✓</span><div><b>All set!</b><small>Your changes are saved.</small></div></div>, description: 'A friendly little heads-up' },
  { number: '06', title: 'Toggles', type: 'INTERACTION', tone: 'preview-pink', preview: <div className="demo-toggle"><span>Dark mode</span><i /></div>, description: 'On, off, just right' },
]

export default function ComponentsPage() {
  return <div className="inner-page"><div className="page-eyebrow">THE LIBRARY / COMPONENTS</div><div className="page-title-row"><div><h1>Pieces of the <em>picture.</em></h1><p className="page-intro">The building blocks behind the interfaces you love.</p></div><span className="page-ornament">◫</span></div><div className="filter-row"><button className="filter-chip selected">All pieces <span>06</span></button><button className="filter-chip">Interaction</button><button className="filter-chip">Structure</button><button className="filter-chip">Inputs</button><button className="filter-chip">Content</button><span className="sort-label">SORT BY <b>Recently added⌄</b></span></div><div className="component-grid full-grid">{components.map((component) => <ComponentCard key={component.number} {...component} />)}</div></div>
}
