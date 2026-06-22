# Coffee Mug — Prueba de concepto AR web

Visualización 3D y realidad aumentada con React, Vite y `@google/model-viewer`.

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
```

## Colocar el modelo 3D

Copia tu archivo GLB en:

```
public/models/mug.glb
```

Ruta servida por Vite: `/models/mug.glb`

> Si ya tienes `mug.glb` en la raíz del proyecto, muévelo a `public/models/mug.glb`.

## Desarrollo local

```bash
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

Para probar AR en móvil desde la misma red:

1. Ejecuta `npm run dev` (el servidor escucha en todas las interfaces).
2. Abre en el móvil `http://<IP-de-tu-PC>:5173`.

## Build de producción

```bash
npm run build
npm run preview
```

## Deploy en GitHub Pages

El proyecto está listo para publicarse en `https://<usuario>.github.io/<repo>/`.

### Primera vez

1. Crea un repositorio en GitHub (por ejemplo `vr-concept`).
2. Sube el código a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<usuario>/vr-concept.git
   git push -u origin main
   ```
3. En el repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

El workflow `.github/workflows/deploy.yml` construye y publica automáticamente en cada push a `main`.

### Probar el build de Pages en local

```bash
npm run build:pages
npm run preview
```

> Si el repo tiene otro nombre, cambia `build:pages` en `package.json` o usa:
> `VITE_BASE_PATH=/tu-repo/ npm run build`

### AR en producción

GitHub Pages sirve por **HTTPS**, necesario para AR en móvil. Los archivos `.usdz` deben estar en el repo (en `public/models/`). Tras cambiar escalas en `products.ts`, ejecuta `npm run prepare-models` y sube los `.usdz` actualizados antes del deploy.

## Safari iOS (Quick Look AR)

Para que AR funcione bien en iPhone:

1. **HTTPS obligatorio en producción**  
   Quick Look y WebXR requieren contexto seguro. En local, Safari iOS suele aceptar `localhost`; en red local usa HTTPS (por ejemplo con un túnel tipo ngrok o un certificado local).

2. **`ar-modes` incluye `quick-look`**  
   El componente usa `ar-modes="webxr scene-viewer quick-look"` para activar AR nativo en iOS.

3. **USDZ obligatorio en Chrome iOS**  
   Chrome en iPhone **no** genera USDZ automáticamente desde GLB. Debes servir un archivo estático en `public/models/mug.usdz` con `ios-src` en `<model-viewer>` (ya configurado).

   Para regenerar USDZ desde el GLB (requiere Docker):
   ```bash
   docker run --rm -v $(pwd)/public/models:/usr/app marlon360/usd-from-gltf:latest mug.glb mug.usdz
   ```

4. **No verás permiso de cámara en iOS**  
   En iPhone, AR usa **Quick Look** (ARKit nativo), no la cámara del navegador. Al pulsar "Ver en AR" se abre el visor AR de Apple.

5. **Safari iOS vs Chrome iOS**  
   Safari puede convertir GLB→USDZ al vuelo; Chrome exige `ios-src` con URL estática.

6. **Meta viewport**  
   Ya configurado en `index.html` con `viewport-fit=cover` para pantalla completa en dispositivos con notch.

5. **Interacción táctil**  
   `touch-action="pan-y"` evita conflictos con el scroll de la página mientras se rota el modelo.

6. **Permisos de cámara**  
   En iOS, el usuario debe aceptar acceso a cámara al entrar en AR.

## Android (Chrome)

Chrome usa WebXR o Scene Viewer según el dispositivo. El mismo `ar-modes` cubre ambos casos.

## Estructura del proyecto

```
vr-concept/
├── public/
│   ├── models/
│   │   └── mug.glb          ← modelo GLB (vista 3D)
│   │   └── mug.usdz         ← modelo USDZ (AR en iOS/Chrome)
│   └── poster/
│       └── mug-poster.svg
├── src/
│   ├── components/
│   │   ├── ARViewer.tsx
│   │   └── ARViewer.css
│   ├── types/
│   │   └── model-viewer.d.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```
