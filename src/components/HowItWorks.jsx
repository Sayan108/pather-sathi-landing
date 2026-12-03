import { ArrowDownToLine, BadgeCheck, CircleUserRound, Navigation } from 'lucide-react'

const steps = [
  { icon: ArrowDownToLine, title: 'Download the app', description: 'Download the Android APK and install it on your phone.' },
  { icon: CircleUserRound, title: 'Sign in and register', description: 'Verify your phone number and submit your driver and vehicle details.' },
  { icon: BadgeCheck, title: 'Complete verification', description: 'Submit the required details for verification before going online.' },
  { icon: Navigation, title: 'Go online and drive', description: 'Set your status online, respond to requests and complete rides.' },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">GETTING STARTED</span><h2>Ready when you are.</h2><p>Get set up and take the next step as a Pather Sathi driver partner.</p></div>
        <div className="steps-grid">{steps.map(({ icon: Icon, title, description }, index) => (
          <article className="step-card" key={title}><div className="step-top"><span className="step-icon"><Icon size={22} /></span><span className="step-number">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></article>
        ))}</div>
      </div>
    </section>
  )
}

export default HowItWorks
