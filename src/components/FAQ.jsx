import React, { useState } from 'react'
import './FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'How much can I earn as a Pather Sathi driver?',
      answer: 'Your earnings depend on the number of rides you complete, trip distance, and demand in your area. Most drivers earn between $15-30 per hour. You receive 100% of the ride fare minus the platform fee.'
    },
    {
      question: 'What documents do I need to sign up?',
      answer: 'You\'ll need: Valid driver\'s license, vehicle registration, insurance proof, and a government-issued ID. All documents must be clear and valid.'
    },
    {
      question: 'How often do I get paid?',
      answer: 'We offer weekly payouts every Monday directly to your bank account. You can also check your earnings in real-time in the app.'
    },
    {
      question: 'Can I drive my own car?',
      answer: 'Yes! You can drive your own vehicle as long as it meets our requirements: clean title, good condition, and valid insurance. We also offer vehicle rental programs if needed.'
    },
    {
      question: 'Is there a minimum number of rides I need to complete?',
      answer: 'No, there\'s no minimum requirement. Drive as much or as little as you want. We recommend completing at least 5 rides in your first week to build your rating.'
    },
    {
      question: 'What if I have an issue or accident?',
      answer: 'Our 24/7 support team is always available to help. Report issues through the app and we\'ll assist you immediately. We also have insurance coverage for all rides.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faq bg-light">
      <div className="container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to common questions about driving with Pather Sathi</p>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
