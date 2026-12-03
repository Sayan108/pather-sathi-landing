import { ArrowDownToLine } from 'lucide-react'
import { apkUrl } from '../download'

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div><a className="brand footer-brand" href="#top"><img src={`${import.meta.env.BASE_URL}driver-logo.png`} alt="" /><span>Pather Sathi<small>DRIVER PARTNER</small></span></a><p>Your companion for the road ahead.</p></div>
        <nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a><a href={apkUrl} download><ArrowDownToLine size={16} /> Download APK</a></nav>
      </div>
      <div className="container footer-bottom">&copy; {new Date().getFullYear()} Pather Sathi. All rights reserved.</div>
    </footer>
  )
}

export default Footer
