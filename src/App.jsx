import React from 'react'
import Header from './components/layout/Header'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Values from './components/sections/Values'
import Sustainability from './components/sections/Sustainability'
import Projects from './components/sections/Projects'
import Recruit from './components/sections/Recruit'

function App() {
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
      </main>
    </div>
  )
}

export default App
