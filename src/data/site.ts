export const SITE = 'https://appdefidelizacion.com';
export const DOMINIO = 'appdefidelizacion.com';
export const NOMBRE = 'Pantalla de Inicio';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=appdefidelizacion.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/apps-para-cobrar/', label: 'Cobrar' },
  { href: '/apps-para-agendar-citas/', label: 'Agendar' },
  { href: '/apps-para-inventario/', label: 'Inventario' },
  { href: '/apps-para-redes-sociales-de-negocio/', label: 'Redes' },
  { href: '/app-de-fidelizacion-de-clientes/', label: 'Que vuelvan' },
];

// n = número de la guía (firma: globito de notificación). ic = colores de los cuadritos de la carpeta.
export const GUIAS = [
  { href: '/apps-para-cobrar/', carpeta: 'Cobrar', t: 'Apps para cobrar', n: 1, ic: ['c1', 'c2', 'c3', 'd'], d: 'Link de pago, QR o lector en el celular: qué revisar antes de cobrar con una app.' },
  { href: '/apps-para-agendar-citas/', carpeta: 'Agendar', t: 'Apps para agendar citas', n: 2, ic: ['c2', 'c5', 'c1', 'c3'], d: 'Que tus clientes aparten solos, con recordatorio y sin mensajes de ida y vuelta.' },
  { href: '/apps-para-inventario/', carpeta: 'Inventario', t: 'Apps para inventario', n: 3, ic: ['c3', 'c1', 'c2', 'd'], d: 'Contar, escanear y saber qué se acaba, desde la cámara del celular.' },
  { href: '/apps-para-redes-sociales-de-negocio/', carpeta: 'Redes', t: 'Apps para redes sociales de negocio', n: 4, ic: ['c5', 'c3', 'd', 'c1'], d: 'Fotos, textos, programación y mensajes: tu kit para publicar sin vivir en el celular.' },
  { href: '/app-de-fidelizacion-de-clientes/', carpeta: 'Que vuelvan', t: 'App de fidelización de clientes', n: 5, ic: ['c5', 'c1', 'c2', 'c3'], d: 'La tarjeta de lealtad en el celular de tu cliente, sin que descargue nada.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
