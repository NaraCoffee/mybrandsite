import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
    
const cards = [
  { image: '14e6da835a-Lifestyle-Beosystem-3000c-Storyheader-s3840x2160px-0046__1_.jpg', label: 'Sound' },
  { image: '5fe6bf86e4-Campaign-Atelier-Craftsmanship-BS2-2025-Digital-Clean-0007-2000x2000px.jpg', label: 'Craftsmanship' },
  { image: 'f282634601-soundelevated_beosystem9000_lifestyle_202510_06_1x1.webp', label: 'Design' },
  { image: 'a27d8e494e-Lifestyle_BeolinkSurround_16x9.jpg', label: 'Home Audio' },
  { image: 'ad2ebe9827-reloved-grade-campaign_-_092025.webp', label: 'Reloved' },
]

export default function Values() {
  const { t } = useTranslation()
  const texts = t('bo.valueItems', { returnObjects: true })
  const [active, setActive] = useState(1)
  return (
    <section id="values" className="values section">
      <div className="container">
        <SectionTitle eyebrow="CORE VALUES" title={t('bo.values')} link={t('bo.collectionLink')} href="#sustainability" />
        <ul className="value-list">
          {cards.map((card, index) => (
            <li key={card.label} className={active === index ? 'value-card active' : 'value-card'}
              style={{ backgroundImage: `url("/bang-olufsen/${card.image}")` }}
              onMouseEnter={() => setActive(index)}>
              <span className="value-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="value-text"><small>{card.label}</small><strong>{texts[index].name}</strong>
                <span className="value-desc">{texts[index].desc}</span>
              </span>
              <button type="button" className="value-button" aria-label={texts[index].name}
                aria-expanded={active === index} onClick={() => setActive(index)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
