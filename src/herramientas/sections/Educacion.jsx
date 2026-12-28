import { Link } from 'react-router-dom'
import driveResources from '../../drive-resources.json'
import guides from '../../apob/guides.json'

// Carpetas públicas y catálogos de tutoriales.
const DRIVE_TUTORIALS = [
  {
    tool: 'APOB',
    route: '/apob',
    count: guides.length + driveResources.apob.length,
    url: 'https://drive.google.com/drive/folders/1DeTZjeO4HDFXhQj6th7mqZxr79yPNCmB?usp=sharing',
    note: 'Material paso a paso para crear videos con avatares en APOB.',
  },
  {
    tool: 'SYNTX',
    anchor: 'recursos-syntx',
    files: driveResources.syntx,
    url: 'https://drive.google.com/drive/folders/18NX_XZzsoNDmBxW42a7WWboz_LEZrABi?usp=sharing',
    note: 'Guía para aprovechar los más de 90 modelos de IA de SYNTX.',
  },
]

const RESOURCES = [
  {
    type: 'Tutoriales',
    icon: 'play',
    title: 'Videotutoriales en Instagram',
    text: 'Publicamos guías cortas mostrando cómo usar cada herramienta paso a paso, en español y al grano.',
    cta: 'Ver en Instagram',
    href: 'https://www.instagram.com/camidevai',
    external: true,
  },
  {
    type: 'Descargables',
    icon: 'folder',
    title: 'Tutoriales de APOB y SYNTX',
    text: 'Descarga el material completo donde te enseño a usar APOB y SYNTX. Consulta las guías y materiales de cada carpeta pública.',
    cta: 'Ver material',
    href: '#tp-tutoriales',
    external: false,
  },
  {
    type: 'Asesorías',
    icon: 'cap',
    title: 'Formación para equipos',
    text: 'Capacitamos a tu equipo para adoptar IA con criterio: qué usar, cómo integrarla y cómo medir resultados.',
    cta: 'Conoce nuestros servicios',
    href: '/',
    external: false,
    route: true,
  },
]

function Icon({ name }) {
  const p = {
    play:   <><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></>,
    folder: <><path d="M4 4h6l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /></>,
    cap:    <><path d="M22 10L12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></>,
  }[name]
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
  )
}

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function ResourceCta({ r }) {
  if (r.route) return <Link to={r.href} className="tp-edu__link">{r.cta} →</Link>
  if (r.external)
    return (
      <a className="tp-edu__link" href={r.href} target="_blank" rel="noopener noreferrer">
        {r.cta} →
      </a>
    )
  return (
    <button className="tp-edu__link" onClick={() => scrollTo(r.href.replace('#', ''))}>
      {r.cta} →
    </button>
  )
}

export default function Educacion() {
  return (
    <section id="tp-educacion" className="s-section tp-edu">
      <div className="s-container">
        <header className="s-header">
          <span className="s-kicker">📚 Formación</span>
          <h2 className="s-title">
            Aprende <span className="svc-hl">Inteligencia Artificial</span>
          </h2>
          <p className="svc-intro">
            Además de descubrir herramientas, puedes aprender a usarlas con videos
            y guías prácticas. Empieza por un proyecto concreto y sigue avanzando.
          </p>
        </header>

        <div className="tp-edu__grid">
          {RESOURCES.map((r) => (
            <article key={r.title} className="tp-edu__card">
              <div className="tp-edu__top">
                <span className="tp-edu__ico"><Icon name={r.icon} /></span>
                <span className="tp-edu__type">{r.type}</span>
              </div>
              <strong className="tp-edu__title">{r.title}</strong>
              <p className="tp-edu__text">{r.text}</p>
              <ResourceCta r={r} />
            </article>
          ))}
        </div>

        <div className="tx-featured-guide">
          <div><span>LABORATORIO CREATIVO</span><h3>¿Quieres crear videos con IA?</h3><p>Explora las guías de CamiDevAI organizadas por ideas y con instrucciones paso a paso.</p></div>
          <Link to="/apob" className="tp-btn tp-btn--primary">Explorar guías APOB ↗</Link>
        </div>
        {/* Material complementario en Drive */}
        <div id="tp-tutoriales" className="tp-tutoriales">
          <div className="tp-tutoriales__head">
            <h3 className="tp-tutoriales__title">Material de tutoriales</h3>
            <p className="tp-tutoriales__sub">
              Explora los archivos de las carpetas públicas de Drive. Las guías APOB
              tienen su propia biblioteca organizada por temática.
            </p>
          </div>

          <div className="tp-tutoriales__grid">
            {DRIVE_TUTORIALS.map((t) => (
              <article className="tp-drive" id={t.anchor} key={t.tool}>
                <header className="tp-drive__head">
                  <div className="tp-drive__titles">
                    <span className="tp-drive__badge">{t.files?.length ?? t.count} recursos</span>
                    <h3 className="tp-drive__title">Cómo usar {t.tool}</h3>
                  </div>
                  <a className="tp-drive__open" href={t.url} target="_blank" rel="noopener noreferrer">Abrir en Drive ↗</a>
                </header>
                <p className="tp-drive__note">{t.note}</p>
                {t.route ? (
                  <div className="tp-drive__catalog">
                    <Link className="tp-btn tp-btn--primary" to={t.route}>Ver todas las guías y archivos ↗</Link>
                  </div>
                ) : (
                  <ul className="tp-drive__files" aria-label={`Archivos de ${t.tool}`}>
                    {t.files.map(file => (
                      <li key={file.id}>
                        <a href={file.url} target="_blank" rel="noopener noreferrer">
                          <span><small>{file.type}</small><strong>{file.title}</strong></span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
