import { ArrowDownToLine, ShieldCheck, Smartphone } from 'lucide-react'
import { apkUrl } from '../download'

function DownloadCTA() {
  return (
    <section id="download" className="section download-section">
      <div className="container">
        <div className="download-panel">
          <div><span className="eyebrow light">YOUR NEXT RIDE STARTS HERE</span><h2>Take Pather Sathi<br />along for the ride.</h2><p>Download the driver app for Android and get started.</p>
            <a className="btn btn-white" href={apkUrl} download><ArrowDownToLine size={19} /> Download driver APK</a>
            <p className="download-note light-note">Android may ask you to allow installation from your browser.</p>
          </div>
          <div className="download-art" aria-hidden="true"><div className="download-art-inner"><Smartphone size={52} /><span><ShieldCheck size={18} /> DRIVER APP</span></div></div>
        </div>
      </div>
    </section>
  )
}

export default DownloadCTA
