# Baldor Trainer

App web completa para practicar Aritmética y Álgebra con ejercicios de opción múltiple inspirados en el estilo clásico de Baldor, sin copiar contenido literal protegido.

## Funcionalidades

- React + Vite + Tailwind CSS.
- Materias: Aritmética y Álgebra.
- Temas: fracciones, porcentajes, regla de tres, problemas, ecuaciones, sistemas, productos notables, factorización, cocientes notables y fracciones algebraicas.
- Modos:
  - Práctica sin tiempo.
  - Práctica con tiempo.
  - Simulador de examen: 20 preguntas y 60 minutos.
- Feedback inmediato en práctica.
- Botón “Ver explicación” cuando se falla.
- Explicaciones paso a paso y referencia aproximada tipo Baldor 4ta edición.
- Análisis inteligente por tema y habilidad.
- Áreas a reforzar y recomendaciones personalizadas.
- Botón “Practicar mis errores”.
- Historial, estadísticas, logros, sonidos opcionales, modo oscuro y localStorage.

## Instalar

```bash
npm install
```

## Ejecutar

```bash
npm run dev
```

Abre la URL local que muestre Vite, normalmente `http://localhost:5173`.

## Compilar

```bash
npm run build
```

## Servir la build localmente

```bash
npm run serve:dist
```

Abre `http://127.0.0.1:4173`.

## Publicar y compartir

La app ya quedó lista para desplegarse en `Vercel` o `Netlify`.

### Paso previo: subir a GitHub

Si todavía no tienes el proyecto en GitHub:

1. Crea un repositorio nuevo en GitHub.
2. En tu computadora, abre esta carpeta en una terminal:

```bash
cd C:\Users\Home\Documents\Codex\2026-04-22-quiero-que-crees-una-app-web
```

3. Ejecuta:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin TU_URL_DEL_REPO
git push -u origin main
```

Si Git no está instalado, descárgalo desde:
[https://git-scm.com/download/win](https://git-scm.com/download/win)

### Opción 1: Vercel

1. Crea una cuenta en [Vercel](https://vercel.com/).
2. Sube este proyecto a GitHub.
3. En Vercel elige **Add New Project**.
4. Importa el repositorio.
5. Vercel detectará Vite automáticamente.
6. Publica el proyecto.

Te dará un enlace público tipo:

```text
https://baldor-trainer.vercel.app
```

### Opción 2: Netlify

1. Crea una cuenta en [Netlify](https://www.netlify.com/).
2. Sube este proyecto a GitHub.
3. En Netlify elige **Add new site**.
4. Importa el repositorio.
5. Usa estos valores si te los pide:

```text
Build command: npm run build
Publish directory: dist
```

6. Publica el sitio.

### Importante

- El historial, usuarios y estadísticas se guardan en `localStorage`.
- Eso significa que cada compañero tendrá su propio progreso en su propio navegador.
- No necesitan instalar nada si entras por el link público.

## Estructura

```text
src/
  App.jsx
  main.jsx
  styles.css
  data/questions.js
  utils/analysis.js
  utils/storage.js
scripts/
  serve-dist.mjs
```

## Nota de contenido

Los ejercicios incluidos son originales y equivalentes en estilo, dificultad y planteamiento clásico. Las referencias de página son aproximadas y sirven como guía temática de estudio.
