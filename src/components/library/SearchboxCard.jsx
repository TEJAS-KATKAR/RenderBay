import { useState } from 'react'
import LibraryCard from './LibraryCard'

export default function SearchboxCard() {
  const [query, setQuery] = useState('')
  return <LibraryCard number="03" label="SEARCH" title="Search field" className="bento-search"><label className="sample-search"><span aria-hidden="true" /><input aria-label="Search field preview" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} /></label></LibraryCard>
}
