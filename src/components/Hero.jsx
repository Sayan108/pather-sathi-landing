import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Welcome to Pather Sathi</h1>
            <p className="hero-subtitle">Your trusted ride-sharing platform. Drive on your own terms, earn on your schedule.</p>
            <div className="hero-cta">
              <a href="https://play.google.com/store/apps/details?id=com.pathersathi.driver" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                📱 Download Driver App
              </a>
              <a href="#features" className="btn btn-outline">Learn More</a>
            </div>
            <div className="hero-badges">
              <span className="badge">✓ 10,000+ Active Drivers</span>
              <span className="badge">✓ 50,000+ Completed Rides</span>
              <span className="badge">✓ Available 24/7</span>
            </div>
          </div>
          <div className="hero-image">
            <div className="phone-mockup">
              <div className="phone-screen">
                <img src="https://via.placeholder.com/300x600/0066cc/ffffff?text=Pather+Sathi+App" alt="App Preview" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
