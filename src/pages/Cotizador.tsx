import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { A } from '../router'
import { wa } from '../content'
import { products, groups, extrasFor, money, IVA, type ProductId } from '../cotizador'

const readTipo = (): ProductId => {
  const t = new URLSearchParams(location.search).get('tipo')
  return (products.find((p) => p.id === t)?.id ?? 'empresarial') as ProductId
}

type Status = 'idle' | 'sending' | 'ok' | 'error'

export default function Cotizador() {
  const [tipo, setTipo] = useState<ProductId>(readTipo)
  const [sel, setSel] = useState<Record<string, number>>({})
  const [form, setForm] = useState({ nombre: '', whatsapp: '', correo: '', negocio: '', consentimiento: false, website: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [err, setErr] = useState('')

  // Si el cliente llega desde otro botón de precios estando ya en la página
  useEffect(() => {
    const f = () => setTipo(readTipo())
    window.addEventListener('popstate', f)
    window.addEventListener('navigate', f)
    return () => { window.removeEventListener('popstate', f); window.removeEventListener('navigate', f) }
  }, [])

  const product = products.find((p) => p.id === tipo)!
  const available = useMemo(() => extrasFor(tipo), [tipo])

  const pick = (id: ProductId) => {
    setTipo(id)
    history.replaceState({}, '', `/cotizador?tipo=${id}`)
    // Se conservan los extras que también existen en el nuevo producto
    const ok = new Set(extrasFor(id).map((e) => e.id))
    setSel((s) => Object.fromEntries(Object.entries(s).filter(([k]) => ok.has(k))))
  }

  const setQty = (id: string, n: number) =>
    setSel((s) => {
      const next = { ...s }
      if (n <= 0) delete next[id]
      else next[id] = n
      return next
    })

  const chosen = available.filter((e) => sel[e.id])
  const lines = chosen.map((e) => ({ name: e.qty && sel[e.id] > 1 ? `${e.name} ×${sel[e.id]}` : e.name, total: e.price * sel[e.id] }))
  const subtotal = product.base + lines.reduce((a, l) => a + l.total, 0)
  const iva = Math.round(subtotal * IVA * 100) / 100
  const total = subtotal + iva

  const summary = [
    `Producto: ${product.name} (${money(product.base)})`,
    ...(lines.length ? ['Extras:', ...lines.map((l) => `• ${l.name}: ${money(l.total)}`)] : ['Sin extras']),
    `Subtotal: ${money(subtotal)} MXN`,
    `IVA (16%): ${money(iva)} MXN`,
    `Total estimado: ${money(total)} MXN`,
  ].join('\n')

  const waText = `Hola, hice una cotización en el sitio de Cero+:\n\n${summary}\n\n¿Me ayudan a confirmarla?`

  const on = (e: ChangeEvent<HTMLInputElement>) => {
    const t = e.target
    setForm((f) => ({ ...f, [t.name]: t.type === 'checkbox' ? t.checked : t.value }))
  }

  async function send(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const r = await fetch('/api/lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form, servicio: product.servicio, presupuesto: `${money(total)} MXN con IVA`,
          mensaje: `Cotización desde el cotizador web:\n${summary}`,
        }),
      })
      const data = (await r.json().catch(() => ({}))) as { error?: string }
      if (!r.ok) throw new Error(data.error || 'No pudimos enviar tu cotización.')
      setStatus('ok')
    } catch (x) {
      setErr(x instanceof Error ? x.message : 'Error inesperado.'); setStatus('error')
    }
  }

  return (
    <>
      <section className="cz-hero"><div className="wrap" style={{ textAlign: 'center' }}>
        <div className="tag" style={{ justifyContent: 'center' }}>Cotizador</div>
        <h1 className="cz-h1">Arma tu página y conoce tu precio.</h1>
        <p className="lead" style={{ marginInline: 'auto' }}>Elige el tipo de página, agrega lo que necesites y el total se calcula al instante. Sin compromiso.</p>
      </div></section>

      <section className="cz"><div className="wrap cz-grid">
        <div className="cz-main">
          <h2 className="cz-step"><span>1</span> Tipo de página</h2>
          <div className="cz-types" role="radiogroup" aria-label="Tipo de página">
            {products.map((p) => (
              <button key={p.id} type="button" role="radio" aria-checked={tipo === p.id}
                className={`cz-type${tipo === p.id ? ' on' : ''}`} onClick={() => pick(p.id)}>
                <small>{p.tag}</small>
                <b>{p.name}</b>
                <span>Desde {money(p.base)}</span>
              </button>
            ))}
          </div>

          <div className="cz-inc">
            <div className="cz-inc-h"><b>{product.name} incluye</b><small>{product.time}</small></div>
            <ul className="ticks">{product.includes.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>

          <h2 className="cz-step"><span>2</span> Agrega lo que necesites</h2>
          {groups.map((g) => {
            const list = available.filter((e) => e.group === g.id)
            if (!list.length) return null
            return (
              <div key={g.id} className="cz-group">
                <h3>{g.title}</h3>
                <div className="cz-extras">
                  {list.map((e) => {
                    const n = sel[e.id] ?? 0
                    return (
                      <div key={e.id} className={`cz-extra${n ? ' on' : ''}`}>
                        <label className="cz-x-main">
                          <input type="checkbox" checked={n > 0} onChange={(ev) => setQty(e.id, ev.target.checked ? 1 : 0)} />
                          <span className="cz-x-txt"><b>{e.name}</b><small>{e.desc}</small></span>
                          <span className="cz-x-price">+{money(e.price)}{e.qty && <small>por {e.qty.unit}</small>}</span>
                        </label>
                        {e.qty && n > 0 && (
                          <div className="cz-qty" aria-label={`Cantidad de ${e.name}`}>
                            <button type="button" onClick={() => setQty(e.id, n - 1)} aria-label="Quitar uno">−</button>
                            <span>{n} {e.qty.unit}{n > 1 ? 's' : ''}</span>
                            <button type="button" onClick={() => setQty(e.id, Math.min(e.qty!.max, n + 1))} aria-label="Agregar uno">+</button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        <aside className="cz-sum" id="resumen">
          <h2 className="cz-step"><span>3</span> Tu cotización</h2>
          <div className="cz-box">
            <div className="cz-line base"><span>{product.name}</span><b>{money(product.base)}</b></div>
            {lines.length
              ? lines.map((l) => <div key={l.name} className="cz-line"><span>{l.name}</span><b>{money(l.total)}</b></div>)
              : <p className="cz-empty">Aún no agregas extras.</p>}
            <hr />
            <div className="cz-line"><span>Subtotal</span><b>{money(subtotal)}</b></div>
            <div className="cz-line"><span>IVA (16%)</span><b>{money(iva)}</b></div>
            <div className="cz-total"><span>Total estimado</span><b>{money(total)} <small>MXN</small></b></div>

            <a className="btn b1 cz-btn" href={wa(waText)} target="_blank" rel="noopener">Enviar cotización por WhatsApp</a>

            {status === 'ok' ? (
              <div className="cz-ok" role="status"><b>¡Cotización enviada!</b> Te contactamos en menos de 24 horas hábiles.</div>
            ) : (
              <details className="cz-mail">
                <summary>Prefiero que me contacten por correo</summary>
                <form onSubmit={send}>
                  <input name="nombre" value={form.nombre} onChange={on} placeholder="Nombre completo *" required autoComplete="name" />
                  <input name="whatsapp" type="tel" value={form.whatsapp} onChange={on} placeholder="WhatsApp (10 dígitos) *" required autoComplete="tel" />
                  <input name="correo" type="email" value={form.correo} onChange={on} placeholder="Correo electrónico *" required autoComplete="email" />
                  <input name="negocio" value={form.negocio} onChange={on} placeholder="Nombre del negocio (opcional)" />
                  <input className="hp" name="website" value={form.website} onChange={on} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <label className="chk"><input type="checkbox" name="consentimiento" checked={form.consentimiento} onChange={on} required />
                    Autorizo a Cero+ a contactarme para dar seguimiento a esta cotización.</label>
                  {status === 'error' && <p className="err" role="alert">{err}</p>}
                  <button className="btn b2 cz-btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar cotización'}</button>
                </form>
              </details>
            )}
            <p className="cz-note">Precio estimado en pesos mexicanos. El precio final se confirma contigo al revisar el alcance del proyecto.</p>
          </div>
          <A className="cz-back" href="/#precios">← Volver a los tipos de página</A>
        </aside>
      </div></section>

      <a className="cz-bar" href="#resumen">
        <span><small>Total estimado</small><b>{money(total)} MXN</b></span>
        <span className="cz-bar-go">Ver resumen ↓</span>
      </a>
    </>
  )
}
