// Cotizador de Cero+ (página /cotizador).
// Aquí se editan los productos, lo que incluye cada uno y los precios de los extras.
// Todos los precios están en pesos mexicanos, antes de IVA.

export const IVA = 0.16

export type ProductId = 'landing' | 'menu' | 'empresarial' | 'citas' | 'tienda'

export type Extra = {
  id: string
  name: string
  desc: string
  price: number
  /** Si existe, el cliente elige cuántas unidades quiere (precio por unidad). */
  qty?: { unit: string; max: number }
  /** Productos donde aparece. Si no se indica, aparece en todos. */
  only?: ProductId[]
  /** Productos donde ya viene incluido (no se muestra). */
  skip?: ProductId[]
  group: 'func' | 'cont' | 'serv'
}

export const products: {
  id: ProductId; name: string; tag: string; base: number; time: string; servicio: string; includes: string[]
}[] = [
  { id: 'landing', name: 'Landing page', tag: 'Para empezar', base: 3990, time: 'Aprox. 7 días hábiles', servicio: 'Landing page',
    includes: ['Una página con hasta 6 secciones', 'Diseño adaptado a tu marca', 'Botón directo a WhatsApp', 'Optimización para celular, tablet y escritorio', 'SEO técnico básico', 'Una ronda de ajustes'] },
  { id: 'menu', name: 'Menú digital', tag: 'Carta con QR', base: 4990, time: 'Aprox. 7 a 10 días hábiles', servicio: 'Menú digital',
    includes: ['Menú por categorías con fotos y precios', 'Código QR listo para imprimir', 'Enlace para redes sociales', 'Botón directo a WhatsApp', 'Optimizado para celular', 'Una ronda de ajustes'] },
  { id: 'empresarial', name: 'Sitio web empresarial', tag: 'Más completo', base: 6490, time: 'Tiempo estimado según alcance', servicio: 'Sitio web empresarial',
    includes: ['Hasta 5 páginas (inicio, nosotros, servicios, galería, contacto)', 'Diseño adaptado a tu marca', 'Formulario de contacto', 'Botón directo a WhatsApp', 'SEO técnico básico', 'Una ronda de ajustes'] },
  { id: 'citas', name: 'Catálogos, citas y reservaciones', tag: 'Citas y pedidos', base: 6990, time: 'Tiempo estimado según alcance', servicio: 'Catálogo / citas / reservaciones',
    includes: ['Catálogo de productos o servicios (hasta 30)', 'Solicitudes de cita, reservación o pedido', 'Avisos de nuevas solicitudes por correo', 'Botón directo a WhatsApp', 'Optimización para celular', 'Una ronda de ajustes'] },
  { id: 'tienda', name: 'Tienda en línea', tag: 'E-commerce', base: 14990, time: 'Tiempo estimado según alcance', servicio: 'Tienda en línea',
    includes: ['Catálogo con carrito y checkout', 'Pagos en línea con tarjeta', 'Panel para administrar productos y pedidos', 'Carga inicial de hasta 30 productos', 'Avisos de pedidos por correo', 'Una ronda de ajustes'] },
]

