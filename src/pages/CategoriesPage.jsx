import { Link } from 'react-router-dom'

const categories = [
  { n: '01', icon: '↗', name: 'Navigation', desc: 'Menus, tabs, breadcrumbs and all the ways around.', count: '12 pieces', className: 'cat-lilac' },
  { n: '02', icon: '✳', name: 'Actions', desc: 'Buttons, toggles and little moments of interaction.', count: '18 pieces', className: 'cat-peach' },
  { n: '03', icon: '⌕', name: 'Inputs', desc: 'Search, forms and fields ready for your next idea.', count: '09 pieces', className: 'cat-blue' },
  { n: '04', icon: '▤', name: 'Content', desc: 'Cards, lists and lovely ways to show what matters.', count: '15 pieces', className: 'cat-yellow' },
  { n: '05', icon: '◷', name: 'Feedback', desc: 'Toasts, alerts and useful little status updates.', count: '08 pieces', className: 'cat-green' },
  { n: '06', icon: '✦', name: 'Overlays', desc: 'Dialogs, drawers and layers with a little magic.', count: '11 pieces', className: 'cat-pink' },
]

export default function CategoriesPage() {
  return <div className="inner-page"><div className="page-eyebrow">THE COLLECTION / 06 CATEGORIES</div><div className="page-title-row"><div><h1>Find your <em>kind of thing.</em></h1><p className="page-intro">Every good interface starts somewhere. Pick a corner to explore.</p></div><span className="page-ornament">✳</span></div><div className="category-grid">{categories.map((item) => <Link className={`category-card ${item.className}`} to="/components" key={item.n}><span className="category-number">{item.n} / CATEGORY</span><span className="category-icon">{item.icon}</span><h2>{item.name}</h2><p>{item.desc}</p><div className="category-bottom"><span>{item.count}</span><span className="category-arrow">↗</span></div></Link>)}</div></div>
}
