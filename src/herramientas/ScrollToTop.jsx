import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Respeta los enlaces a secciones y vuelve al inicio cuando cambia la ruta. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView({ behavior: 'auto' })
    else window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}