export const extras: Extra[] = [
  // Funciones
  { id: 'paginas', group: 'func', name: 'Página o sección adicional', desc: 'Para agregar más contenido o servicios.', price: 790, qty: { unit: 'página', max: 20 }, skip: ['menu'] },
  { id: 'admin', group: 'func', name: 'Panel administrable', desc: 'Cambia textos, precios e imágenes tú mismo, sin tocar código.', price: 2490, skip: ['tienda'] },
  { id: 'bilingue', group: 'func', name: 'Versión bilingüe (español / inglés)', desc: 'Botón para cambiar de idioma en todo el sitio.', price: 1990 },
  { id: 'asistente', group: 'func', name: 'Asistente virtual con IA', desc: 'Responde a tus clientes 24/7 en tu sitio, con código QR propio.', price: 1490 },
  { id: 'blog', group: 'func', name: 'Blog administrable', desc: 'Publica noticias, promociones o artículos para Google.', price: 1490, skip: ['menu'] },
  { id: 'galeria', group: 'func', name: 'Galería o portafolio', desc: 'Sección de fotos o trabajos con vista ampliada.', price: 690, only: ['landing'] },
  { id: 'formulario', group: 'func', name: 'Formulario con aviso por correo', desc: 'Recibe solicitudes de contacto directo en tu correo.', price: 590, only: ['landing', 'menu'] },
  { id: 'pedidos-wa', group: 'func', name: 'Pedidos por WhatsApp desde el menú', desc: 'El cliente arma su pedido y lo envía listo por WhatsApp.', price: 1490, only: ['menu'] },
  { id: 'agenda', group: 'func', name: 'Agenda en línea con calendario', desc: 'Horarios disponibles y reservas confirmadas en tiempo real.', price: 1990, only: ['citas', 'empresarial'] },
  { id: 'recordatorios', group: 'func', name: 'Recordatorios automáticos por correo', desc: 'Avisos a tus clientes antes de su cita o reservación.', price: 1290, only: ['citas'] },
  { id: 'anticipos', group: 'func', name: 'Pagos o anticipos en línea', desc: 'Cobra con tarjeta al reservar o al hacer el pedido.', price: 2490, only: ['citas', 'menu', 'empresarial'] },
  { id: 'cuentas', group: 'func', name: 'Cuentas de clientes', desc: 'Historial de pedidos y datos guardados para comprar más rápido.', price: 1490, only: ['tienda'] },
  { id: 'cupones', group: 'func', name: 'Cupones y descuentos', desc: 'Códigos de promoción y precios especiales.', price: 990, only: ['tienda'] },
  { id: 'envios', group: 'func', name: 'Envíos con paqueterías', desc: 'Cálculo de envío y guías desde el panel.', price: 2490, only: ['tienda'] },
  { id: 'pos', group: 'func', name: 'Punto de venta (POS) para tu local', desc: 'Vende en mostrador con el mismo inventario de la tienda.', price: 4990, only: ['tienda'] },
  { id: 'facturacion', group: 'func', name: 'Facturación electrónica (CFDI)', desc: 'Tus clientes solicitan su factura desde el sitio.', price: 3490, only: ['tienda', 'citas'] },
  { id: 'productos', group: 'func', name: 'Carga de productos adicionales', desc: 'Paquete de 50 productos con foto, precio y descripción.', price: 990, qty: { unit: 'paquete', max: 10 }, only: ['tienda', 'citas', 'menu'] },

  // Contenido y diseño
  { id: 'textos', group: 'cont', name: 'Redacción de textos', desc: 'Escribimos los textos de tu página pensados para vender.', price: 890 },
  { id: 'logo', group: 'cont', name: 'Diseño de logotipo básico', desc: 'Si aún no tienes logo, lo creamos con tu página.', price: 1290 },
  { id: 'img-ia', group: 'cont', name: 'Imágenes tipo fotografía con IA', desc: 'Pack de 5 imágenes realistas de tus productos o servicios.', price: 690 },
  { id: 'img-pub', group: 'cont', name: 'Imágenes publicitarias', desc: 'Pack de 5 diseños para redes sociales y promociones.', price: 990 },
  { id: 'video', group: 'cont', name: 'Video publicitario con IA', desc: 'Video corto para reels, historias o anuncios.', price: 1249 },
  { id: 'qr-print', group: 'cont', name: 'Diseño de QR para mesas', desc: 'Diseño de tarjetas o stickers listos para imprimir.', price: 490, only: ['menu'] },

  // Servicios
  { id: 'dominio', group: 'serv', name: 'Dominio propio (1 año) y configuración', desc: 'Tu dirección .com o .com.mx conectada a tu página.', price: 690 },
  { id: 'correo', group: 'serv', name: 'Correos profesionales', desc: 'Hasta 3 cuentas tipo ventas@tunegocio.com.', price: 890 },
  { id: 'google', group: 'serv', name: 'Alta en Google Maps y SEO local', desc: 'Perfil de negocio en Google para que te encuentren cerca.', price: 990 },
  { id: 'urgente', group: 'serv', name: 'Entrega prioritaria', desc: 'Tu proyecto pasa al frente de la fila de producción.', price: 1490 },
]

export const groups: { id: Extra['group']; title: string }[] = [
  { id: 'func', title: 'Funciones' },
  { id: 'cont', title: 'Contenido y diseño' },
  { id: 'serv', title: 'Servicios adicionales' },
]

export const extrasFor = (p: ProductId) =>
  extras.filter((e) => (!e.only || e.only.includes(p)) && !e.skip?.includes(p))

export const money = (n: number) =>
  '$' + n.toLocaleString('es-MX', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })
