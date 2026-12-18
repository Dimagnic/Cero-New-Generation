import { A } from '../router'
import { wa } from '../content'

const PDF = '/checklist-garantias-web.pdf'

const grupos: { t: string; items: string[] }[] = [
  { t: 'Antes de pagar', items: [
    'Contrato o propuesta firmada con lo que incluye, lo que no incluye, el precio total y las fechas.',
    'Pagos por etapas (por ejemplo 20 / 30 / 30 / 20 %), nunca el 100 % por adelantado.',
    'Un Gmail del negocio creado por ti, con tu celular y tu correo de recuperación.',
    'El dominio a tu nombre, pagado con tu tarjeta.',
  ] },
  { t: 'Durante el proyecto', items: [
    'El código en un GitHub tuyo desde el inicio, con su historial completo.',
    'La web publicada en una cuenta tuya (Vercel o Netlify) y la base de datos en una cuenta tuya (Supabase). El programador entra como invitado.',
    'Avances que puedes abrir y probar en una dirección de prueba antes de cada pago.',
  ] },
  { t: 'Al recibir tu web', items: [
    'Manual de usuario y guía técnica, para que cualquier otro programador pueda continuar.',
    'Acta de entrega firmada que dice qué se entregó y que el programador ya no tiene acceso.',
    'Cambias todas las contraseñas y activas la verificación en dos pasos. El soporte y la garantía quedan por escrito.',
  ] },
]

export default function Checklist() {
  return (
    <>
      <section className="light diag"><div className="wrap" style={{ textAlign: 'center' }}>
        <div className="tag" style={{ justifyContent: 'center' }}>Checklist gratis</div>
        <h1 className="h1d">Las 10 garantías para contratar tu página web.</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>Tu web debe ser tuya desde el primer día. Revisa estos puntos antes de pagarle a cualquier programador, también a nosotros.</p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 28 }}>
          <a className="btn b1" href={PDF} download>Descargar checklist (PDF)</a>
          <a className="btn b2" href={PDF} target="_blank" rel="noopener">Ver en el navegador</a>
        </div>
      </div></section>

      <section className="light"><div className="wrap">
        <div className="grid g3">
          {grupos.map((g) => (
            <div key={g.t} className="sv">
              <h3>{g.t}</h3>
              <ul className="ticks">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="sv" style={{ marginTop: 28, borderLeft: '4px solid var(--red)' }}>
          <h3>Señales de alerta</h3>
          <p>Te piden el 50 % o más sin contrato · no te dejan ver avances · quieren el dominio a su nombre · no entregan el código · piden tus contraseñas, sellos digitales o códigos por WhatsApp.</p>
        </div>
        <div className="row" style={{ justifyContent: 'center', marginTop: 36 }}>
          <A className="btn b1" href="/cotizador">Cotizar mi web por etapas</A>
          <a className="btn b2" href={wa('Hola, vi el checklist de las 10 garantías y quiero cotizar mi página web.')} target="_blank" rel="noopener">Hablar por WhatsApp</a>
        </div>
      </div></section>
    </>
  )
}
