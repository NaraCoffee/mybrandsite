import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  useEffect(() => {
    const headerHeight = headerRef.current.offsetHeight
    const update = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerHeight : 0
      setScrolled(window.scrollY > heroBottom)
    }
    update()
    window.addEventListener('scroll', update)
    return () => window.removeEventListener('scroll', update)
  }, [])
  const { t, i18n: language } = useTranslation()
  const changeLanguage = (lang) => {
    if (language.language === lang) return
    document.documentElement.classList.add('lang-fade')
    setTimeout(() => {
      language.changeLanguage(lang)
      localStorage.setItem('lang', lang)
      document.documentElement.lang = lang
      document.documentElement.classList.remove('lang-fade')
    }, 250)
  }
  return (
    <header ref={headerRef} className={scrolled ? 'header scrolled' : 'header'}><div className="container header-inner">
      <Logo />
      <nav className="nav" aria-label="주 메뉴">
        <a href="#about">{t('bo.about')}</a><a href="#values">{t('bo.values')}</a><a href="#sustainability">{t('bo.heritage')}</a><a href="#sustainability">{t('bo.collection')}</a><a href="#stories">{t('bo.stories')}</a><a href="#footer">{t('bo.contact')}</a>
      </nav><div className="header-right"><div className="languages"><button type="button" className={language.language === 'ko' ? 'active' : ''} aria-pressed={language.language === 'ko'} onClick={() => changeLanguage('ko')}>KOR</button><span aria-hidden="true">|</span><button type="button" className={language.language === 'en' ? 'active' : ''} aria-pressed={language.language === 'en'} onClick={() => changeLanguage('en')}>ENG</button></div></div>
    </div></header>
  )
}

export default Header
