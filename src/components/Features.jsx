import { BellRing, MapPin, Navigation, ShieldCheck, Wallet, ChartNoAxesCombined } from 'lucide-react'

const features = [
  { icon: Navigation, title: 'Drive on your terms', description: 'Switch your availability online or offline from your driver dashboard.' },
  { icon: BellRing, title: 'Ride requests', description: 'See pickup, drop and fare details when a new ride request arrives.' },
  { icon: MapPin, title: 'From pickup to drop', description: 'Follow the ride through pickup, OTP verification and completion.' },
  { icon: Wallet, title: 'Your wallet, in view', description: 'Check your wallet balance, recharge status and transaction history.' },
  { icon: ChartNoAxesCombined, title: 'Track your progress', description: 'See completed rides and total net earnings on your dashboard.' },
  { icon: ShieldCheck, title: 'Verify before you ride', description: 'Confirm the rider’s OTP before starting a trip.' },
]

function Features() {
  return (
    <section id="features" className="section features">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">YOUR DRIVER TOOLKIT</span><h2>Everything for the road ahead.</h2><p>Simple tools to help you manage your day, from your first request to your last ride.</p></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, description }) => (
          <article className="feature-card" key={title}><div className="feature-icon"><Icon size={24} /></div><h3>{title}</h3><p>{description}</p></article>
        ))}</div>
      </div>
    </section>
  )
}

export default Features
