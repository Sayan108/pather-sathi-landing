import React from 'react'
import './App.css'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import DownloadCTA from './components/DownloadCTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Hero />
      <Features />
      <HowItWorks />
      <DownloadCTA />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
