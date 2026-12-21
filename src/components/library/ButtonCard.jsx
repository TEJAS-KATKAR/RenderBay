import { useState } from 'react'
import LibraryCard from './LibraryCard'

export default function ButtonCard() {
  const [pressed, setPressed] = useState(false)
  return <LibraryCard number="01" label="BUTTON" title="Button" className="bento-button"><button className={`sample-button${pressed ? ' is-pressed' : ''}`} aria-pressed={pressed} onClick={() => setPressed(!pressed)}>Button</button></LibraryCard>
}
