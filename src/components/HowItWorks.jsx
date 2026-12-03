import { ArrowDownToLine, BadgeCheck, CircleUserRound, Navigation } from 'lucide-react'

const icons = [ArrowDownToLine, CircleUserRound, BadgeCheck, Navigation]

function HowItWorks({ t }) {
  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">{t.eyebrow}</span><h2>{t.heading}</h2><p>{t.description}</p></div>
        <div className="steps-grid">{t.items.map(({ title, description }, index) => {
          const Icon = icons[index]
          return <article className="step-card" key={index}><div className="step-top"><span className="step-icon"><Icon size={22} /></span><span className="step-number">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>
        })}</div>
      </div>
    </section>
  )
}

export default HowItWorks
