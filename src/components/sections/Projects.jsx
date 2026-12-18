import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'

const stories = [
  { image: '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg' },
  { image: 'e504610fd1-est_1925_Craft_Wood_TextImageOverlay_Compact_Desktop.jpg' },
]

export default function Projects() {
  const { t } = useTranslation()
  const items = t('bo.storiesItems', { returnObjects: true })

  return (
    <section className="section stories" id="stories">
      <div className="container">
        <SectionTitle eyebrow="BRAND STORIES" title={t('bo.storiesTitle')} link={t('bo.storiesMore')} href="#stories" />
        {stories.map((story, index) => (
          <div className={index % 2 ? 'story-row reverse' : 'story-row'} key={story.image}>
            <div className="story-image">
              <img src={`/bang-olufsen/${story.image}`} alt={items[index].alt} />
              <strong>{items[index].imageTitle}</strong>
            </div>
            <div className="story-copy">
              <h3>{items[index].title}</h3>
              <p>{items[index].desc}</p>
              <Button href="#news" className="story-detail">{t('bo.storiesDetail')} →</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
