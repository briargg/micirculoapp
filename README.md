# MiCirculo — proyecto React + Vite

Proyecto organizado con React, React Router y Vite PWA. Incluye inicio, credencial digital, Turismo y Campos. Turismo y Campos utilizan datos de demostración (mock); no realizan reservas ni guardan información de campos en un backend.

## Requisitos
- Node.js LTS (incluye npm).
- Conexión a Internet para instalar dependencias.

## Ejecutar en Visual Studio Code
1. Descomprimí el ZIP.
2. Abrí la carpeta `micirculo` en Visual Studio Code.
3. En Terminal > Nueva terminal, ejecutá:

   ```bash
   npm install
   npm run dev
   ```

4. Abrí la dirección local que muestra Vite (normalmente `http://localhost:5173`).

## Generar versión para publicar
```bash
npm install
npm run build
npm run preview
```
La carpeta `dist/` es la salida de producción. En Vercel, configurá **Build Command** `npm run build` y **Output Directory** `dist`.

## Importante antes de producción
- El proxy `/apicspfa` de `vite.config.js` funciona en desarrollo/preview local; no es un proxy de servidor para un despliegue estático en Vercel. Para producción configurá una API/backend o una regla de rewrites segura.
- La credencial envía el email y la contraseña a `https://cspfa2020.dyndns.org` mediante la ruta de proxy local. Confirmá que la API esté disponible, que acepte el formato esperado y que tenga HTTPS/CORS correctamente configurado.
- El proyecto guarda el token y una copia de los datos de credencial en `localStorage`. Para uso real, revisá la política de sesión y los datos personales expuestos en el QR antes de publicarlo.
- Los destinos turísticos, importes, valoraciones y campos que aparecen son datos de demostración, no disponibilidad ni precios confirmados.
- La sección Turnero y la página Descargar App siguen siendo pantallas provisionales.
- Los logos PNG incluidos son iconos iniciales con las letras “MC”; reemplazalos por el logo institucional aprobado si corresponde.

## Estructura
- `src/components/`: navegación, portada, tarjetas, pie y aviso de instalación.
- `src/pages/`: rutas de cada sección.
- `src/modules/credencial/`: acceso y credencial digital.
- `src/modules/turismo/`: exploración de destinos de demostración.
- `src/modules/campos/`: módulo de campos con datos de demostración.
- `src/styles/`: estilos generales y de componentes.
