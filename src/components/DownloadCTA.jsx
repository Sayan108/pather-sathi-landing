import React from 'react'
import './DownloadCTA.css'

function DownloadCTA() {
  return (
    <section className="download-cta bg-light">
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <h2>Ready to Start Earning?</h2>
            <p>Join thousands of drivers who are earning on their own terms with Pather Sathi. Download the app today and complete your first ride within hours.</p>
            <ul className="cta-benefits">
              <li>✓ Instant sign-up and approval</li>
              <li>✓ No hidden fees or commissions</li>
              <li>✓ 24/7 customer support</li>
              <li>✓ Fast weekly payouts</li>
            </ul>
          </div>
          <div className="cta-buttons">
            <div className="download-button">
              <a href="https://play.google.com/store/apps/details?id=com.pathersathi.driver" className="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer">
                <span className="btn-icon">📱</span>
                Download for Android
              </a>
              <p className="app-info">Available on Google Play Store</p>
            </div>
            <div className="download-button">
              <a href="#" className="btn btn-secondary btn-lg disabled" title="Coming Soon">
                <span className="btn-icon">🍎</span>
                Download for iOS
              </a>
              <p className="app-info">Coming Soon</p>
            </div>
            <div className="download-button">
              <a href="#contact" className="btn btn-outline btn-lg">
                <span className="btn-icon">📧</span>
                Get APK Direct Download
              </a>
              <p className="app-info">Request direct download link</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DownloadCTA
