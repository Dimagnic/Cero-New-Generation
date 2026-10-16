// Proyectos reales de Cero+ (sección #proyectos).
// Para usar una captura propia: guarda src de tu imagen en public/media/proyectos/<slug>.jpg (tiene prioridad).
export type Project = { slug: string; t: string; k: string; d: string; url: string; bg: string }

export const projects: Project[] = [
  { slug: 'cleofas', t: 'Cleofas Game Center', k: 'Gaming · Reservas', url: 'https://cleofas-game-center.vercel.app/',
    d: 'Renta de estaciones gaming por hora, torneos y eventos en Puebla, con reservación en línea.', bg: 'linear-gradient(135deg,#03050A,#1a2a6c 70%,#4a7bd0)' },
  { slug: 'suitpos', t: 'Suit POS México', k: 'Sistema POS', url: 'https://suit-pos-mexico.vercel.app/',
    d: 'Sistema de punto de venta multi-giro con acceso por cuenta de Google.', bg: 'linear-gradient(135deg,#0b1626,#26466e 70%,#6f8db3)' },
  { slug: 'univa', t: 'UNIVA', k: 'Plataforma web', url: 'https://univa-blond.vercel.app/',
    d: 'Plataforma mexicana de movilidad con conductores verificados, precios claros y ganancias transparentes.', bg: 'linear-gradient(135deg,#050504,#3a2f08 70%,#d4a62a)' },
  { slug: 'clienteai', t: 'ClienteAI', k: 'IA · WhatsApp', url: 'https://clienteai.site/',
    d: 'Asistente virtual con inteligencia artificial para automatizar el WhatsApp de tu negocio.', bg: 'linear-gradient(135deg,#0d3b1f,#16a34a 70%,#d9f5e3)' },
  { slug: 'litros', t: 'Litros & Litros Karaoke Bar', k: 'Landing + reservas', url: 'https://litrosylitros.site/',
    d: 'Karaoke bar en Puebla con cabinas privadas y reservación de cabina en línea.', bg: 'linear-gradient(135deg,#2a0d05,#b5410f 60%,#f0a04b)' },
  { slug: 'nutrimax', t: 'Nutrimax L. García', k: 'Landing conversión', url: 'https://nutrimax-five.vercel.app/',
    d: 'Gimnasio y suplementos con contacto directo por WhatsApp.', bg: 'linear-gradient(135deg,#1a0508,#7a0f16 60%,#07111F)' },
  { slug: 'adnpuebla', t: 'ADN Puebla', k: 'Plataforma educativa', url: 'https://adnpuebla.site/',
    d: 'Plataforma de capacitación en educación financiera para la libertad financiera.', bg: 'linear-gradient(135deg,#0b1a3d,#1a56db 70%,#9cc0ff)' },
  { slug: 'clavedetres', t: 'Clave de Tres Dance Studio', k: 'Landing premium', url: 'https://elevare-premium-dance.vercel.app/',
    d: 'Sitio para un estudio de baile exclusivo, con instructores de élite e instalaciones de primer nivel.', bg: 'linear-gradient(135deg,#3a2a1a,#b98a5a 70%,#e9d3b4)' },
  { slug: 'docflow', t: 'DocFlow', k: 'App con IA', url: 'https://doc-flow-gamma.vercel.app/',
    d: 'Convierte, corrige y traduce documentos PDF a Word y PDF en 8 idiomas con inteligencia artificial.', bg: 'linear-gradient(135deg,#16322e,#3f7d6e 60%,#d9e8d2)' },
]

const thum = (u: string) => `https://image.thum.io/get/width/900/crop/600/noanimate/${u}`
const mshots = (u: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(u)}?w=900&h=600`

/** Capas de fondo: captura local -> captura en vivo -> respaldo -> degradado. */
export const shotLayers = (p: Project) =>
  [`url(/media/proyectos/${p.slug}.jpg)`, `url(${thum(p.url)})`, `url(${mshots(p.url)})`, p.bg].join(',')
