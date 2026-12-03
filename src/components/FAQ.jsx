import { ChevronDown } from 'lucide-react'

function FAQ({ t }) {
  return (
    <section id="faq" className="section faq">
      <div className="container faq-layout">
        <div className="section-heading"><span className="eyebrow">{t.eyebrow}</span><h2>{t.heading}<br />{t.headingEnd}</h2><p>{t.description}</p></div>
        <div className="faq-list">{t.items.map(({ question, answer }, index) => <details className="faq-item" key={index}><summary>{question}<ChevronDown size={20} /></summary><p>{answer}</p></details>)}</div>
      </div>
    </section>
  )
}

export default FAQ
