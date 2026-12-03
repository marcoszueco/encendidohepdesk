# Encendido de luces en Helpdesk · esPublico

Página web del encendido de luces de Navidad del departamento de Helpdesk de esPublico.

Incluye:

- Foto central con un difuminado suave y laterales rellenos con una copia ambiental desenfocada.
- Guirnalda de bombillas de colores parpadeantes, generada de forma responsive y siempre encendida.
- Nieve suave y ambiental.
- Título y subtítulo con tipografías **Cinzel** y **Cormorant Garamond**.
- Cuenta atrás grande para el encendido: **viernes 4 de diciembre a las 10:00**.
- Diseño adaptable a móvil, tablet y escritorio.
- Respeto por la preferencia `prefers-reduced-motion`.

## Estructura

```
.
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   ├── favicon.svg
│   │   └── fondo-fallback.svg
│   └── js/
│       └── main.js
├── public/
│   └── fondo.jpg          ← tu foto de fondo (añádela con este nombre)
├── package.json
├── vercel.json
├── .gitignore
└── README.md
```

## Añadir la foto de fondo

Guarda la foto como:

```
public/fondo.jpg
```

La web la usará automáticamente: la foto se muestra centrada y a tamaño contenido, con un difuminado suave y los laterales rellenos por una copia ambiental muy desenfocada. Mientras no exista, se muestra un fondo abstracto de respaldo con la misma estética.

> Consejo: la foto puede ser vertical u horizontal. Funciona mejor si la zona central está relativamente despejada para que el título y el contador se lean bien.

## Ver la web en local

Con Node.js instalado:

```bash
npm run dev
```

Abre `http://localhost:3000`.

También puedes abrir `index.html` directamente en el navegador, aunque se recomienda usar el servidor local para que las rutas funcionen exactamente igual que en producción.

## Publicar en Vercel

La web es 100 % estática, no necesita compilación.

1. Entra en [vercel.com](https://vercel.com) e inicia sesión con GitHub.
2. Pulsa **Add New → Project**.
3. Importa el repositorio `encendidohepdesk`.
4. En la configuración del proyecto:
   - **Framework Preset:** `Other`
   - **Build Command:** dejar vacío
   - **Output Directory:** dejar vacío (raíz del repositorio)
5. Pulsa **Deploy**.

Cada `git push` a la rama `main` volverá a desplegar la web automáticamente.

## Personalización rápida

- **Colores de las bombillas:** en `assets/js/main.js`, array `BULB_COLORS`, y en `assets/css/styles.css`, bloques `.bulb[data-color="..."]`.
- **Velocidad del parpadeo:** variables `--dur` y `--delay` que se asignan en `assets/js/main.js` y la animación `twinkle` en `styles.css`.
- **Tipografías:** en `index.html`, enlace de Google Fonts, y variables `--font-display`, `--font-serif` y `--font-sans` en `styles.css`.
- **Foto central y relleno lateral:** clases `.background-photo` y `.background` en `styles.css`.
- **Intensidad del blur:** propiedad `filter` de `.background-photo` (foto central) y `.background` (relleno lateral) en `styles.css`.
- **Fecha del contador:** constante `eventDate` en `assets/js/main.js` y texto `<time>` en `index.html`.
- **Textos:** directamente en `index.html`.

---

Hecho con cariño por Helpdesk · esPublico. Feliz Navidad.
