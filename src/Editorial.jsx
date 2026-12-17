import { Fragment, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTools } from './herramientas/useTools'
import { useSeo } from './herramientas/useSeo'
import Catalogo from './herramientas/sections/Catalogo'
import news from './noticias.json'
import ApobPage from './apob/ApobPage'
import './editorial.css'

export function Navigation() {
  const {pathname} = useLocation()
  const apob = pathname.startsWith('/apob')
  return <><style>{'@media(max-width:830px){#root .cd-nav{flex-wrap:wrap;gap:14px}#root .cd-nav nav{order:3;width:100%;justify-content:space-between;gap:4px;font-size:clamp(11px,3.45vw,15px)}}'}</style><header className="cd-nav">
    <NavLink to="/" className="cd-logo"><i aria-hidden="true"/>CamiDevAI</NavLink>
    <nav aria-label="Principal">
      <NavLink to="/herramientas">Herramientas</NavLink>
      <NavLink to="/apob">Guías APOB</NavLink>
      <NavLink to="/noticias">Noticias</NavLink>
      <a href={import.meta.env.BASE_URL+'#cchia'}>CCHIA</a>
    </nav>
    <a className="cd-action" href={apob?'https://mega.apob.ai/Camidevai':'https://calendar.app.google/ZV6dGDV6JYxfs5sZ7'}>{apob?'Crear en APOB':'Agendar'} ↗</a>
  </header>
    <a className="cd-contact" href={import.meta.env.BASE_URL+'#formulario'} aria-label="Escríbeme · Cuéntanos tu proyecto">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M5 18a9 9 0 1 1 4 2L3 22z"/><path d="M8 10h8M8 14h5"/></svg>Escríbeme
    </a></>
}

function Directory(){
  const data = useTools()
  return <Catalogo {...data}/>
}

const covers=import.meta.glob('./covers/*.json',{import:'default'})
function Cover({item}){
  const [src,setSrc]=useState('')
  useEffect(()=>{
    let active=true
    const get=covers['./covers/'+item.cover+'.json']
    if(get) get().then(data=>{if(active)setSrc(data)}).catch(()=>{})
    return ()=>{active=false}
  },[item.cover])
  const position=item.panel==null?50:item.panel*50
  return <div className="cd-art">{src && <img loading="lazy" src={src} alt={item.alt||item.tool} style={{objectPosition:'50% '+position+'%'}}/>}</div>
}

function Promo({guides}){
  return <aside className="cd-promo" aria-label="Promoción de CamiDevAI">
    <div><span>Promoción de CamiDevAI</span>
    <b>{guides?'¿Quieres recrear los efectos de mis videos?':'¿Quieres llevar la IA a tu equipo?'}</b></div>
    {guides?<NavLink to="/apob">Ver guías APOB ↗</NavLink>:<a href={import.meta.env.BASE_URL+'#formulario'}>Consultar por talleres ↗</a>}
  </aside>
}

function Feed(){
  const [filter,setFilter]=useState('Todas')
  const items=news.filter(n=>filter==='Todas'||filter===n.price)
  return <main className="cd-feed">
    <div className="cd-tabs" aria-label="Precio de la función" role="group">
      {['Todas','Gratis','Con plan gratis','De pago'].map(p=><button key={p} aria-pressed={filter===p} onClick={()=>setFilter(p)}>{p}</button>)}
    </div>
    {!items.length && <p>Aún no hay noticias con este precio.</p>}
    {items.map((n,i)=><Fragment key={n.url}><article>
      <Cover item={n}/>
      <div><div className="cd-meta"><time dateTime={n.date}>{new Date(n.date+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric'})}</time><strong>{n.tool}</strong><small>{n.price}</small></div>
      <h2>{n.title}</h2><p>{n.summary}</p><a href={n.url} target="_blank" rel="noopener noreferrer">Ver anuncio oficial ↗</a></div>
    </article>{i<items.length-1 && i%5===1 && <Promo guides={i%10===1}/>}</Fragment>)}
  </main>
}

export default function Editorial({page}){
  const isNews=page==='noticias', guides=page==='apob'
  const title=isNews?'Noticias de IA':guides?'Guías APOB':'Herramientas de IA'
  useSeo({title:title+' · CamiDevAI',description:isNews?'Novedades de IA con ejemplos, precios y fuentes oficiales.':guides?'Guías prácticas de creación con APOB.':'Busca herramientas de IA por categoría y aprende con videos.'})
  return <div className="cd-page">
    <Navigation/>
    <div className="cd-intro">
      <small>{isNews?'Noticias de IA':guides?'Guías APOB':'Herramientas de IA'}</small>
      <h1>{isNews?'Lo nuevo ':guides?'Así lo ':'Elige tu '}<em>{isNews?'en IA.':guides?'hice.':'herramienta.'}</em></h1>
      <p>{isNews?'Qué cambió, cuánto cuesta y cómo podrías usarlo.':guides?'Elige un efecto y sigue la guía paso a paso.':'Busca por tarea o categoría y mira cómo se usa.'}</p>
    </div>
    {isNews?<Feed/>:guides?<ApobPage/>:<Directory/>}
    <footer className="cd-end"><a href={import.meta.env.BASE_URL}>← CamiDevAI</a><a href={guides?'#contacto-apob':import.meta.env.BASE_URL+'#formulario'}>Escríbeme ↗</a></footer>
  </div>
}
