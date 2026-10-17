// Actualiza #proyectos con capturas completas + dominio + descripción. No sobrescribe el resto del proyecto.
import fs from 'node:fs'
const home = 'src/pages/Home.tsx', css = 'src/styles.css'
for (const f of [home, css, 'src/projects.ts', 'src/components/ProjectCard.tsx']) if (!fs.existsSync(f)) { console.error('Falta ' + f + '. Ejecuta el script en la raíz del proyecto y descomprime antes el parche.'); process.exit(1) }
let s = fs.readFileSync(home, 'utf8')
if (s.includes('<ProjectCard')) console.log('Home.tsx ya estaba actualizado.')
else {
  const re = /\{(?:projects|c\.examples)\.map\([\s\S]*?\n\s*\)\)\}/
  if (!re.test(s)) { console.error('No encontré el bloque de proyectos en Home.tsx. Avísame y lo ajustamos a mano.'); process.exit(1) }
  s = s.replace(re, '{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}')
  const imp = "import { projects } from '../projects'\nimport ProjectCard from '../components/ProjectCard'\n"
  if (/import \{ projects, shotLayers \} from '\.\.\/projects'\r?\n/.test(s)) s = s.replace(/import \{ projects, shotLayers \} from '\.\.\/projects'\r?\n/, imp)
  else s = s.replace(/(import \* as c from '\.\.\/content'\r?\n)/, '$1' + imp)
  fs.writeFileSync(home, s); console.log('Home.tsx actualizado.')
}
let c = fs.readFileSync(css, 'utf8')
if (c.includes('/* proyectos-v3 */')) console.log('styles.css ya estaba actualizado.')
else {
  c += `\n/* proyectos-v3 */
a.pcard{display:flex;flex-direction:column;background:#fff;color:var(--ink);border-radius:14px;overflow:hidden;box-shadow:0 10px 30px #0001;text-decoration:none;text-align:left;transition:transform .2s,box-shadow .2s}
a.pcard:hover{transform:translateY(-4px);box-shadow:0 18px 40px #0003}
.pshot{position:relative;aspect-ratio:1200/563;overflow:hidden;border-bottom:1px solid #07111f14}
.pshot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top center}
.pshot .fb{position:absolute;inset:0;display:grid;place-items:center;padding:16px;text-align:center;color:#fff;font:800 1.7rem 'Barlow Condensed',Impact,sans-serif;text-transform:uppercase}
.pinfo{padding:16px 18px 20px;display:grid;gap:6px;align-content:start}
.ptag{justify-self:start;background:var(--red);color:#fff;font:700 .62rem Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;padding:4px 9px;border-radius:999px}
.pinfo h3{font-size:1.5rem;line-height:1.05;margin:4px 0 0;color:var(--ink)}
.pdom{color:var(--red);font-weight:700;font-size:.8rem;word-break:break-all}
.pinfo p{font-size:.86rem;line-height:1.5;color:var(--mut2)}
`
  fs.writeFileSync(css, c); console.log('styles.css actualizado.')
}
