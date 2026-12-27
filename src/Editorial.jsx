import { Fragment, useRef, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useTools } from './herramientas/useTools'
import { useSeo } from './herramientas/useSeo'
import Catalogo from './herramientas/sections/Catalogo'
import news from './noticias.json'
import driveResources from './drive-resources.json'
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
  return <><section className="cd-drive-syntx" id="recursos-syntx" aria-labelledby="syntx-heading"><header><div><h2 id="syntx-heading">Guías y recursos de SYNTX</h2><p>Todos los archivos públicos de la carpeta original ({driveResources.syntx.length}).</p></div><a href="https://drive.google.com/drive/folders/18NX_XZzsoNDmBxW42a7WWboz_LEZrABi" target="_blank" rel="noopener noreferrer">Abrir carpeta Drive ↗</a></header><div className="cd-drive-syntx-grid">{driveResources.syntx.map(resource => <a key={resource.id} href={resource.url} target="_blank" rel="noopener noreferrer"><small>{resource.type}</small><strong>{resource.title}</strong><span aria-hidden="true">↗</span></a>)}</div></section><Catalogo {...data}/></>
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

function Story({item}){
  const dialog=useRef(null)
  const [file,setFile]=useState(null)
  const [preview,setPreview]=useState('')
  const [message,setMessage]=useState('')
  useEffect(()=>{
    if(!file)return
    const url=URL.createObjectURL(file)
    setPreview(url)
    return ()=>URL.revokeObjectURL(url)
  },[file])
  async function open(){
    dialog.current.showModal()
    setMessage('')
    if(file)return
    try{
      const image=new Image()
      image.src=await covers['./covers/'+item.cover+'.json']()
      await image.decode()
      const canvas=document.createElement('canvas')
      canvas.width=1080
      canvas.height=1920
      const ctx=canvas.getContext('2d')
      const ink='#211a2b', violet='#602ed1'
      ctx.fillStyle='#faf8f2'
      ctx.fillRect(0,0,1080,1920)
      function label(text,x,y,size,color,width){
        ctx.font='bold '+size+'px Arial, sans-serif'
        ctx.fillStyle=color
        ctx.fillText(text,x,y,width)
      }
      label('@camidevai',76,282,48,violet,430)
      label(new Date(item.date+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'long',year:'numeric'}),578,278,31,ink,424)
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(76,332,928,618,54)
      ctx.clip()
      const h=image.height/(item.panel==null?1:3)
      ctx.drawImage(image,0,(item.panel??0)*h,image.width,h,76,332,928,618)
      ctx.restore()
      ctx.fillStyle='#ffda61'
      ctx.fillRect(76,1000,336,72)
      label(item.price,98,1050,36,ink,292)
      label(item.tool,448,1051,44,violet,556)
      let lines=[]
      let size=96
      do {
        ctx.font='bold '+size+'px Arial, sans-serif'
        lines=['']
        for(const word of item.title.split(/\s+/)){
          const i=lines.length-1
          const next=(lines[i]+' '+word).trim()
          if(lines[i] && ctx.measureText(next).width>928)lines.push(word)
          else lines[i]=next
        }
        if(lines.length*size*1.1<=415)break
        size-=3
      }while(size>24)
      lines.forEach((line,i)=>label(line,76,1120+size+i*size*1.1,size,ink,928))
      label('NOTICIAS DE IA   /   CAMIDEVAI',76,1620,34,violet,928)
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
      if(!blob)throw Error()
      setFile(new File([blob],'CamiDevAI-'+item.cover+(item.panel==null?'':'-'+item.panel)+'.png',{type:'image/png'}))
    }catch{setMessage('No se pudo crear la imagen. Cierra y vuelve a intentarlo.')}
  }
  const shareable=file && navigator.share && navigator.canShare?.({files:[file]})
  async function share(){
    try{await navigator.share({files:[file]})}
    catch(err){if(err.name!=='AbortError') setMessage('Descarga el PNG y ábrelo desde Historias en Instagram.')}
  }
  return <>
    <button type="button" className="story-button" onClick={open}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".5"/></svg>Compartir como historia</button>
    <dialog className="story-box" ref={dialog} aria-label="Historia de Instagram">
      <button type="button" className="story-close" onClick={()=>dialog.current.close()}>Cerrar ×</button>
      {preview?<img src={preview} alt={item.title}/>:!message && 'Preparando historia…'}
      {preview && <div>{shareable && <button type="button" className="story-button" onClick={share}>Compartir imagen</button>}
      <a href={preview} download={file.name}>Descargar PNG</a></div>}
      <p role="status">{message || (preview && (shareable?'Elige Instagram y luego Historias. Si no aparece, descarga la imagen y súbela desde tu galería.':'Descarga la imagen y selecciónala en Instagram desde Crear historia.'))}</p>
    </dialog>
  </>
}

function Feed(){
  const [filter,setFilter]=useState('Todas')
  const items=news.filter(n=>filter==='Todas'||filter===n.price)
  return <main className="cd-feed">
    <style>{`
    .story-button,.story-close{border:none;border-radius:40px;background:#eee6ff;color:#5425b9;font:600 14px Arial;display:flex;align-items:center;gap:8px;cursor:pointer;padding:12px 18px;margin-top:20px}
    .story-button:hover,.story-button:focus-visible{background:#5928c5;color:white}
    .story-box{border:0;border-radius:22px;background:#faf8f2;color:#211a2b;text-align:center;padding:16px;width:min(92vw,420px);max-height:92dvh;margin:auto}
    .story-box::backdrop{background:#180b32aa}
    .story-box img{height:min(56vh,135vw);width:auto;margin:auto;border-radius:14px;box-shadow:0 2px 16px #22114322}
    .story-box .story-close{margin:0 0 12px auto;padding:9px 14px}
    .story-box div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:14px;margin-top:16px}
    .story-box .story-button{margin:0;background:#5928c5;color:white}
    .cd-feed .story-box p{font-size:14px;margin:12px auto 0}
    `}</style>
    <div className="cd-tabs" aria-label="Precio de la función" role="group">
      {['Todas','Gratis','Con plan gratis','De pago'].map(p=><button key={p} aria-pressed={filter===p} onClick={()=>setFilter(p)}>{p}</button>)}
    </div>
    {!items.length && <p>Aún no hay noticias con este precio.</p>}
    {items.map((n,i)=><Fragment key={n.url}><article>
      <Cover item={n}/>
      <div><div className="cd-meta"><time dateTime={n.date}>{new Date(n.date+'T12:00:00').toLocaleDateString('es-CL',{day:'numeric',month:'short',year:'numeric'})}</time><strong>{n.tool}</strong><small>{n.price}</small></div>
      <h2>{n.title}</h2><p>{n.summary}</p><a href={n.url} target="_blank" rel="noopener noreferrer">Ver anuncio oficial ↗</a><Story item={n}/></div>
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
