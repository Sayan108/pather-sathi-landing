import { ArrowDownToLine, ArrowRight, Bell, Navigation, Wallet } from 'lucide-react'
import { apkUrl } from '../download'

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> MADE FOR DRIVER PARTNERS</div>
          <h1>Your journey.<br /><span>Your way.</span></h1>
          <p>Meet your driving companion. Go online, discover ride requests, and keep track of your earnings, all in one place.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={apkUrl} download><ArrowDownToLine size={19} /> Download driver APK</a>
            <a className="text-link" href="#how-it-works">See how it works <ArrowRight size={17} /></a>
          </div>
          <p className="download-note">Android 7.0 or later &middot; Signed APK</p>
          <div className="hero-points">
            <div><span className="point-icon"><Navigation size={19} /></span><span><strong>Go online</strong><small>When you're ready</small></span></div>
            <div><span className="point-icon green"><Wallet size={19} /></span><span><strong>Stay informed</strong><small>See your wallet</small></span></div>
          </div>
        </div>
        <div className="preview-wrap" aria-label="Illustration of the driver dashboard">
          <div className="preview-halo" />
          <div className="phone">
            <div className="phone-top"><span>9:41</span><div className="phone-camera" /><span>4G</span></div>
            <div className="phone-header">
              <span className="phone-nav"><Navigation size={20} /></span>
              <div><strong>Hi, Driver!</strong><small>On duty</small></div>
              <span className="online-label"><span className="status-dot" /> Online</span>
            </div>
            <div className="wallet-card">
              <div className="wallet-top"><span><Wallet size={20} /></span><small>My wallet</small></div>
              <div className="wallet-columns"><div><small>Wallet balance</small><strong>₹ --</strong></div><div><small>Total rides</small><strong>--</strong></div></div>
              <div className="wallet-earnings"><small>Total net earnings</small><strong>₹ --</strong></div>
            </div>
            <div className="phone-dashboard">
              <div className="dashboard-heading"><strong>Active dashboard</strong><Bell size={17} /></div>
              <div className="waiting-card"><span><Navigation size={29} /></span><strong>Waiting for rides</strong><small>Ride requests will appear here when you're online.</small></div>
            </div>
          </div>
          <span className="preview-caption">Illustrative app preview</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
