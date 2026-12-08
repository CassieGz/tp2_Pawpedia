### 🐾 Pawpedia

Catálogo de razas de perros que consume The Dog API. Permite ver una foto random, generar la ficha técnica de una raza al azar y explorar todas las razas con buscador y filtro por tamaño, origen o temperamento.

## Funcionalidades:
- Perrito random: muestra una imagen aleatoria y se puede regenerar con un botón.
- Ficha técnica random: nombre, temperamento y origen de una raza elegida al azar.
- Explorador de razas: listado completo con foto, temperamento, origen, altura, peso y esperanza de vida.
- Buscador: filtra por nombre, origen o temperamento (con debounce para no filtrar en cada tecla).
- Filtro por tamaño: pequeño, mediano o grande, según la altura de la raza.
## Tecnologías
- HTML, CSS y JavaScript (vanilla)
- Vite (proyecto multipágina)
- Bootstrap
- The Dog API
- Vercel (hosting y función serverless)

## Cómo funciona la API key?
The Dog API exige una API key para consultar las razas (/v1/breeds). Para que la key no quede expuesta en el navegador, la página nunca la usa: llama a /api/breeds, y un proxy agrega la key por detrás.

- Navegador → /api/breeds (proxy, con la key) → The Dog API
- En producción (Vercel): el proxy es la función api/breeds.js, que lee DOG_API_KEY de las variables de entorno del proyecto.
- En desarrollo (local): el proxy lo hace Vite, configurado en vite.config.js, y lee la key del archivo .env.

## Instalación y uso
- Cloná el repositorio e instalá las dependencias:
```bash
git clone https://github.com/CassieGz/tp2_Pawpedia.git
cd tp2_Pawpedia
npm install
```
- Conseguí tu API key gratuita en https://www.thedogapi.com/.
- Copiá el archivo de ejemplo y pegá tu key:
```bash
cp .env.example .env
```
- En tu archivo .env copiado:
```bash
DOG_API_KEY=tu_key_aca
```
- Levantá el servidor de desarrollo:
```bash
npm run dev
```
- Abrí la dirección que muestra la terminal (normalmente http://localhost:5173).

- En Windows, si PowerShell bloquea npm, ejecutá una vez
```bash
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned.
```
## Despliegue en Vercel
- Importá el repositorio en Vercel.
- En Settings → Environments → Production → Environment Variables. Agregá una nueva variable de entorno y agregá DOG_API_KEY con tu key.
Hacé el deploy. Cada git push a main redeploya automáticamente.

## Estructura
```text
├── api/
│   └── breeds.js        # Función serverless (proxy con la key)
├── src/
│   ├── css/style.css
│   └── js/              # app.js, categorias.js, global.js
├── index.html           # Perrito random + ficha técnica
├── categorias.html      # Explorador con buscador y filtros
├── vite.config.js       # Proxy de desarrollo
├── .env.example         # Variables necesarias (ejemplo sin api key)
└── package.json
```
# Autora:
Casandra González · GitHub