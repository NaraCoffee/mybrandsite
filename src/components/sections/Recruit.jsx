import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Recruit() {
  const { t } = useTranslation()
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <h2 id="cta-title">{t('bo.ctaTitle')}</h2>
        <p>{t('bo.ctaDesc')}</p>
        <div className="cta-buttons">
          <a className="pill cta-button" href="#sustainability">{t('bo.ctaProducts')} →</a>
          <a className="pill cta-button" href="#stories">{t('bo.ctaStories')} →</a>
        </div>
      </div>
    </section>
  )
}
