import { useState } from 'react'
import LibraryCard from './LibraryCard'

export default function ToggleCard() {
  const [enabled, setEnabled] = useState(true)
  return <LibraryCard number="05" label="TOGGLE" title="Switch" className="bento-toggle"><div className="sample-toggle-row"><button className={`toggle-switch${enabled ? ' enabled' : ''}`} role="switch" aria-checked={enabled} aria-label="Toggle switch preview" onClick={() => setEnabled(!enabled)}><i /></button></div></LibraryCard>
}
