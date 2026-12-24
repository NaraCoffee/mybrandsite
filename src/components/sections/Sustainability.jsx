import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'
import useInView from '../../hooks/useInView'

const slides = [
  { image: 'ad2ebe9827-reloved-grade-campaign_-_092025.webp' },
  { image: 'b450871441-gifting_2026_-_beo_grace_-_lifestyle_-_02-4x3.webp' },
  { image: '99625aeea7-private_sale_beosoundA1_lifestyle_41126_01_16x9_01.webp' },
  { image: 'b975ab5a16-Beautyshot-Beosystem-3000c-0681-w3840x2160px__1___1_.jpg' },
  { image: '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg' },
  { image: '5fe6bf86e4-Campaign-Atelier-Craftsmanship-BS2-2025-Digital-Clean-0007-2000x2000px.jpg' },
]
const track = [...slides, ...slides]
const DELAY = 4000

export default function Sustainability() {
  const { t } = useTranslation()
  const titles = t('bo.sustainItems', { returnObjects: true })
  const { current, setCurrent, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const [sliderRef, inView] = useInView(0.4, false)

  const [startX, setStartX] = useState(null)

  const onPointerDown = (e) => setStartX(e.clientX)
  const onPointerUp = (e) => {
    if (startX === null) return
    const diff = e.clientX - startX
    setStartX(null)
    if (diff < -50) goNext()
    if (diff > 50) goPrev()
  }

  useEffect(() => {
    setCurrent(1)
  }, [setCurrent])

  const goTo = (index) => {
    const other = index + slides.length
    const near = Math.abs(getOffset(index)) <= Math.abs(getOffset(other)) ? index : other
    setCurrent(near)
  }

  useEffect(() => {
    if (!isPlaying || !inView || startX !== null) return
    const timer = setInterval(goPrev, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, inView, current, goPrev, startX])

  return (
    <section className="section sustainability" id="sustainability">
      <div className="container">
        <SectionTitle eyebrow="SUSTAINABILITY" title={<>
          <span className="sustain-desktop-title">{t('bo.sustainTitle')}</span>
          <span className="sustain-mobile-title">{t('bo.sustainMobileTitle')}</span>
        </>} />
      </div>
      <div ref={sliderRef} className="sustain-slider" aria-label={t('bo.sustainTitle')}>
        <ul className="sustain-slides"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => setStartX(null)}
          onPointerLeave={() => setStartX(null)}>
          {track.map((slide, index) => {
            const offset = getOffset(index)
            return (
              <li key={index} className={offset === 0 ? 'sustain-slide active' : 'sustain-slide'}
                style={{ '--offset': offset, transition: Math.abs(offset) > 2 ? 'none' : undefined }}
                aria-hidden={offset !== 0}>
                <img draggable={false} src={`/bang-olufsen/${slide.image}`} alt={titles[index % slides.length]} />
              </li>
            )
          })}
        </ul>
        <div className="sustain-controls">
          <button type="button" className="sustain-nav previous" onClick={goPrev} aria-label={t('bo.prev')}>←</button>
          <button type="button" className="sustain-nav next" onClick={goNext} aria-label={t('bo.next')}>→</button>
          <div className="sustain-pagination">
            {slides.map((slide, index) => (
              <button key={slide.image} type="button" className={index === current % slides.length ? 'dot active' : 'dot'}
                onClick={() => goTo(index)} aria-label={t('bo.sustainGoTo', { num: index + 1 })}
                aria-current={index === current % slides.length ? 'true' : undefined} />
            ))}
            <button type="button" className="sustain-pause" onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? t('bo.pause') : t('bo.play')}>{isPlaying ? 'Ⅱ' : '▶'}</button>
          </div>
        </div>
      </div>
    </section>
  )
}
