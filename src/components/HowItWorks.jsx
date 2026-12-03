import React from 'react'
import './HowItWorks.css'

function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Sign Up',
      description: 'Create your account and complete the verification process in minutes.'
    },
    {
      number: '2',
      title: 'Get Approved',
      description: 'Submit required documents. Our team reviews and approves within 24-48 hours.'
    },
    {
      number: '3',
      title: 'Start Driving',
      description: 'Activate the driver app and start accepting rides in your area.'
    },
    {
      number: '4',
      title: 'Earn Money',
      description: 'Complete rides and earn. Withdraw your earnings weekly to your bank.'
    }
  ]

  return (
    <section className="how-it-works">
      <div className="container">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Get started with Pather Sathi in 4 simple steps</p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
