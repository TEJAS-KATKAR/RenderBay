import { Link } from 'react-router-dom'

export default function HeroBanner() {
  return <section className="hero hero-compact">
    <div className="hero-copy">
      <div className="eyebrow"><span className="sparkle">✳</span> THE INTERFACE PLAYGROUND <span className="eyebrow-line" /></div>
      <h1>Interfaces, <em>in orbit.</em></h1>
      <p className="hero-description">A hands-on library of UI building blocks. Explore the details, try each element, and find a starting point for what you’re making.</p>
      <div className="hero-actions"><Link to="/components" className="button button-primary">Explore the library <span>↗</span></Link><span className="hero-caption"><i /> 05 interactive starters</span></div>
    </div>
    <div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-core"><span>R</span><i>UI / 001</i></div><div className="hero-satellite sat-a">BUTTONS <b>01</b></div><div className="hero-satellite sat-b">INPUTS <b>03</b></div><div className="hero-satellite sat-c">NAVIGATION <b>02</b></div><div className="orbit-cross">+</div></div>
  </section>
}
