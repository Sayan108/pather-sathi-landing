import { ChevronDown } from 'lucide-react'

const faqs = [
  { question: 'How do I install the driver app?', answer: 'Download the APK on your Android phone and open the downloaded file. Android may ask you to allow installations from your browser. If you have the debug build installed, you may need to uninstall it first because it uses a different signing key. Uninstalling may remove local app data.' },
  { question: 'How do I become a driver partner?', answer: 'Sign in with your phone number, complete driver registration and submit the requested identity and vehicle details for verification.' },
  { question: 'How do I receive ride requests?', answer: 'Once your account is ready, switch your status online in the driver dashboard. The app shows available ride requests with pickup, drop and fare details.' },
  { question: 'How does the wallet work?', answer: 'The driver app shows your wallet balance and transaction history. Platform fees apply, and a minimum wallet balance may be required to go online. Recharge requires KYC verification.' },
  { question: 'How do I start a ride?', answer: 'After arriving at the pickup point, ask the rider for their ride OTP and enter it in the app to start the trip.' },
]

function FAQ() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq-layout">
        <div className="section-heading"><span className="eyebrow">GOOD TO KNOW</span><h2>Questions?<br />We've got you.</h2><p>A few helpful details before you get on the road.</p></div>
        <div className="faq-list">{faqs.map(({ question, answer }) => <details className="faq-item" key={question}><summary>{question}<ChevronDown size={20} /></summary><p>{answer}</p></details>)}</div>
      </div>
    </section>
  )
}

export default FAQ
