# Automatizacion web - Desafio #1

Automatización de https://demoqa.com/books con Playwright, TypeScript y Gherkin (playwright-bdd). Reportes con Allure 3.

## Instalar

Node.js 22.18 o superior. Allure 3 no necesita Java.

```bash
npm ci
npx playwright install chromium
```

## Ejecutar

```bash
npm test                # todo, y crea el reporte Allure
npm test -- --open      # igual, y abre el reporte al terminar
npm run test:smoke      # solo @smoke
npm run test:login
npm run test:busqueda
npm run test:headed     # con navegador visible
npm run report          # abre el reporte de la última ejecución
```

## Reporte Allure

**Reporte web:** https://USUARIO.github.io/automatizacion-web-desafio-1/

GitHub Actions lo publica en cada push a `main`. Cada caso muestra sus pasos, la captura final y su historial, con enlaces a las ejecuciones anteriores (se conservan 20). La primera vez hay que activarlo: Settings > Pages > Deploy from a branch > `gh-pages`, carpeta `/ (root)`.

En local, cada ejecución crea `allure-report/<fecha>/index.html`, también si algún caso falla. Es un solo archivo: se puede enviar por correo y abrir con doble clic. Si un caso falla, incluye también video y traza.

## Configuración

Es opcional: copiar `.env.example` como `.env`. Ahí se cambia el ambiente (`TEST_ENV`, `BASE_URL`) y se puede poner un usuario propio. Sin usuario propio, la suite crea uno por API y lo borra al terminar.

Las trazas de los casos fallidos contienen la contraseña usada. No publicar reportes hechos con un usuario propio.

## Estructura

- `features/`: escenarios
- `src/pages/`: page objects
- `src/steps/`: pasos y aserciones
- `src/fixtures/`: páginas y usuario de prueba
- `src/api/`: usuario y catálogo por API
- `config/`: ambientes
- `docs/factibilidad-new-user.md`: estudio de New User

## Hallazgos

- **ISTQB Fundamentals no está en el catálogo.** El 24/12/2026 había 8 libros y ninguno coincide. Se usa como palabra inexistente; para la búsqueda positiva se usan libros reales.
- **La búsqueda sin resultados no muestra mensaje.** Solo queda la tabla vacía y "Page 1 of 0", así que se valida eso.
- **Hay varios botones con `id="submit"` en el perfil.** Se buscan por nombre.

## Limitaciones

DemoQA es público y compartido, por eso hay reintentos (1 en local, 2 en CI). Solo se prueba en Chromium, y las búsquedas suponen hasta 10 resultados, que es lo que cabe en una página.
