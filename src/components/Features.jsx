import { BellRing, MapPin, Navigation, ShieldCheck, Wallet, ChartNoAxesCombined } from 'lucide-react'

const icons = [Navigation, BellRing, MapPin, Wallet, ChartNoAxesCombined, ShieldCheck]

function Features({ t }) {
  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">{t.eyebrow}</span><h2>{t.heading}</h2><p>{t.description}</p></div>
        <div className="feature-grid">{t.items.map(({ title, description }, index) => {
          const Icon = icons[index]
          return <article className="feature-card" key={index}><div className="feature-icon"><Icon size={24} /></div><h3>{title}</h3><p>{description}</p></article>
        })}</div>
      </div>
    </section>
  )
}

export default Features
