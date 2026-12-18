import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'

const stories = [
  { image: '27d528500c-Lifestyle-Beosound-Level-Evergreen-0016-s3840x2160px.jpg' },
  { image: 'e504610fd1-est_1925_Craft_Wood_TextImageOverlay_Compact_Desktop.jpg' },
]

function StoryRow({ story, item, reverse, buttonText }) {
  const [ref, inView] = useInView(0.3)
  const rowClass = ['story-row', reverse && 'reverse', inView && 'in-view'].filter(Boolean).join(' ')
  const descList = Array.isArray(item.desc) ? item.desc : [item.desc]
  return (
    <div ref={ref} className={rowClass}>
      <div className="story-image story-reveal fade" style={{ '--delay': '0.9s' }}>
        <img src={`/bang-olufsen/${story.image}`} alt={item.alt} />
        <strong>{item.imageTitle}</strong>
      </div>
      <div className="story-copy">
        <h3 className="story-reveal">{item.title}</h3>
        <div className="story-desc">{descList.map((line, index) => <p key={index} className="story-reveal" style={{ '--delay': `${0.3 + index * 0.1}s` }}>{line}</p>)}</div>
        <div className="story-reveal" style={{ '--delay': '0.6s' }}><Button href="#news" className="story-detail">{buttonText} →</Button></div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { t } = useTranslation()
  const items = t('bo.storiesItems', { returnObjects: true })

  return (
    <section className="section stories" id="stories">
      <div className="container">
        <SectionTitle eyebrow="BRAND STORIES" title={t('bo.storiesTitle')} link={t('bo.storiesMore')} href="#stories" />
        {stories.map((story, index) => (
          <StoryRow key={story.image} story={story} item={items[index]} reverse={index % 2 === 1} buttonText={t('bo.storiesDetail')} />
        ))}
      </div>
    </section>
  )
}
