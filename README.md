# SoftwarebyIA — Landing page

One page de SoftwarebyIA construida con **Vite**, **HTML semántico** y **CSS puro** (sin frameworks CSS y sin SCSS).

## Comandos

```powershell
npm install       # instalar dependencias (solo Vite)
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # generar la versión de producción en dist/
npm run preview   # servir dist/ para comprobar el build
```

## Estructura

```
├─ index.html        # HTML semántico de la landing
├─ src/
│  ├─ styles.css     # variables de diseño + todos los estilos
│  └─ main.js        # interacción del formulario de contacto
└─ package.json
```

## Navegación por scroll

El menú utiliza anclas nativas (`#inicio`, `#servicios`, `#para-quien`, `#experiencia`, `#contacto`).
El desplazamiento animado se resuelve solo con CSS:

- `html { scroll-behavior: smooth; }` anima el desplazamiento.
- `scroll-margin-top` en las secciones evita que el header sticky tape el título de destino.
- `@media (prefers-reduced-motion: reduce)` desactiva la animación si el usuario lo prefiere.
- El enlace activo del menú se resalta con `:has(:target)`, también sin JavaScript.

## Variables de color

Las variables de color activas están en `src/styles.css` dentro de `:root`:

- `--sky-tint`
- `--light-*` (solo los 17 tokens de la paleta clara que se usan)
- `--dark-surface` y `--dark-on-surface` (fondo y texto del hero)

Además, hay alias semánticos (`--surface`, `--on-surface`, `--primary`, `--on-primary`, etc.) que
apuntan a la paleta clara. Las variables de paleta que no se usaban se eliminaron para no cargar
CSS muerto; si más adelante se añade un modo oscuro, habrá que definir los tokens oscuros que necesite.

## JavaScript

`src/main.js` solo gestiona la interacción del formulario de contacto:

- cambio de pestaña entre «Agendar llamada» y «Pedir presupuesto»;
- selección de horario;
- selección de chips de servicio;
- mensaje de confirmación al enviar cada formulario.

El scroll del menú no depende de JavaScript.

## Imágenes

Las imágenes viven en `src/assets/` y se referencian con rutas locales desde `index.html`:

- `src/assets/hero.jpg` → fotografía de fondo del hero.
- `src/assets/desarrollador.jpg` → retrato de la sección de experiencia.

Vite sirve estos archivos en desarrollo y los copia con hash a `dist/assets/` al compilar.
Si falta una imagen, el diseño muestra el fondo degradado de respaldo de esa zona.
Para cambiar una fotografía basta con sustituir el archivo manteniendo el mismo nombre.

Para usar imágenes locales, guárdalas en `public/img/` y cambia los `src` de `index.html` por
`/img/nombre-del-archivo.jpg`.
