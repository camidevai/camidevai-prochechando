import { useState } from 'react'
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
  return <header className="cd-nav">
    <NavLink to="/" className="cd-logo"><i aria-hidden="true"/>CamiDevAI</NavLink>
    <nav aria-label="Principal">
      <NavLink to="/herramientas">Herramientas</NavLink>
      <NavLink to="/apob">Guías APOB</NavLink>
      <NavLink to="/noticias">Noticias</NavLink>
    </nav>
    <a className="cd-action" href={apob?'https://mega.apob.ai/Camidevai':'https://calendar.app.google/ZV6dGDV6JYxfs5sZ7'}>{apob?'Crear en APOB':'Agendar'} ↗</a>
  </header>
}

function Directory(){
  const data = useTools()
  return <Catalogo {...data}/>
}

function Feed(){
  const [filter,setFilter]=useState('Todas')
  const items=news.filter(n=>filter==='Todas'||filter===n.price)
  return <main className="cd-feed">
    <div className="cd-tabs" aria-label="Precio de la función" role="group">
      {['Todas','Gratis','Con plan gratis','De pago'].map(p=><button key={p} aria-pressed={filter===p} onClick={()=>setFilter(p)}>{p}</button>)}
    </div>
    {!items.length && <p>Aún no hay noticias con este precio.</p>}
    {items.map(n=><article key={n.url}>
      <div><time dateTime={n.date}>{new Date(n.date+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric'})}</time><strong>{n.tool}</strong><small>{n.price}</small></div>
      <div><h2>{n.title}</h2><p>{n.summary}</p><a href={n.url} target="_blank" rel="noopener noreferrer">Ver anuncio oficial ↗</a></div>
    </article>)}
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
