import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'

export default function Footer() {
  const [showTop, setShowTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()
  useEffect(() => {
    const header = document.querySelector('header')
    const headerH = header ? header.offsetHeight : 0

    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerH : 0
      setShowTop(window.scrollY > heroBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <footer className="bo-footer" id="footer">
      <div className="container">
        <div className="bo-footer-top">
          <Logo />
          <div className={isOpen ? 'bo-global open' : 'bo-global'}>
            <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>GLOBAL SITE <span className="bo-global-arrow" aria-hidden="true" /></button>
            {isOpen && <ul><li><a href="https://www.bang-olufsen.com/">Bang &amp; Olufsen</a></li></ul>}
          </div>
        </div>
        <div className="bo-footer-bottom">
          <address>{t('bo.footerAddress')}<br />T. 02-518-1380 · E. info@bang-olufsen.co.kr</address>
          <div className="bo-footer-policy"><a href="https://www.bang-olufsen.com/ko/kr/legal/privacy-policy">{t('bo.privacy')}</a><a href="https://www.bang-olufsen.com/ko/kr/legal/terms-of-use">{t('bo.terms')}</a></div>
        </div>
        <p className="bo-footer-copy">© 2026 BANG &amp; OLUFSEN. All rights reserved.</p>
      </div>
      <a href="#top" className={showTop ? 'bo-top show' : 'bo-top'} onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>TOP</a>
    </footer>
  )
}
