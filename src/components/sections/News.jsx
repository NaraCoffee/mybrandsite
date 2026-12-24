import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'

const cards = [
  '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg',
  'b975ab5a16-Beautyshot-Beosystem-3000c-0681-w3840x2160px__1___1_.jpg',
  '9b7aad228b-EST_1925_Q2_Timelessness_Recreated_Classics_Hero__2_.jpg',
  'e504610fd1-est_1925_Craft_Wood_TextImageOverlay_Compact_Desktop.jpg',
  '14e6da835a-Lifestyle-Beosystem-3000c-Storyheader-s3840x2160px-0046__1_.jpg',
  '5fe6bf86e4-Campaign-Atelier-Craftsmanship-BS2-2025-Digital-Clean-0007-2000x2000px.jpg',
  'f282634601-soundelevated_beosystem9000_lifestyle_202510_06_1x1.webp',
]
const track = [...cards, ...cards]

export default function News() {
  const { t, i18n } = useTranslation()
  const { goNext, goPrev, getOffset, current } = useLoopSlider(track.length)
  const progress = ((current % cards.length) + 1) / cards.length * 100
  const startX = useRef(0)

  const onPointerDown = (e) => { startX.current = e.clientX }
  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current
    if (diff < -50) goNext()
    if (diff > 50) goPrev()
  }

  const labels = t('bo.journalItems', { returnObjects: true })
  return (
    <section className={i18n.language === 'en' ? 'section journal english' : 'section journal'} id="news">
      <div className="container">
        <SectionTitle eyebrow="JOURNAL & ARCHIVE" title={t('bo.journalTitle')} link={t('bo.storiesMore')} href="#stories" />
        <div className="journal-viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <ul className="journal-cards">
            {track.map((image, index) => {
              const offset = getOffset(index)
              return (
                <li key={index}
                  className={offset >= 0 && offset < 4 ? 'visible' : ''}
                  style={{
                    backgroundImage: `url("/bang-olufsen/${image}")`,
                    '--offset': offset,
                    '--shift': offset - index,
                    transition: offset < -2 || offset > 5 ? 'none' : undefined,
                  }}
                  aria-hidden={offset < 0 || offset > 3}>
                  <h3>{labels[index % cards.length]}</h3>
                </li>
              )
            })}
          </ul>
          <div className="journal-arrows">
            <button type="button" onClick={goPrev} aria-label={t('bo.prev')}>←</button>
            <button type="button" onClick={goNext} aria-label={t('bo.next')}>→</button>
          </div>
        </div>
        <div className="journal-progress">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  )
}
