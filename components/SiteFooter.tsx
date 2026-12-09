import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <div className="site-footer-cta">
          <h2>¿Cuál es tu BYD? Que te lo cuente un dueño</h2>
          <Link href="/#modelos" className="footer-pill">Ver modelos</Link>
        </div>
        <div className="site-footer-cols">
          <div>
            <span className="foot-h">Modelos</span>
            <Link href="/modelo/dolphin-mini">Dolphin Mini</Link>
            <Link href="/modelo/yuan-pro">Yuan Pro</Link>
            <Link href="/modelo/atto-2">Atto 2</Link>
            <Link href="/modelo/song-pro">Song Pro DM-i</Link>
            <Link href="/modelo/shark">Shark</Link>
          </div>
          <div>
            <span className="foot-h">Programa</span>
            <Link href="/#como">Cómo funciona</Link>
            <Link href="/#puntos">Puntos y recompensas</Link>
            <Link href="/#ranking">Ranking nacional</Link>
            <Link href="/comunidad">Comunidad</Link>
          </div>
          <div>
            <span className="foot-h">Contacto</span>
            <span>[Email de contacto]</span>
            <span>[Teléfono / WhatsApp]</span>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© 2026 BYD Drivers Argentina</span>
        <span className="site-footer-legal">
          <a href="#" aria-label="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
            </svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" />
            </svg>
          </a>
          <a href="#" aria-label="X">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
          </a>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos y condiciones</Link>
        </span>
      </div>
    </footer>
  )
}
