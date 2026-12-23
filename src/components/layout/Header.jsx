import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'

const menus = [
  ['about', 'about'],
  ['values', 'values'],
  ['heritage', 'heritage'],
  ['collection', 'sustainability'],
  ['stories', 'stories'],
  ['contact', 'footer'],
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const headerRef = useRef(null)
  useEffect(() => {
    if (!isOpen) return

    const html = document.documentElement
    html.classList.add('menu-open')

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1024) setIsOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      html.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)

    }

  }, [isOpen])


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
  const closeMenu = () => setIsOpen(false)
  const langButtons = (
    <div className="languages">
      <button type="button" className={language.language === 'ko' ? 'active' : ''}
        aria-pressed={language.language === 'ko'} onClick={() => changeLanguage('ko')}>KOR</button>
      <span aria-hidden="true">|</span>
      <button type="button" className={language.language === 'en' ? 'active' : ''}
        aria-pressed={language.language === 'en'} onClick={() => changeLanguage('en')}>ENG</button>
    </div>
  )

  return (
    <>
      <header ref={headerRef} className={scrolled ? 'header scrolled' : 'header'}>
        <div className="container header-inner">
          <div onClick={closeMenu}><Logo /></div>
          <nav className="nav" aria-label={t('bo.menu')}>
            {menus.map(([id, target]) => (
              <a key={id} href={`#${target}`} className={activeId === id ? 'active' : ''}
                onClick={() => setActiveId(id)}>{t(`bo.${id}`)}</a>
            ))}
          </nav>
          <div className="header-right">
            {langButtons}
            <button type="button" className={isOpen ? 'menu-btn open' : 'menu-btn'}
              aria-controls="mobile-menu" aria-expanded={isOpen}
              aria-label={isOpen ? t('bo.closeMenu') : t('bo.openMenu')}
              onClick={() => setIsOpen(prev => !prev)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <nav id="mobile-menu" className={isOpen ? 'm-menu open' : 'm-menu'}
        aria-label={t('bo.menu')} aria-hidden={!isOpen} data-lenis-prevent="">
        <ul className="m-gnb">
          {menus.map(([id, target], index) => (
            <li key={id} style={{ '--i': index }}>
              <a href={`#${target}`} onClick={() => { setActiveId(id); closeMenu() }}>
                {t(`bo.${id}`)}<span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-actions" style={{ '--i': menus.length }}>
          <a className="pill" href="https://stores.bang-olufsen.com/en/search" onClick={closeMenu}>
            {t('bo.findStore')} →
          </a>
          <a className="pill" href="https://support.bang-olufsen.com/hc/en-us" onClick={closeMenu}>
            {t('bo.support')} →
          </a>
        </div>
        <div className="m-bottom">
          {langButtons}
          <small>© 2026 BANG &amp; OLUFSEN</small>
        </div>
      </nav>
    </>
  )
}

export default Header
