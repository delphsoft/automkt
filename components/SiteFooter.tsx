import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <Link href="/" className="site-logo" style={{ marginBottom: 12 }}>BYD Drivers</Link>
          <p style={{ color: 'var(--text-2)', fontSize: 14, maxWidth: 360 }}>
            Canal de venta de autos nuevos electrificados, con dueños-embajadores.
            Entrega y garantía en la concesionaria oficial.
          </p>
        </div>
        <div>
          <h5 className="foot-h">Modelos</h5>
          <Link href="/modelo/dolphin-mini">Dolphin Mini</Link>
          <Link href="/modelo/yuan-pro">Yuan Pro</Link>
          <Link href="/modelo/atto-2">Atto 2</Link>
          <Link href="/modelo/song-pro">Song Pro DM-i</Link>
          <Link href="/modelo/shark">Shark</Link>
        </div>
        <div>
          <h5 className="foot-h">Programa</h5>
          <Link href="/#como">Cómo funciona</Link>
          <Link href="/#puntos">Puntos</Link>
          <Link href="/dueno">Panel del dueño</Link>
          <Link href="/comunidad">Comunidad</Link>
        </div>
        <div>
          <h5 className="foot-h">Legal</h5>
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos y condiciones</Link>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© 2026 BYD Drivers Argentina</span>
        <span>No somos la marca BYD</span>
      </div>
    </footer>
  )
}
