import { useState } from 'react'
import { thumb, mshots, type Project } from '../projects'

export default function ProjectCard({ p }: { p: Project }) {
  const srcs = p.img ? [p.img] : [thumb(p.url), mshots(p.url)]
  const [i, setI] = useState(0)
  const host = new URL(p.url).host
  return (
    <a className="pcard" href={p.url} target="_blank" rel="noopener" aria-label={`Abrir ${p.t}`}>
      <div className="pshot" style={{ background: p.bg }}>
        {i < srcs.length
          ? <img src={srcs[i]} alt={`Página principal de ${p.t}`} loading="lazy" decoding="async" onError={() => setI(i + 1)} />
          : <span className="fb">{p.t}</span>}
      </div>
      <div className="pinfo">
        <span className="ptag">{p.k}</span>
        <h3>{p.t}</h3>
        <span className="pdom">{host} ↗</span>
        <p>{p.d}</p>
      </div>
    </a>
  )
}
