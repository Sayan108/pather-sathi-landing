import { ArrowDownToLine, ArrowRight, Bell, Navigation, Wallet } from 'lucide-react'
import { apkUrl } from '../download'

function Hero({ t }) {
  return (
    <section className="hero">
      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> {t.hero.eyebrow}</div>
          <h1>{t.hero.headline}<br /><span>{t.hero.headlineAccent}</span></h1>
          <p>{t.hero.description}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={apkUrl} download><ArrowDownToLine size={19} /> {t.downloadDriver}</a>
            <a className="text-link" href="#how-it-works">{t.hero.how} <ArrowRight size={17} /></a>
          </div>
          <p className="download-note">{t.hero.note}</p>
          <div className="hero-points">
            <div><span className="point-icon"><Navigation size={19} /></span><span><strong>{t.hero.online}</strong><small>{t.hero.onlineHint}</small></span></div>
            <div><span className="point-icon green"><Wallet size={19} /></span><span><strong>{t.hero.informed}</strong><small>{t.hero.walletHint}</small></span></div>
          </div>
        </div>
        <div className="preview-wrap" role="img" aria-label={t.hero.previewLabel}>
          <div className="preview-halo" />
          <div className="phone">
            <div className="phone-top"><span>9:41</span><div className="phone-camera" /><span>4G</span></div>
            <div className="phone-header">
              <span className="phone-nav"><Navigation size={20} /></span>
              <div><strong>{t.hero.greeting}</strong><small>{t.hero.duty}</small></div>
              <span className="online-label"><span className="status-dot" /> {t.hero.status}</span>
            </div>
            <div className="wallet-card">
              <div className="wallet-top"><span><Wallet size={20} /></span><small>{t.hero.wallet}</small></div>
              <div className="wallet-columns"><div><small>{t.hero.balance}</small><strong>₹ --</strong></div><div><small>{t.hero.rides}</small><strong>--</strong></div></div>
              <div className="wallet-earnings"><small>{t.hero.earnings}</small><strong>₹ --</strong></div>
            </div>
            <div className="phone-dashboard">
              <div className="dashboard-heading"><strong>{t.hero.dashboard}</strong><Bell size={17} /></div>
              <div className="waiting-card"><span><Navigation size={29} /></span><strong>{t.hero.waiting}</strong><small>{t.hero.waitingHint}</small></div>
            </div>
          </div>
          <span className="preview-caption">{t.hero.caption}</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
