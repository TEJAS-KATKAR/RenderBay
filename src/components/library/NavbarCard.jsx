import { useState } from 'react'
import LibraryCard from './LibraryCard'

export default function NavbarCard() {
  const [active, setActive] = useState(0)
  return <LibraryCard number="02" label="NAVBAR" title="Navigation" className="bento-navbar"><nav className="sample-navbar" aria-label="Navigation preview"><span className="sample-brand" aria-hidden="true" /><div>{[0, 1, 2].map((item) => <button key={item} aria-label={`Navigation item ${item + 1}`} className={active === item ? 'current' : ''} onClick={() => setActive(item)}><i /></button>)}</div><span className="sample-menu" aria-hidden="true" /></nav></LibraryCard>
}
