import { useState } from 'react'
import LibraryCard from './LibraryCard'

export default function FeatureCard() {
  const [selected, setSelected] = useState(false)
  return <LibraryCard number="04" label="CARD" title="Content card" className="bento-feature"><button className={`sample-feature${selected ? ' selected' : ''}`} aria-label="Select content card preview" aria-pressed={selected} onClick={() => setSelected(!selected)}><span /><i /><i /><b /></button></LibraryCard>
}
