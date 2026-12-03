import { ArrowDownToLine } from 'lucide-react'
import { apkUrl } from '../download'

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div><a className="brand footer-brand" href="#top"><img src={`${import.meta.env.BASE_URL}driver-logo.png`} alt="" /><span>{t.brand}<small>{t.partner}</small></span></a><p>{t.footer.tagline}</p></div>
        <nav aria-label={t.footerNav}><a href="#features">{t.featuresLink}</a><a href="#how-it-works">{t.howLink}</a><a href="#faq">{t.faqLink}</a><a href={apkUrl} download><ArrowDownToLine size={16} /> {t.download}</a></nav>
      </div>
      <div className="container footer-bottom">&copy; {new Date().getFullYear()} {t.brand}. {t.footer.rights}</div>
    </footer>
  )
}

export default Footer
