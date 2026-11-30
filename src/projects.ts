// Proyectos reales de Cero+ (sección #proyectos).
// Capturas en public/media/proyectos/<slug>.webp  (si un proyecto no tiene `img`, se usa una captura en vivo como respaldo).
export type Project = { slug: string; t: string; k: string; d: string; url: string; bg: string; img?: string }

const img = (s: string) => `/media/proyectos/${s}.webp`

export const projects: Project[] = [
  { slug: 'antojo', t: 'Antojo', k: 'SaaS · Carta digital QR', url: 'https://antojo-indol.vercel.app/',
    d: 'Plataforma de cartas digitales con QR para restaurantes en México: más pedidos por WhatsApp, más reseñas en Google y planes de membresía en pesos mexicanos.', bg: '#c8102e' },
  { slug: 'tourbarushh', t: 'Tour Barushh', k: 'Turismo · Sitio bilingüe', url: 'https://www.tour-barushh.com/',
    d: 'Sitio bilingüe (español/inglés) de guías de turismo en Puebla: tours culturales, pueblos mágicos y viajes para grupos, con galería, testimonios y reservas por WhatsApp.', bg: '#0f1f2e' },
  { slug: 'jarochitas', t: 'Las Jarochitas', k: 'E-commerce · ERP · POS', url: 'https://las-jarochitas.vercel.app/',
    d: 'Tienda en línea de souvenirs y artesanías veracruzanas en Coatzacoalcos, con catálogo, pagos en línea, punto de venta, CRM, ERP y panel de control para la dueña.', bg: '#13284f' },
  { slug: 'cleofas', t: 'Cleofas Game Center', k: 'Gaming · Reservas', url: 'https://www.cleofascg.com/', img: img('cleofas'),
    d: 'Renta de estaciones gaming en el Centro Histórico de Puebla: 5 PC con RTX y 6 consolas Xbox. Muestra en vivo qué equipo está libre y permite reservar desde el celular.', bg: '#03050A' },
  { slug: 'suitpos', t: 'Suit POS México', k: 'Sistema POS', url: 'https://suit-pos-mexico.vercel.app/', img: img('suitpos'),
    d: 'Sistema de punto de venta multi-giro para administrar las ventas de tu negocio, con acceso seguro mediante cuenta de Google.', bg: '#14130f' },
  { slug: 'univa', t: 'UNIVA', k: 'Plataforma web', url: 'https://univa-blond.vercel.app/', img: img('univa'),
    d: 'Plataforma de movilidad que conecta pasajeros con conductores verificados, con precios claros antes de pedir y ganancias transparentes. Piloto en preparación en Puebla.', bg: '#050504' },
  { slug: 'clienteai', t: 'ClienteAI', k: 'IA · WhatsApp', url: 'https://clienteai.site/', img: img('clienteai'),
    d: 'Plataforma para crear un asistente virtual con inteligencia artificial que atiende a tus clientes 24 horas por WhatsApp, sin escribir código.', bg: '#0f172a' },
  { slug: 'litros', t: 'Litros & Litros Karaoke Bar', k: 'Sitio + panel admin', url: 'https://litrosylitros.site/', img: img('litros'),
    d: 'Sitio de un karaoke bar en Puebla con menú promo, carta de alimentos y hamburguesas, galería, eventos especiales y panel de administración.', bg: '#1a0f3a' },
  { slug: 'nutrimax', t: 'Nutrimax L. García', k: 'Landing conversión', url: 'https://nutrimax-five.vercel.app/', img: img('nutrimax'),
    d: 'Landing de un gimnasio y tienda de suplementos deportivos, con planes, galería, preguntas frecuentes y contacto directo por WhatsApp.', bg: '#0b0b0b' },
  { slug: 'adnpuebla', t: 'ADN Puebla', k: 'Plataforma educativa', url: 'https://adnpuebla.site/', img: img('adnpuebla'),
    d: 'Plataforma de educación financiera para fortalecer hábitos y construir un mejor futuro, con beneficios, comunidad, acceso para miembros y solicitud de información.', bg: '#0047bb' },
  { slug: 'clavedetres', t: 'Clave de Tres Dance Studio', k: 'Landing premium', url: 'https://elevare-premium-dance.vercel.app/', img: img('clavedetres'),
    d: 'Sitio de un estudio de baile con estilos, instructores, precios y testimonios, con clase gratis y contacto directo por WhatsApp.', bg: '#15110d' },
  { slug: 'docflow', t: 'DocFlow', k: 'App con IA', url: 'https://doc-flow-gamma.vercel.app/', img: img('docflow'),
    d: 'Conversor de documentos con IA: sube un PDF, elige el idioma entre 8 disponibles y recibe el documento corregido en Word y PDF en segundos.', bg: '#1a2160' },
]

export const thumb = (u: string) => `https://image.thum.io/get/width/1200/crop/600/viewportWidth/1280/wait/6/noanimate/${u}`
export const mshots = (u: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(u)}?w=1280&h=600`
// Compatibilidad con la versión anterior del parche
export const shotLayers = (p: Project) => [`url(${p.img ?? ''})`, `url(${thumb(p.url)})`, p.bg].join(',')
