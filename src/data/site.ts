/**
 * Todo el contenido del portfolio vive acá.
 *
 * Los campos en `null` son placeholders pendientes (marcados con TODO):
 * mientras estén en `null`, el componente correspondiente se oculta o muestra
 * un recuadro de reemplazo, así nunca se publica un link roto.
 * `pendingTodos()` los lista y el build los avisa por consola.
 */
import type { ImageMetadata } from 'astro';
import avatar from '../assets/avatar.webp';

// Para las capturas de proyectos: guardalas en src/assets/ e importalas acá, por ejemplo:
// import cheSteamShot from '../assets/che-steam.webp';

export const profile = {
  name: 'Nahuel Fernandez Beschtedt',
  role: 'Full Stack Developer · Backend',
  availability: 'Disponible · Remoto desde Buenos Aires',
  email: 'nahuel@nahuelfb.com' as string | null,
  // TODO: PDF del CV en public/ (por ejemplo '/cv-nahuel-fernandez-beschtedt.pdf').
  cvUrl: null as string | null,
  photo: avatar as ImageMetadata | null,
  linkedin: 'https://www.linkedin.com/in/nahuel-fernandez-beschtedt/',
  github: 'https://github.com/lnahuelfb',
};

export const seo = {
  title: 'Nahuel Fernandez Beschtedt · Full Stack Developer (Backend)',
  description:
    'Desarrollador full stack con foco en backend: Python, Node.js/TypeScript y React. Plataformas de automatización, scraping e integraciones con tests y CI en producción.',
};

export const hero = {
  titleStart: 'Construyo sistemas backend que convierten horas de trabajo manual en',
  titleHighlight: 'minutos',
  intro:
    'Desarrollador full stack con foco en backend: Python y Node.js/TypeScript, con React en el frontend. Mi último proyecto bajó de 2–3 horas a 5–7 minutos el armado de cada informe de debida diligencia, con tests automatizados y CI en producción.',
  metrics: [
    { value: '5–7 min', label: 'por informe (antes 2–3 horas)' },
    { value: '38', label: 'módulos de recolección de datos' },
    { value: '+1.700', label: 'tests automatizados, CI en producción' },
  ],
};

export const caseStudy = {
  eyebrow: '01 — Caso de estudio · Cliente confidencial',
  title: 'Plataforma de debida diligencia',
  tags: ['Python', 'FastAPI', 'Playwright', 'Redis', 'React', 'MySQL', 'GitHub Actions'],
  problem:
    'Cada informe sobre una persona o empresa llevaba de 2 a 3 horas de búsqueda manual en múltiples fuentes, muchas de ellas portales del Estado que se caen o responden incompleto.',
  built:
    'Una plataforma que arma el informe automáticamente con 38 módulos de recolección: 6 integraciones por API y el resto scrapers con Playwright. Backend en FastAPI, frontend en React, datos en MySQL.',
  decisions: [
    {
      title: 'Fallos con prioridades.',
      body: 'Cada error se clasifica por tipo y solo se reintenta cuando tiene sentido, con un límite propio de cada scraper. Si un módulo secundario no se recupera, el informe sale igual a precio reducido; si falla uno fundamental, se marca como fallido y se reintegra el dinero.',
    },
    {
      title: 'Colas con Redis.',
      body: 'En lugar de lanzar los 38 scrapers a la vez, los informes se encolan por usuario y los scrapers se distribuyen según su peso, para correr varios en paralelo sin que los pesados frenen al resto.',
    },
    {
      title: 'Tests que no dependen de la red.',
      body: 'Los portales del Estado se caen seguido, así que la suite simula las respuestas HTTP y el navegador con mocks y fixtures de HTML y JSON guardados. Cubre el parseo y los casos de falla: portal caído, timeout, resultado incompleto y la diferencia entre "sin datos" y un error real. Los cobros y cupos de usuarios tienen tests de concurrencia contra un MySQL real.',
    },
  ],
  result: {
    before: 'De 2–3 horas a',
    highlight: '5–7 minutos',
    after: 'por informe. Más de 1.700 tests automatizados y CI en producción, con métricas y soporte continuo.',
  },
};

export type Project = {
  title: string;
  status: { label: string; live: boolean };
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  image: ImageMetadata | null;
  imageAlt: string;
  imagePlaceholder: string;
};

