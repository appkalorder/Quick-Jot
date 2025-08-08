# Quick Jot

Aplicación web progresiva (PWA) para tomar notas rápidas, desarrollada con Material Design Lite (MDL), JavaScript y Service Worker.

## Características

- **Interfaz moderna:** Maquetada con Material Design Lite.
- **Agregar notas:** Permite crear y visualizar notas de manera sencilla.
- **Persistencia local:** Las notas se almacenan en `localStorage` y se mantienen tras recargar la página.
- **PWA:** Instalación en escritorio/móvil, funcionamiento offline y notificaciones.
- **Soporte para Service Worker:** Archivos cacheados para acceso sin conexión.

## Estructura del proyecto

```
TAREA1/
│
├── index.html
├── manifest.webmanifest.json
├── sw.js
├── package.json
├── README.md
└── src/
    ├── css/
    │   └── app.css
    ├── js/
    │   └── app.js
    └── img/
        └── icons/
            ├── icon-144x144.png
            ├── icon-192x192.png
            ├── icon-256x256.png
            ├── icon-384x384.png
            └── icon-512x512.png
```

## Instalación y uso

1. **Clona el repositorio:**
   ```sh
   git clone https://github.com/appkalorder/Quick-Jot
   cd TAREA1
   ```

2. **Instala dependencias (opcional, solo si usas http-server):**
   ```sh
   npm install
   ```

3. **Inicia el servidor de desarrollo:**
   ```sh
   npm start
   ```
   O usa cualquier servidor estático (por ejemplo, la extensión Live Server de VS Code).

4. **Abre la app en tu navegador:**
   ```
   http://localhost:8080
   ```

## Uso de la aplicación

- Haz clic en el botón flotante "+" para agregar una nueva nota.
- Completa el formulario y guarda la nota.
- Las notas se mostrarán en la pantalla principal.
- Puedes instalar la app desde el banner o el menú del navegador.
- Funciona offline después de la primera carga.

## PWA y Service Worker

- El archivo `manifest.webmanifest.json` define los metadatos de la app.
- El archivo `sw.js` gestiona el cacheo y la funcionalidad offline.
- Al instalar la app, se muestra una notificación de confirmación (si el usuario lo permite).

## Créditos

- Material Design Lite: https://getmdl.io/
- Iconos: Google Material Icons

---