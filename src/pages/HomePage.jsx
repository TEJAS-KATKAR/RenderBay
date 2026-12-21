import HeroBanner from '../components/hero-banner/HeroBanner'
import ButtonCard from '../components/library/ButtonCard'
import NavbarCard from '../components/library/NavbarCard'
import SearchboxCard from '../components/library/SearchboxCard'
import FeatureCard from '../components/library/FeatureCard'
import ToggleCard from '../components/library/ToggleCard'

export default function HomePage() {
  return <>
    <HeroBanner />
    <section className="library-section bento-section">
      <div className="section-heading"><div><div className="eyebrow section-eyebrow">THE INTERFACE TOOLKIT / 05 STARTERS</div><h2>Pieces to play <em>with.</em></h2></div><span className="section-index">01 — 05</span></div>
      <div className="bento-grid"><ButtonCard /><NavbarCard /><SearchboxCard /><FeatureCard /><ToggleCard /></div>
    </section>
  </>
}
