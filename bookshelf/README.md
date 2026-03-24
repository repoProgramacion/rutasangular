# BookShelf Angular 21 (Routing + Signals)

Aplicacion practica basada en la guia del PDF: catalogo de libros con rutas lazy, parametros dinamicos, `signal`, `computed`, `effect`, servicios y guards.  
No tiene persistencia: todo vive en memoria.

## 1) Tecnologias usadas

- Angular `21.x` standalone
- Angular Router con `loadComponent` (lazy loading por pagina)
- Signals (`signal`, `computed`, `effect`)
- Guards funcionales (`CanActivateFn`)
- Control flow moderno (`@if`, `@for`)

## 2) Como se creo el proyecto (paso a paso)

1. Crear proyecto base:

```bash
npx @angular/cli@21 new bookshelf --routing --standalone --style=css --ssr=false
```

2. Generar capas principales:

```bash
npx ng generate interface models/book --type=model
npx ng generate interface models/user --type=model
npx ng generate service services/book --skip-tests
npx ng generate service services/auth --skip-tests
npx ng generate guard guards/auth --skip-tests
npx ng generate component pages/home --skip-tests
npx ng generate component pages/book-list --skip-tests
npx ng generate component pages/book-detail --skip-tests
npx ng generate component pages/add-book --skip-tests
npx ng generate component pages/stats --skip-tests
npx ng generate component pages/login --skip-tests
```

3. Configurar rutas lazy en `app.routes.ts` y registrar router en `app.config.ts`.
4. Implementar servicio de libros con estado reactivo y metodos de negocio.
5. Implementar servicio de autenticacion en memoria y guards.
6. Conectar componentes de pagina con rutas, `routerLink` y `Router.navigate`.

## 3) Arquitectura aplicada

Arquitectura simple por capas:

- **Presentacion (UI):** `src/app/pages/*` y `app.ts` + `app.html`.
- **Aplicacion (estado/logica):** `src/app/services/book.service.ts`, `src/app/services/auth.service.ts`.
- **Dominio (modelos):** `src/app/models/book.model.ts`, `src/app/models/user.model.ts`.
- **Navegacion y seguridad:** `src/app/app.routes.ts`, `src/app/guards/*.ts`.

Regla principal: los componentes no modifican colecciones directamente, usan metodos del servicio.

## 4) Componentes y responsabilidades

- `Home`: resumen del catalogo y accesos rapidos.
- `BookList`: filtros por texto/genero y acciones de disponibilidad.
- `BookDetail`: lee `:id` desde ruta, muestra detalle y relacionados.
- `AddBook`: formulario con `signals` y alta de libro.
- `Stats`: metricas derivadas y top 3.
- `Login`: login demo (lector/admin) sin backend.
- `App` (root): navbar global, estado de sesion y `router-outlet`.

## 5) Rutas del ejercicio

- `/inicio` -> Home
- `/libros` -> Catalogo
- `/libros/:id` -> Detalle dinamico
- `/agregar` -> Formulario (protegida con `authGuard`)
- `/estadisticas` -> Estadisticas (protegida con `authGuard` + `adminGuard`)
- `/login` -> Login demo
- `''` y `'**'` -> redireccion a `/inicio`

## 6) Donde se usan Signals, Computed y Effect

- `BookService`:
  - `signal`: lista de libros, filtros.
  - `computed`: total, disponibles, promedio, filtrados, generos.
  - `effect`: log de cambios de estado.
- `BookDetail`:
  - `computed`: libro actual y relacionados.
  - `effect`: log de navegacion por `:id`.
- `Stats`:
  - `computed`: agrupaciones, top 3, porcentaje.
  - `effect`: actualiza `document.title`.
- `AuthService`:
  - `signal`: usuario actual.
  - `computed`: autenticado, admin, nombre visible.

## 7) Como ejecutar

```bash
npm install
npm start
```

Abrir: `http://localhost:4200`

## 8) Prueba funcional rapida

1. Entrar a `/inicio`.
2. Ir a `/libros` y usar filtros.
3. Abrir un detalle `/libros/:id`.
4. Intentar `/agregar` sin login (redirige a `/login`).
5. Login como lector: permite `/agregar`.
6. Login como admin: habilita `/estadisticas`.
7. Agregar/eliminar/toggle y ver cambios reactivos instantaneos.

## 9) Comandos utiles

```bash
npm run build
npm test
```
