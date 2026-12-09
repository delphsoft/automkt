import SiteFooter from '@/components/SiteFooter'

export default function PrivacidadPage() {
  return (
    <div>
      <div className="page-wrap section" style={{ maxWidth: 760, margin: '0 auto' }}>
        <h1 className="h2">Política de privacidad</h1>
        <p style={{ color: 'var(--text-2)', marginTop: 20 }}>
          BYD Drivers Argentina trata datos personales conforme a la Ley 25.326. Recopilamos nombre,
          contacto, ciudad, código de referente y el perfil que armas en el asesor (uso, km, presupuesto, carga).
        </p>
        <p style={{ color: 'var(--text-2)', marginTop: 16 }}>
          El chat y el formulario del asesor se procesan en nuestro servidor. Si está configurada
          <code> ANTHROPIC_API_KEY</code>, el texto se envía a la API de Anthropic para explicar el veredicto
          de reglas. Sin esa clave, no sale del servidor.
        </p>
        <p style={{ color: 'var(--text-2)', marginTop: 16 }}>
          El ranking público muestra inicial, ciudad y nivel. Email, teléfono y CUIT no se publican.
        </p>
      </div>
      <SiteFooter />
    </div>
  )
}
