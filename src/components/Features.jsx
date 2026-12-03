import React from 'react'
import './Features.css'

function Features() {
  const features = [
    {
      icon: '💰',
      title: 'Flexible Earnings',
      description: 'Set your own hours and earn as much as you want. Weekly payouts to your bank account.'
    },
    {
      icon: '📱',
      title: 'Easy-to-Use App',
      description: 'Simple, intuitive interface designed for drivers. Real-time GPS navigation and updates.'
    },
    {
      icon: '🛡️',
      title: 'Safety First',
      description: 'Built-in safety features and 24/7 support team to assist you whenever needed.'
    },
    {
      icon: '⭐',
      title: 'High Ratings',
      description: 'Transparent rating system. Build your reputation and earn bonuses for excellent service.'
    },
    {
      icon: '🚗',
      title: 'Vehicle Support',
      description: 'Drive your own car or choose from our partner vehicle program with affordable rates.'
    },
    {
      icon: '📊',
      title: 'Real-Time Analytics',
      description: 'Track your earnings, trips, and performance metrics in real-time dashboard.'
    }
  ]

  return (
    <section id="features" className="features bg-light">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose Pather Sathi?</h2>
          <p>Everything you need to succeed as a driver partner</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
