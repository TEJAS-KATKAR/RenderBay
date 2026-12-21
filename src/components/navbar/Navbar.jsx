import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', icon: '⌂', end: true },
  { to: '/categories', label: 'Categories', icon: '▦' },
  { to: '/components', label: 'Components', icon: '◫' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand" aria-label="Renderbay home">
        <span className="brand-mark"><span /></span>
        <span>render<span className="brand-light">bay</span></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(({ to, label, icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-icon" aria-hidden="true">{icon}</span>{label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-actions">
        <span className="version-pill"><i /> v1.0</span>
        <NavLink to="/settings" className={({ isActive }) => `settings-link${isActive ? ' active' : ''}`} aria-label="Settings" title="Settings">⚙</NavLink>
        <a className="github-link" href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">↗</a>
      </div>
    </header>
  )
}
