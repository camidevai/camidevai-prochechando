import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSeo } from '../herramientas/useSeo'
import ContactForm from '../ContactForm'
import '../sections.css'
import guides from './guides.json'
import './apob.css'
import './apob-overhaul.css'

const categories = ['Todas', 'Primeros pasos', 'Transformaciones', 'Cine e historias', 'Efectos y trends', 'Imagen y estilo', 'Publicidad y 3D']
const featured = [guides[0], guides[1], guides.find(g => g.category === 'Primeros pasos')].filter(Boolean)
const starterCategories = [
  { icon: '🚀', label: 'Empieza desde cero', value: 'Primeros pasos' },
  { icon: '🎬', label: 'Crea historias', value: 'Cine e historias' },
  { icon: '✨', label: 'Transfórmate', value: 'Transformaciones' },
  { icon: '⚡', label: 'Haz efectos virales', value: 'Efectos y trends' },
]
const normalize = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const asset = (path) => `${import.meta.env.BASE_URL}${path}`
const coverAsset = (guide) => guide.coverUrl || asset(`apob/${guide.id}.${guide.coverExt || 'webp'}`)
const folder = 'https://drive.google.com/drive/folders/1DeTZjeO4HDFXhQj6th7mqZxr79yPNCmB'
const additionalFiles = [
  {
    "id": "1PAeluBX-1AVqpnSr8gLxaAe3vv21FY27",
    "title": "paso_a_paso_apob.md",
    "url": "https://docs.google.com/document/d/1PAeluBX-1AVqpnSr8gLxaAe3vv21FY27/edit?usp=drivesdk&ouid=110140035596305333623&rtpof=true&sd=true",
    "type": "Markdown"
  },
  {
    "id": "1K6qjRnZCdSxhjE6KQx2AeV3iDe1lYgng",
    "title": "CamiDevAI_zombis_subtitulos_sin_voz.mp4",
    "url": "https://drive.google.com/file/d/1K6qjRnZCdSxhjE6KQx2AeV3iDe1lYgng/view?usp=drivesdk",
    "type": "Video"
  },
  {
    "id": "1IBZPR6_W423PxJ0XH0JUd4VxFuVp8K2xbYwVF40IIG8",
    "title": "CODIGO DESCUENTO 15 %",
    "url": "https://docs.google.com/document/d/1IBZPR6_W423PxJ0XH0JUd4VxFuVp8K2xbYwVF40IIG8/edit?usp=drivesdk",
    "type": "Documento"
  },
  {
    "id": "18zkKhmmeTyBQofAvxKlsS7mPDYIDYEJY",
    "title": "TALLER MAQUILLAJE TEMUCO.jpeg",
    "url": "https://drive.google.com/file/d/18zkKhmmeTyBQofAvxKlsS7mPDYIDYEJY/view?usp=drivesdk",
    "type": "Imagen"
  },
  {
    "id": "1PXWFOyOOJ1CxmOXf2nc5fud_bYMnd6Jbkc_k4M6Lpt8",
    "title": "PROMPT PARA CREAR MUÑECA",
    "url": "https://docs.google.com/document/d/1PXWFOyOOJ1CxmOXf2nc5fud_bYMnd6Jbkc_k4M6Lpt8/edit?usp=drivesdk",
    "type": "Documento"
  }
]
const dateLabel = (date) => new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))

function GuideCard({ guide, index }) {
  const [cover, setCover] = useState('local')
  return <article className="ap-guide">
    <a className="ap-guide-cover" href={guide.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir guía: ${guide.title}`}>
      {cover !== 'fallback' ? <img src={cover === 'local' ? coverAsset(guide) : `https://drive.google.com/thumbnail?id=${encodeURIComponent(guide.id)}&sz=w600`} alt={`Portada de ${guide.title}`} loading={index < 3 ? 'eager' : 'lazy'} width="600" height="850" onError={() => setCover(current => current === 'local' ? 'drive' : 'fallback')} /> : <span className="ap-cover-fallback">APOB<span>{guide.title}</span></span>}
      <span className="ap-pdf">PDF ↗</span>
      <span className="ap-cover-cta">Ver guía paso a paso ↗</span>
    </a>
    <div className="ap-guide-content">
      <span className="ap-category">{guide.category}</span>
      <h3><a href={guide.url} target="_blank" rel="noopener noreferrer">{guide.title}</a></h3>
      <p>{guide.description}</p>
      <div className="ap-card-bottom"><time dateTime={guide.date}>{dateLabel(guide.date)}</time><a href={guide.url} target="_blank" rel="noopener noreferrer" aria-label={`Leer ${guide.title}`}>Leer guía <span aria-hidden="true">↗</span></a></div>
    </div>
  </article>
}

function HeroCover({ guide, className }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`${className} ap-hero-cover-fallback`}>
        <span>GUÍA CREATIVA · APOB</span>
        <strong>{guide.title}</strong>
        <small>CAMIDEVAI ✦</small>
      </div>
    : <img className={className} src={coverAsset(guide)} alt="" onError={() => setFailed(true)} />
}

