import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const base = '/bang-olufsen/'
const images = {
  hero: 'a27d8e494e-Lifestyle_BeolinkSurround_16x9.jpg',
  sound: '14e6da835a-Lifestyle-Beosystem-3000c-Storyheader-s3840x2160px-0046__1_.jpg',
  craft: '5fe6bf86e4-Campaign-Atelier-Craftsmanship-BS2-2025-Digital-Clean-0007-2000x2000px.jpg',
  design: 'f282634601-soundelevated_beosystem9000_lifestyle_202510_06_1x1.webp',
  home: 'b975ab5a16-Beautyshot-Beosystem-3000c-0681-w3840x2160px__1___1_.jpg',
  reloved: 'ad2ebe9827-reloved-grade-campaign_-_092025.webp',
  gift: 'b450871441-gifting_2026_-_beo_grace_-_lifestyle_-_02-4x3.webp',
  speaker: '99625aeea7-private_sale_beosoundA1_lifestyle_41126_01_16x9_01.webp',
  room: '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg',
  wood: 'e504610fd1-est_1925_Craft_Wood_TextImageOverlay_Compact_Desktop.jpg',
  archive: '9b7aad228b-EST_1925_Q2_Timelessness_Recreated_Classics_Hero__2_.jpg',
  atelier: '02-atelier.webp',
}
const heroSlides = [images.hero, images.sound, images.room]

function Hero() {
  const { t } = useTranslation()
  const slides = t('bo.heroSlides', { returnObjects: true })
  const [hero, setHero] = useState(0)
  const [playing, setPlaying] = useState(true)
  const slide = slides[hero]
  return (
    <section className="hero" aria-label="브랜드 소개">
        {heroSlides.map((image, index) => <div key={image} className={index === hero ? 'hero-bg active' : 'hero-bg'} style={{ backgroundImage: `linear-gradient(#0007,#0007), url("${base + image}")` }} />)}
        <div className="container hero-inner"><div className="hero-text" key={hero}><p className="hero-eyebrow">SINCE 1925</p><h1>{slide.title[0]}<br />{slide.title[1]}</h1></div>
          <div className="hero-controls"><div className="hero-controls-left"><span><strong>0{hero + 1}</strong> / 03</span><span className="progress"><span key={hero} className={playing ? 'fill' : 'fill paused'} onAnimationEnd={() => setHero((current) => (current + 1) % heroSlides.length)} /></span><button onClick={() => setPlaying(!playing)} aria-label={playing ? '슬라이드 일시정지' : '슬라이드 재생'}>{playing ? 'Ⅱ' : '▶'}</button><button onClick={() => setHero((hero + 2) % 3)} aria-label="이전 슬라이드">‹</button><button onClick={() => setHero((hero + 1) % 3)} aria-label="다음 슬라이드">›</button></div><a href="#about">SCROLL ↓</a></div>
        </div>
      </section>
  )
}

export default Hero
