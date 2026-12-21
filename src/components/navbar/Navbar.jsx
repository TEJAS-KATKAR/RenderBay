import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/categories', label: 'Categories' },
  { to: '/components', label: 'Components' },
  { to: '/settings', label: 'Settings' },
]

export default function Navbar() {
  return <header className="site-header">
    <NavLink to="/" className="brand"><span className="brand-mark" />Renderbay</NavLink>
    <nav className="main-nav" aria-label="Main navigation">{links.map(({ to, label, end }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>{label}</NavLink>)}</nav>
  </header>
}
