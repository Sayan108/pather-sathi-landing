import React from 'react'
import './App.css'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import DownloadCTA from './components/DownloadCTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { ArrowDownToLine } from 'lucide-react'
import { apkUrl } from './download'

function App() {
  return (
    <div className="App" id="top">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top"><img src={`${import.meta.env.BASE_URL}driver-logo.png`} alt="" /><span>Pather Sathi<small>DRIVER PARTNER</small></span></a>
          <nav className="header-nav" aria-label="Main navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
          <a className="btn header-download" href={apkUrl} download><ArrowDownToLine size={17} /> Download APK</a>
        </div>
      </header>
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <DownloadCTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
