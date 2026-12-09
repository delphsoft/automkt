import SiteFooter from '@/components/SiteFooter'

export default function TerminosPage() {
  return (
    <div>
      <div className="page-wrap section" style={{ maxWidth: 760, margin: '0 auto' }}>
        <h1 className="h2">Términos del programa de referentes</h1>
        <p style={{ color: 'var(--text-2)', marginTop: 20 }}>
          La comisión se paga cuando la venta se entrega en concesionaria oficial. Sin acuerdo con la marca
          o la concesionaria no hay pago. El referente factura (monotributo u otro régimen). Los puntos se
          acreditan en un libro mayor solo-inserción y se descuentan si se revierte una venta.
        </p>
        <p style={{ color: 'var(--text-2)', marginTop: 16 }}>
          No vendemos pólizas de seguro: derivamos a un productor asesor matriculado. La reserva de USD 500
          no es el precio del auto. El patentamiento lo hace la concesionaria.
        </p>
        <p style={{ color: 'var(--text-2)', marginTop: 16 }}>
          Documento pendiente de revisión legal antes de pagar la primera comisión.
        </p>
      </div>
      <SiteFooter />
    </div>
  )
}
