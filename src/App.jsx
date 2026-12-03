import React, { useEffect, useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import DownloadCTA from './components/DownloadCTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { ArrowDownToLine } from 'lucide-react'
import { apkUrl } from './download'
import { translations } from './translations'

function getStoredLanguage() {
  try {
    return localStorage.getItem('landingLanguage') === 'bn' ? 'bn' : 'en'
  } catch (error) {
    console.warn('Unable to read the saved language preference.', error)
    return 'en'
  }
}

function App() {
  const [language, setLanguage] = useState(getStoredLanguage)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.title
    document.querySelector('meta[name="description"]').setAttribute('content', t.description)
    try {
      localStorage.setItem('landingLanguage', language)
    } catch (error) {
      console.warn('Unable to save the language preference.', error)
    }
  }, [language, t])

  return (
    <div className="App" id="top">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top"><img src={`${import.meta.env.BASE_URL}driver-logo.png`} alt="" /><span>{t.brand}<small>{t.partner}</small></span></a>
          <nav className="header-nav" aria-label={t.mainNav}><a href="#features">{t.featuresLink}</a><a href="#how-it-works">{t.howLink}</a><a href="#faq">{t.faqLink}</a></nav>
          <div className="header-actions">
            <label className="language-switcher"><span className="sr-only">{t.language}</span><select value={language} onChange={(event) => setLanguage(event.target.value)}><option value="en" lang="en">English</option><option value="bn" lang="bn">বাংলা</option></select></label>
            <a className="btn header-download" href={apkUrl} download><ArrowDownToLine size={17} /> {t.download}</a>
          </div>
        </div>
      </header>
      <main>
        <Hero t={t} />
        <Features t={t.features} />
        <HowItWorks t={t.steps} />
        <DownloadCTA t={t} />
        <FAQ t={t.faq} />
      </main>
      <Footer t={t} />
    </div>
  )
}

export default App
