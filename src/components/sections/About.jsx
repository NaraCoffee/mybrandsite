import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'

function CountUp({ end, start, delay, suffix = '' }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let step = 0
    let timer
    const wait = setTimeout(() => {
      timer = setInterval(() => {
        step += 1
        setCount(Math.round(end * step / 50))
        if (step === 50) clearInterval(timer)
      }, 30)
    }, delay)
    return () => { clearTimeout(wait); clearInterval(timer) }
  }, [start, end, delay])
  return <strong>{count}{suffix}</strong>
}

function About() {
  const { t, i18n } = useTranslation()
  const [statsRef, inView] = useInView(0.5)
  return (
    <section id="about" className="about section"><div className="container"><div className="about-top"><div><SectionTitle eyebrow="ABOUT US" title={<>{t('bo.title1')} <br />{t('bo.title2')}</>} /><a className="pill" href="#stories">{t('bo.button')} →</a></div><div className="about-copy"><p>{t('bo.desc1')}<br />{t('bo.desc2')}</p><p>{t('bo.desc3')}<br />{t('bo.desc4')}</p></div></div><div className={inView ? 'stats in-view' : 'stats'} ref={statsRef}>{[[100, '', 'years', 'history'], [450, '+', 'storesUnit', 'stores'], [70, '+', 'countriesUnit', 'markets'], [1925, '', i18n.language === 'en' ? null : 'years', 'founded']].map(([n, suffix, unit, label], index) => <div className="stat" key={label} style={{ '--delay': `${index * 400}ms` }}><p><CountUp end={n} suffix={suffix} start={inView} delay={index * 400} /> {unit && t(`bo.${unit}`)}</p><span>{t(`bo.${label}`)}</span></div>)}</div></div></section>
  )
}

export default About