export default function ApobPage() {
  useSeo({ title: 'Guías APOB paso a paso | CamiDevAI', description: 'Aprende a crear videos con IA con las guías de CamiDevAI. Explora tutoriales APOB, transformaciones, efectos, historias y prompts paso a paso.' })
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const category = categories.includes(params.get('categoria')) ? params.get('categoria') : 'Todas'
  const sort = ['recientes', 'antiguas', 'az'].includes(params.get('orden')) ? params.get('orden') : 'recientes'
  function update(key, value) {
    setParams((current) => { const next = new URLSearchParams(current); if (!value || value === 'Todas' || (key === 'orden' && value === 'recientes')) next.delete(key); else next.set(key, value); return next }, { replace: true })
  }
  const visible = guides.filter(g => (category === 'Todas' || g.category === category) && normalize(`${g.title} ${g.category} ${g.description} ${g.fileName}`).includes(normalize(query.trim()))).sort((a, b) => sort === 'az' ? a.title.localeCompare(b.title, 'es') : sort === 'antiguas' ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date))
  return <div className="apob-page">
    <a className="ap-skip" href="#guias">Ir a las guías</a>
    <header className="ap-nav"><Link className="ap-brand" to="/">CamiDevAI<span>✦</span></Link><nav aria-label="Navegación de guías"><Link to="/">Inicio</Link><Link to="/herramientas">Herramientas</Link><a className="ap-nav-active" href="#guias">Guías APOB</a><a href="#contacto-apob">Clases y charlas</a></nav><a className="ap-button ap-button-small" href="https://mega.apob.ai/Camidevai" target="_blank" rel="noopener noreferrer">Crear en APOB ↗</a></header>
    <main>
      <section className="ap-hero">
        <div className="ap-hero-copy"><span className="ap-eyebrow"><span /> EL LABORATORIO CREATIVO DE CAMIDEVAI</span><h1>¿Viste mis videos?<br /><em>Así los hice.</em></h1><p>Aprende a crear escenas cinematográficas, transformaciones y efectos con IA. Elige una idea, descubre los prompts y dale tu propio estilo.</p><div className="ap-hero-actions"><a className="ap-button" href="#destacadas">Ver proyectos y guías <span>↓</span></a><span className="ap-hero-note">{guides.length} guías PDF<br /><b>Ideas para poner en práctica</b></span></div><a className="ap-hero-contact-link" href="#contacto-apob">¿Quieres clases de IA o una charla? Escríbeme ↗</a><div className="ap-hero-meta"><span>01. Elige una idea</span><span>02. Sigue la guía</span><span>03. Dale tu estilo</span></div></div>
        <div className="ap-hero-art" aria-hidden="true"><div className="ap-orbit" /><span className="ap-art-spark">✦</span><HeroCover className="ap-hero-cover ap-hero-cover-back" guide={guides[1]} /><HeroCover className="ap-hero-cover ap-hero-cover-front" guide={guides[0]} /><span className="ap-art-label">DE UNA IDEA A LA ACCIÓN <b>PROCHECHANDO ✦</b></span></div>
      </section>
      <section className="ap-quick-start" aria-labelledby="ap-start-title">
        <div className="ap-quick-wrap"><span className="ap-eyebrow">EMPIEZA POR AQUÍ</span><h2 id="ap-start-title">¿Qué te gustaría crear hoy?</h2><p>No necesitas saber por dónde empezar. Elige una idea y encuentra su guía.</p>
          <div className="ap-quick-grid">{starterCategories.map(c => <button type="button" key={c.value} onClick={() => { update('categoria', c.value); document.getElementById('guias')?.scrollIntoView({ behavior:'smooth' }) }}>
            <span aria-hidden="true">{c.icon}</span><strong>{c.label}</strong><span aria-hidden="true">↗</span>
          </button>)}</div>
        </div>
      </section>
      <section className="ap-featured" id="destacadas" aria-labelledby="ap-featured-title">
        <div className="ap-featured-head"><div><span className="ap-eyebrow">IDEAS PARA INSPIRARTE</span><h2 id="ap-featured-title">De una idea a tu propio video ✦</h2><p>Tres proyectos para inspirarte antes de explorar la biblioteca completa.</p></div><a href="#guias">Todas las guías ↓</a></div>
        <div className="ap-featured-grid">{featured.map((g,i) => <article className="ap-feature-card" key={g.id}>
          <a href={g.url} target="_blank" rel="noopener noreferrer" className="ap-feature-image"><img src={coverAsset(g)} alt={`Portada de ${g.title}`} loading="lazy" onError={e => { const img = e.currentTarget; if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.src = `https://drive.google.com/thumbnail?id=${encodeURIComponent(g.id)}&sz=w600` } else { img.style.display = "none" } }} /></a>
          <div className="ap-feature-body"><span>{i === 2 ? 'PARA COMENZAR' : g.category}</span><h3>{g.title}</h3><p>{g.description}</p><a href={g.url} target="_blank" rel="noopener noreferrer">Aprender a hacerlo ↗</a></div>
        </article>)}</div>
        <div className="ap-three-steps"><h3>Tu primera creación en tres pasos</h3><ol>
          <li><strong>Elige una idea</strong><span>Encuentra el estilo que quieres recrear.</span></li>
          <li><strong>Sigue la guía</strong><span>Prepara imágenes, prompts y escenas.</span></li>
          <li><strong>Dale tu toque</strong><span>Anima en APOB y comparte tu resultado.</span></li>
        </ol></div>
      </section>
      <section className="ap-library" id="guias" aria-labelledby="ap-library-title"><div className="ap-section-head"><div><span className="ap-eyebrow">APRENDE. EXPERIMENTA. CREA.</span><h2 id="ap-library-title">Encuentra tu próxima creación<span>✦</span></h2></div><a className="ap-drive-link" href={folder} target="_blank" rel="noopener noreferrer">Ver carpeta en Drive ↗</a></div>
        <div className="ap-toolbar"><div className="ap-search"><span aria-hidden="true">⌕</span><label className="ap-sr" htmlFor="ap-search">Buscar guías</label><input id="ap-search" type="search" value={query} onChange={e => update('q', e.target.value)} placeholder="Busca una idea: transformación, cine, 3D…" /></div><div className="ap-sort"><label htmlFor="ap-sort">Ordenar por</label><select id="ap-sort" value={sort} onChange={e => update('orden', e.target.value)}><option value="recientes">Más recientes</option><option value="antiguas">Más antiguas</option><option value="az">Título: A–Z</option></select></div></div>
        <div className="ap-filters" role="group" aria-label="Filtrar por temática">{categories.map(c => <button key={c} aria-pressed={category === c} className={category === c ? 'is-active' : ''} onClick={() => update('categoria', c)}>{c}<span>{c === 'Todas' ? guides.length : guides.filter(g => g.category === c).length}</span></button>)}</div>
        <div className="ap-results"><p role="status" aria-live="polite">{visible.length} {visible.length === 1 ? 'guía para explorar' : 'guías para explorar'}</p>{(query || category !== 'Todas' || sort !== 'recientes') && <button onClick={() => setParams({}, { replace: true })}>Limpiar filtros ×</button>}</div>
        {visible.length ? <div className="ap-grid">{visible.map((g, i) => <GuideCard key={g.id} guide={g} index={i} />)}</div> : <div className="ap-empty"><span>✦</span><h3>Probemos con otra idea</h3><p>No encontramos guías con estos filtros. Prueba otra palabra o explora todas las categorías.</p><button className="ap-button" onClick={() => setParams({}, { replace: true })}>Ver todas las guías</button></div>}
      </section>
      <section className="ap-library" id="otros-archivos" aria-labelledby="ap-other-title">
        <div className="ap-section-head"><div><span className="ap-eyebrow">CARPETA DE DRIVE</span><h2 id="ap-other-title">Otros archivos<span>✦</span></h2><p>Materiales adicionales en la carpeta original, separados de las guías PDF. Su acceso depende de los permisos de Google Drive.</p></div><a className="ap-drive-link" href={folder} target="_blank" rel="noopener noreferrer">Abrir carpeta completa ↗</a></div>
        <div className="ap-grid">{additionalFiles.map(f => <article className="ap-guide" key={f.id}><div className="ap-guide-content"><span className="ap-category">{f.type}</span><h3><a href={f.url} target="_blank" rel="noopener noreferrer">{f.title}</a></h3><div className="ap-card-bottom"><a href={f.url} target="_blank" rel="noopener noreferrer">Abrir archivo ↗</a></div></div></article>)}</div>
      </section>
      <ContactForm variant="apob" />
      <section className="ap-bottom-cta"><span>¿YA TIENES UNA IDEA?</span><h2>Ahora te toca crear a ti.</h2><p>Abre la guía que más te guste y dale tu propio giro.</p><a className="ap-button" href="https://mega.apob.ai/Camidevai" target="_blank" rel="noopener noreferrer">Abrir APOB con CamiDevAI ↗</a></section>
    </main>
    <footer className="ap-footer"><Link to="/herramientas" className="ap-browse-tools">Explora otras herramientas IA ↗</Link><Link className="ap-brand" to="/">CamiDevAI<span>✦</span></Link><p>Procesando y echándole ganas al mismo tiempo.</p><a href={folder} target="_blank" rel="noopener noreferrer">Guías originales en Drive ↗</a><small>© {new Date().getFullYear()} CamiDevAI · Guías paso a paso</small></footer>
  </div>
}
