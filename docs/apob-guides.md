# Guías APOB

La ruta `/apob` contiene el catálogo de guías PDF de CamiDevAI.

- Datos: `src/apob/guides.json` (título, categoría editorial, resumen, fecha de incorporación a Drive y enlace original).
- Portadas: `public/apob/<id-de-drive>.webp`, miniaturas de las portadas de los PDF, guardadas localmente para evitar depender del acceso a imágenes de Drive.
- Filtros: temática, búsqueda sin distinción de tildes/mayúsculas, orden por fecha o título. Estado compartible en la URL.
- Accesos desde la navegación principal y la página de herramientas.
- GitHub Pages sirve un índice en `/apob/` para permitir acceso directo.

## Incorporar otra guía

1. Revisar el PDF y verificar su acceso público. Los nuevos PDF también pueden alojarse en `public/apob/`.
2. Agregar una entrada en `guides.json` con su ID y URL pública (Drive o PDF alojado en la página), fecha, título, descripción y una categoría existente.
3. Guardar su portada como `public/apob/<id>.webp`.
4. Compilar y publicar en la rama `prochechando.ai`. Los totales y filtros se calculan desde los datos.

La lista editorial de PDF se complementa con `src/drive-resources.json`, que contiene los archivos públicos de APOB, SYNTX y CCHIA. Solo se agregan archivos cuyo acceso público se ha verificado; los materiales que no son PDF aparecen separados. Los documentos de descuento no garantizan una promoción vigente. El catálogo se actualiza manualmente; consultar la carpeta original para ver las incorporaciones posteriores.

La guía «Convierte las piedras en tu castillo» se aloja en `public/apob/Guia_APOB_Castillo_CamiDevAI.pdf`, con su portada local y enlace público directo.
