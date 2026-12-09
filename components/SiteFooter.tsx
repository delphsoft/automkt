import Link from 'next/link'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <Link href="/" className="site-logo" style={{ marginBottom: 14 }}>
            <span className="site-mark">BYD</span>
            <span>
              Drivers <span style={{ color: 'var(--text-3)', fontWeight: 400, fontSize: 13 }}>Argentina</span>
            </span>
          </Link>
          <p style={{ color: 'var(--text-2)', fontSize: 14, lineHeight: 1.55, maxWidth: 360 }}>
            Canal de venta de autos nuevos de marcas chinas electrificadas, con dueños-embajadores.
            La concesionaria oficial entrega, patenta y da la garantía. Comisión sujeta a acuerdo
            con marca o concesionaria.
          </p>
        </div>
        <div>
          <h5 className="foot-h">Modelos</h5>
          <Link href="/modelo/dolphin-mini">Dolphin Mini</Link>
          <Link href="/modelo/yuan-pro">Yuan Pro</Link>
          <Link href="/modelo/atto-2">Atto 2 DM-i</Link>
          <Link href="/modelo/song-pro">Song Pro DM-i</Link>
          <Link href="/modelo/shark">Shark</Link>
        </div>
        <div>
          <h5 className="foot-h">Programa</h5>
          <Link href="/#como">Cómo funciona</Link>
          <Link href="/dueno">Panel del dueño</Link>
          <Link href="/comunidad">Comunidad / carga</Link>
          <Link href="/#asesor">Asesor IA</Link>
        </div>
        <div>
          <h5 className="foot-h">Legal</h5>
          <Link href="/privacidad">Privacidad (Ley 25.326)</Link>
          <Link href="/terminos">Términos del programa</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span>© 2026 BYD Drivers Argentina · operado de forma independiente</span>
        <span>BUILD YOUR DREAMS · no somos la marca BYD</span>
      </div>
    </footer>
  )
}
