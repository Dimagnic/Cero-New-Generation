// Aplica la actualización de #proyectos sin sobrescribir el resto del proyecto.
import fs from 'node:fs'
const home = 'src/pages/Home.tsx', css = 'src/styles.css'
if (!fs.existsSync(home) || !fs.existsSync('src/projects.ts')) { console.error('Ejecuta este script en la raíz del proyecto (donde está package.json).'); process.exit(1) }
let s = fs.readFileSync(home, 'utf8')
if (s.includes('shotLayers')) { console.log('Home.tsx ya estaba actualizado.') } else {
  const re = /\{c\.examples\.map\([\s\S]*?\n\s*\)\)\}/
  if (!re.test(s)) { console.error('No encontré el bloque de proyectos en Home.tsx. Avísame y lo ajustamos a mano.'); process.exit(1) }
  const block = `{projects.map((p) => (
            <a key={p.slug} className="demo" href={p.url} {...ext} aria-label={\`Ver \${p.t}\`}>
              <div className="shot" style={{ backgroundImage: \`linear-gradient(180deg,transparent 45%,#07111Fe6),\${shotLayers(p)}\` }}>
                <span className="chip">{p.k}</span><h3>{p.t}</h3>
              </div>
              <p>{p.d} <span className="go">Ver sitio ↗</span></p>
            </a>
          ))}`
  s = s.replace(re, block)
  s = s.replace(/(import \* as c from '\.\.\/content'\r?\n)/, `$1import { projects, shotLayers } from '../projects'\n`)
  fs.writeFileSync(home, s); console.log('Home.tsx actualizado.')
}
let c = fs.readFileSync(css, 'utf8')
if (c.includes('/* proyectos-v2 */')) console.log('styles.css ya estaba actualizado.')
else {
  c += `\n/* proyectos-v2 */
a.demo{display:flex;flex-direction:column;color:var(--ink);text-decoration:none;transition:transform .2s,box-shadow .2s}
a.demo:hover{transform:translateY(-4px);box-shadow:0 18px 40px #0003}
.demo .shot{background-size:cover;background-position:top center;background-repeat:no-repeat}
.demo p{padding-right:16px}
.demo .go{display:inline-block;margin-left:4px;color:var(--red);font-weight:700;white-space:nowrap}
`
  fs.writeFileSync(css, c); console.log('styles.css actualizado.')
}
