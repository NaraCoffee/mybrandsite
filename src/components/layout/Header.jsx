import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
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
        <a href="#about" className={activeId === 'about' ? 'active' : ''} onClick={() => setActiveId('about')}>{t('bo.about')}</a><a href="#values" className={activeId === 'values' ? 'active' : ''} onClick={() => setActiveId('values')}>{t('bo.values')}</a><a href="#sustainability" className={activeId === 'heritage' ? 'active' : ''} onClick={() => setActiveId('heritage')}>{t('bo.heritage')}</a><a href="#sustainability" className={activeId === 'collection' ? 'active' : ''} onClick={() => setActiveId('collection')}>{t('bo.collection')}</a><a href="#stories" className={activeId === 'stories' ? 'active' : ''} onClick={() => setActiveId('stories')}>{t('bo.stories')}</a><a href="#footer" className={activeId === 'contact' ? 'active' : ''} onClick={() => setActiveId('contact')}>{t('bo.contact')}</a>
      </nav><div className="header-right"><div className="languages"><button type="button" className={language.language === 'ko' ? 'active' : ''} aria-pressed={language.language === 'ko'} onClick={() => changeLanguage('ko')}>KOR</button><span aria-hidden="true">|</span><button type="button" className={language.language === 'en' ? 'active' : ''} aria-pressed={language.language === 'en'} onClick={() => changeLanguage('en')}>ENG</button></div></div>
    </div></header>
  )
}

export default Header
