import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import i18n from './i18n'
import useInView from './hooks/useInView'

i18n.addResourceBundle('ko', 'translation', { bo: { about: '브랜드 소개', values: '핵심 가치', heritage: '헤리티지', collection: '컬렉션', stories: '스토리', contact: '문의', hero1: '100년의 사운드,', hero2: '시대를 초월한 디자인', title1: '1925년부터 이어 온', title2: '사운드 혁신의 기준', button: '브랜드 스토리', desc1: '1925년 덴마크 스트루에르에서 탄생한 뱅앤올룹슨은', desc2: '음향 공학과 장인 정신, 디자인을 결합해 왔습니다.', desc3: '세기가 흘러도 원칙은 같습니다.', desc4: '소리를 시대를 초월한 예술로 완성합니다.', years: '년', storesUnit: '곳', countriesUnit: '개국', history: '브랜드 역사', stores: '전 세계 공식 매장', markets: '글로벌 마켓', founded: '덴마크 설립', pause: '슬라이드 일시정지', play: '슬라이드 재생', prev: '이전 슬라이드', next: '다음 슬라이드', menu: '메뉴' } }, true, true)
i18n.addResourceBundle('en', 'translation', { bo: { about: 'About', values: 'Core Values', heritage: 'Heritage', collection: 'Collection', stories: 'Stories', contact: 'Contact', hero1: 'A century of sound,', hero2: 'design beyond time', title1: 'Since 1925,', title2: 'a standard in sound innovation', button: 'Brand story', desc1: 'Founded in Struer, Denmark in 1925, Bang & Olufsen', desc2: 'brings together acoustic engineering, craftsmanship and design.', desc3: 'Our principles remain unchanged through the years.', desc4: 'We make sound an art that transcends time.', years: 'years', storesUnit: '', countriesUnit: 'countries', history: 'Years of heritage', stores: 'Official stores worldwide', markets: 'Global markets', founded: 'Founded in Denmark', pause: 'Pause slideshow', play: 'Play slideshow', prev: 'Previous slide', next: 'Next slide', menu: 'Menu' } }, true, true)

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
function SectionHeading({ eyebrow, title, link, href }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{link && <a className="text-link" href={href}>{link} →</a>}</div>
}
function App() {
  const { t, i18n: language } = useTranslation()
  const [statsRef, inView] = useInView(0.5)
  const [hero, setHero] = useState(0)
  const [playing, setPlaying] = useState(true)
  const changeLanguage = (lang) => {
    if (language.language === lang) return
    language.changeLanguage(lang)
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }
  return <div className="bo-page">
    <header className="header"><div className="container header-inner">
      <a className="logo" href="#top">BANG &amp; OLUFSEN</a>
      <nav className="nav" aria-label="주 메뉴">
        <a href="#about">{t('bo.about')}</a><a href="#values">{t('bo.values')}</a><a href="#sustainability">{t('bo.heritage')}</a><a href="#sustainability">{t('bo.collection')}</a><a href="#stories">{t('bo.stories')}</a><a href="#footer">{t('bo.contact')}</a>
      </nav><div className="header-right"><div className="languages"><button type="button" className={language.language === 'ko' ? 'active' : ''} aria-pressed={language.language === 'ko'} onClick={() => changeLanguage('ko')}>KOR</button><span aria-hidden="true">|</span><button type="button" className={language.language === 'en' ? 'active' : ''} aria-pressed={language.language === 'en'} onClick={() => changeLanguage('en')}>ENG</button></div></div>
    </div></header>
    <main id="top">
      <section className="hero" aria-label="브랜드 소개">
        {heroSlides.map((image, index) => <div key={image} className={index === hero ? 'hero-bg active' : 'hero-bg'} style={{ backgroundImage: `linear-gradient(#0007,#0007), url("${base + image}")` }} />)}
        <div className="container hero-inner"><div className="hero-text" key={hero}><p className="hero-eyebrow">SINCE 1925</p><h1>{t('bo.hero1')}<br />{t('bo.hero2')}</h1></div>
          <div className="hero-controls"><div className="hero-controls-left"><span><strong>0{hero + 1}</strong> / 03</span><span className="progress"><span key={hero} className={playing ? 'fill' : 'fill paused'} onAnimationEnd={() => setHero((current) => (current + 1) % heroSlides.length)} /></span><button onClick={() => setPlaying(!playing)} aria-label={playing ? '슬라이드 일시정지' : '슬라이드 재생'}>{playing ? 'Ⅱ' : '▶'}</button><button onClick={() => setHero((hero + 2) % 3)} aria-label="이전 슬라이드">‹</button><button onClick={() => setHero((hero + 1) % 3)} aria-label="다음 슬라이드">›</button></div><a href="#about">SCROLL ↓</a></div>
        </div>
      </section>
      <section id="about" className="about section"><div className="container"><div className="about-top"><div><SectionHeading eyebrow="ABOUT US" title={<>{t('bo.title1')}<br />{t('bo.title2')}</>} /><a className="pill" href="#stories">{t('bo.button')} →</a></div><div className="about-copy"><p>{t('bo.desc1')}<br />{t('bo.desc2')}</p><p>{t('bo.desc3')}<br />{t('bo.desc4')}</p></div></div><div className={inView ? 'stats in-view' : 'stats'} ref={statsRef}>{[[100, '', 'years', 'history'], [450, '+', 'storesUnit', 'stores'], [70, '+', 'countriesUnit', 'markets'], [1925, '', 'years', 'founded']].map(([n, suffix, unit, label], index) => <div className="stat" key={label} style={{ '--delay': `${index * 400}ms` }}><p><CountUp end={n} suffix={suffix} start={inView} delay={index * 400} /> {t(`bo.${unit}`)}</p><span>{t(`bo.${label}`)}</span></div>)}</div></div></section>
    </main>
  </div>
}
export default App