export const projects: Project[] = [
  {
    title: 'Steam Calculator & Tracker Argentina',
    status: { label: 'En producción', live: true },
    description:
      'Calcula el costo real de los juegos con impuestos locales y distintos métodos de pago. Caché en el backend para las cotizaciones del dólar, detección de descuentos y un bot de Discord que consume la misma API REST.',
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Discord API'],
    links: [{ label: 'Ver en vivo', href: 'https://che-steam.vercel.app' }],
    // TODO: captura real de che-steam.vercel.app (16:9).
    image: null,
    imageAlt: 'Captura de Steam Calculator & Tracker Argentina',
    imagePlaceholder: 'Captura de che-steam.vercel.app',
  },
  {
    title: 'DeudApp · Gestor de deudas y finanzas personales',
    status: { label: 'En producción', live: true },
    description:
      'Gestiona deudas, tarjetas y suscripciones: calcula cierres y vencimientos, importa gastos por CSV y muestra un dashboard por categorías con simulador de pagos. Autenticación JWT y validación con Zod.',
    stack: ['Node.js', 'Express', 'TypeScript', 'React', 'PostgreSQL', 'Prisma', 'Zod', 'TanStack Query'],
    links: [
      { label: 'Ver en vivo', href: 'https://deudas-ashen.vercel.app' },
      { label: 'Código', href: 'https://github.com/lnahuelfb/deudas-frontend' },
    ],
    // TODO: captura del dashboard con datos de prueba (16:9).
    image: null,
    imageAlt: 'Captura del dashboard de DeudApp',
    imagePlaceholder: 'Captura del dashboard, con datos de prueba',
  },
  {
    title: 'Turnealo · SaaS de turnos',
    status: { label: 'En producción', live: true },
    description:
      'Plataforma de reservas para negocios que trabajan con turnos: los clientes reservan solos, cada profesional tiene su agenda y sus servicios, y cada negocio tiene su propia página. Notificaciones con Web Push.',
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Supabase', 'Zod', 'Web Push'],
    // Repo privado: sumar { label: 'Código', href: '...' } si se hace público.
    links: [{ label: 'Ver en vivo', href: 'https://turnealo.com.ar' }],
    // TODO: captura de una página de negocio en Turnealo (16:9).
    image: null,
    imageAlt: 'Captura de Turnealo',
    imagePlaceholder: 'Captura de turnealo.com.ar',
  },
];

export const experience = [
  {
    period: 'Mayo 2026 – Presente',
    role: 'Full Stack Developer · Freelance',
    description:
      'Diseño, desarrollo y soporte de la plataforma de debida diligencia para un cliente confidencial (Python, React).',
  },
  {
    period: 'Enero 2025 – Mayo 2026',
    role: 'Full Stack Developer · TI Negocios',
    // TODO: sumar al final un resultado concreto, si lo tenés (por ejemplo una métrica o impacto).
    description:
      'Plataformas de licitaciones, evaluaciones psicométricas, validación de identidad e inventarios multi-sucursal (PHP, Vue.js, MySQL).',
  },
];

export const stack = [
  { category: 'Lenguajes', items: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
  { category: 'Backend', items: ['FastAPI', 'Node.js', 'Express', 'Prisma', 'SQLAlchemy', 'Zod', 'JWT'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'Zustand'] },
  { category: 'Datos y automatización', items: ['Playwright', 'Web scraping', 'Integración de APIs', 'Colas con Redis'] },
  { category: 'Bases de datos', items: ['PostgreSQL', 'MySQL'] },
  { category: 'Infraestructura y calidad', items: ['Docker', 'VPS', 'Git', 'GitHub Actions', 'Testing automatizado'] },
];

export const contact = {
  title: '¿Tu equipo pierde horas en procesos manuales o integraciones frágiles?',
  subtitle: 'Hablemos. Busco sumarme a un equipo, remoto o presencial en Buenos Aires.',
};

/** Lista los placeholders que siguen sin completar. */
export function pendingTodos(): string[] {
  const todos: string[] = [];
  if (!profile.email) todos.push('profile.email');
  if (!profile.cvUrl) todos.push('profile.cvUrl');
  if (!profile.photo) todos.push('profile.photo');
  projects.forEach((p) => {
    if (!p.image) todos.push(`projects["${p.title}"].image`);
  });
  return todos;
}
