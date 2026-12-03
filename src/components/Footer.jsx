import React from 'react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h4>Pather Sathi</h4>
              <p>Your trusted ride-sharing platform for drivers and riders. Drive on your terms, earn on your schedule.</p>
              <div className="social-links">
                <a href="https://facebook.com/pathersathi" target="_blank" rel="noopener noreferrer" title="Facebook">f</a>
                <a href="https://twitter.com/pathersathi" target="_blank" rel="noopener noreferrer" title="Twitter">𝕏</a>
                <a href="https://instagram.com/pathersathi" target="_blank" rel="noopener noreferrer" title="Instagram">📷</a>
              </div>
            </div>

            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.pathersathi.driver" target="_blank" rel="noopener noreferrer">Download App</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/terms">Terms of Service</a></li>
                <li><a href="/safety">Safety Guidelines</a></li>
                <li><a href="/contact">Contact Us</a></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Download App</h4>
              <div className="download-links">
                <a href="https://play.google.com/store/apps/details?id=com.pathersathi.driver" target="_blank" rel="noopener noreferrer" className="download-link">
                  📱 Google Play
                </a>
                <a href="#" className="download-link disabled">
                  🍎 App Store
                </a>
              </div>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-bottom">
            <p>&copy; {currentYear} Pather Sathi. All rights reserved.</p>
            <p>Made with ❤️ for drivers who want to work on their own terms</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
