# Sitio de Lic. Florencia Suarez

Sitio estático en HTML y CSS. GitHub Pages lo publica tal cual, sin paso de compilación.

## Cómo editar el contenido

El texto de la página está en `index.html`. Cada sección tiene un `id` (`sobre-mi`, `clinica`, `deporte`, `laboral`, `como-trabajo`, `preguntas`, `contacto`) para ubicarla rápido.

Los datos de contacto que se usan en todo el sitio:

- WhatsApp: `+54 9 11 3958-7378` → `https://wa.me/5491139587378`
- Correo: `psiflorenciasuarez@gmail.com`
- Instagram: `https://www.instagram.com/psi.florenciasuarez/`
- LinkedIn: `https://www.linkedin.com/in/florenciasuarezpsi/`

Si cambiás un teléfono, un enlace o una matrícula, actualizalo también en el pie de página, en el bloque de contacto, en los botones de WhatsApp y en `js/main.js`.

La sección Empezá (`#contacto`) arma enlaces de WhatsApp. Los formularios de equipos y capacitaciones no guardan datos: `js/main.js` solo construye el mensaje y abre `wa.me`.

Los estilos están en `css/styles.css`. Los colores de marca son mostaza (clínica), naranja (deporte), azul petróleo (laboral) y gris grafito (piezas generales).

## Foto profesional

La foto está en el hero y en Sobre mí, dentro de `index.html`. Los archivos web son:

- `assets/img/florencia-suarez.jpg` y `.webp` (800 × 1000)
- `assets/img/florencia-suarez-480.jpg` y `.webp` (versión chica)
- `assets/og-image.jpg` (imagen para redes, 1200 × 630)

El texto alternativo es `Lic. Florencia Suarez, psicóloga`. Si cambiás la foto, reemplazá esos archivos y actualizá también la imagen de Open Graph.

## Publicación

El archivo `CNAME` apunta el sitio a `psiflorenciasuarez.com`. El DNS de ese dominio todavía hay que configurarlo.

No hace falta Jekyll: el archivo `.nojekyll` evita que GitHub Pages procese el sitio con ese generador.

