import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'

const base = '/bang-olufsen/'
const images = {
  hero: 'a27d8e494e-Lifestyle_BeolinkSurround_16x9.jpg',
  sound: '14e6da835a-Lifestyle-Beosystem-3000c-Storyheader-s3840x2160px-0046__1_.jpg',
  room: '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg',
}
const heroSlides = [images.hero, images.sound, images.room]

const DELAY = 5000

function Hero() {
  const { t, i18n } = useTranslation()
  const slides = t('bo.heroSlides', { returnObjects: true })
  const { current: hero, goNext, goPrev } = useLoopSlider(heroSlides.length)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(goNext, DELAY)
    return () => clearInterval(timer)
  }, [playing, hero, goNext])

  const slide = slides[hero]
  return (
    <section className={i18n.language === 'en' ? 'hero english' : 'hero'} aria-label={t('bo.about')}>
      {heroSlides.map((image, index) => (
        <div key={image} className={index === hero ? 'hero-bg active' : 'hero-bg'}
          style={{ backgroundImage: `linear-gradient(#0007,#0007), url("${base + image}")` }} />
      ))}
      <div className="container hero-inner">
        <div className="hero-text" key={hero}>
          <p className="hero-eyebrow">SINCE 1925</p>
          <h1>{slide.title[0]}<br />{slide.title[1]}</h1>
        </div>
        <div className="hero-controls">
          <div className="hero-controls-left">
            <span><strong>{String(hero + 1).padStart(2, '0')}</strong> / {String(slides.length).padStart(2, '0')}</span>
            <span className="progress">
              <span key={hero} className={playing ? 'fill' : 'fill paused'} style={{ animationDuration: DELAY + 'ms' }} />
            </span>
            <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t('bo.pause') : t('bo.play')}>
              {playing ? 'Ⅱ' : '▶'}
            </button>
            <button type="button" onClick={goPrev} aria-label={t('bo.prev')}>‹</button>
            <button type="button" onClick={goNext} aria-label={t('bo.next')}>›</button>
          </div>
          <a href="#about">SCROLL <span>↓</span></a>
        </div>
      </div>
    </section>
  )
}

export default Hero
