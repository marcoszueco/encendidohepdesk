# Encendido de luces en Helpdesk · esPublico

Página web del encendido de luces de Navidad del departamento de Helpdesk de esPublico.

Incluye:

- Fondo fotográfico difuminado (blur) con degradados de respaldo.
- Guirnalda de bombillas de colores parpadeantes, generada de forma responsive.
- Nieve suave y ambiental.
- Título y subtítulo con tipografías **Cinzel** y **Cormorant Garamond**.
- Interruptor para encender/apagar las luces.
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
├── .gitignore
└── README.md
```

## Añadir la foto de fondo

Guarda la foto como:

```
public/fondo.jpg
```

La web la usará automáticamente, aplicándole el difuminado, el oscurecido y el efecto de movimiento lento. Mientras no exista, se muestra un fondo abstracto de respaldo con la misma estética.

> Consejo: usa una foto horizontal, idealmente de al menos 1920 px de ancho y con la zona central relativamente despejada para que el texto se lea bien.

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
- **Intensidad del blur:** propiedad `filter` de `.background` en `styles.css`.
- **Textos:** directamente en `index.html`.

---

Hecho con cariño por Helpdesk · esPublico. Feliz Navidad.
