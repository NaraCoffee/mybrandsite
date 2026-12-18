import React from 'react'
import { useEffect } from 'react'
import Lenis from 'lenis'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Values from './components/sections/Values'
import Sustainability from './components/sections/Sustainability'
import Projects from './components/sections/Projects'
import Recruit from './components/sections/Recruit'
import News from './components/sections/News'
import Footer from './components/layout/Footer'

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.2, autoRaf: true, anchors: { offset: -70 } })
    return () => lenis.destroy()
  }, [])
  return (
    <div className="bo-page">
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Values />
        <Sustainability />
        <Projects />
        <Recruit />
        <News />
      </main>
      <Footer />
    </div>
  )
}

export default App
