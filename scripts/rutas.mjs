// GitHub Pages no conoce las rutas de React: sin estas copias, abrir /sabores o /comunidad da 404
import { copyFileSync, mkdirSync } from 'node:fs'

for (const ruta of ['sabores', 'comunidad']) {
  mkdirSync(`dist/${ruta}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${ruta}/index.html`)
}
