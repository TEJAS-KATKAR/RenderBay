import { useState } from 'react'
import ButtonCard from '../components/library/ButtonCard'
import NavbarCard from '../components/library/NavbarCard'
import SearchboxCard from '../components/library/SearchboxCard'
import FeatureCard from '../components/library/FeatureCard'
import ToggleCard from '../components/library/ToggleCard'

const categories = [
  { name: 'Button', component: ButtonCard },
  { name: 'Navbar', component: NavbarCard },
  { name: 'Search', component: SearchboxCard },
  { name: 'Card', component: FeatureCard },
  { name: 'Toggle', component: ToggleCard },
]

export default function CategoriesPage() {
  const [selected, setSelected] = useState('All')
  const visible = selected === 'All' ? categories : categories.filter(({ name }) => name === selected)

  return <section className="inner-page category-page">
    <div className="category-header"><div className="page-eyebrow">COMPONENT LIBRARY</div><h1>Browse <em>components</em></h1></div>
    <div className="category-filters" role="group" aria-label="Filter components">{['All', ...categories.map(({ name }) => name)].map((name) => <button key={name} type="button" className={`filter-chip${selected === name ? ' selected' : ''}`} aria-pressed={selected === name} onClick={() => setSelected(name)}>{name}</button>)}</div>
    <div className="filtered-grid">{visible.map(({ name, component: Card }) => <Card key={name} />)}</div>
  </section>
}
