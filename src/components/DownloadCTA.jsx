import { ArrowDownToLine, ShieldCheck, Smartphone } from 'lucide-react'
import { apkUrl } from '../download'

function DownloadCTA({ t }) {
  return (
    <section id="download" className="section download-section">
      <div className="container">
        <div className="download-panel">
          <div><span className="eyebrow light">{t.cta.eyebrow}</span><h2>{t.cta.heading}<br />{t.cta.headingEnd}</h2><p>{t.cta.description}</p>
            <a className="btn btn-white" href={apkUrl} download><ArrowDownToLine size={19} /> {t.downloadDriver}</a>
            <p className="download-note light-note">{t.cta.note}</p>
          </div>
          <div className="download-art" aria-hidden="true"><div className="download-art-inner"><Smartphone size={52} /><span><ShieldCheck size={18} /> {t.cta.app}</span></div></div>
        </div>
      </div>
    </section>
  )
}

export default DownloadCTA
