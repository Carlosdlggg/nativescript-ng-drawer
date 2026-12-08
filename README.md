# NativeScript + Angular — Drawer Navigation con módulo Noticias

Proyecto del módulo 2 del curso **Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux** (Coursera – Universidad Austral).

Basado en el template oficial [`template-drawer-navigation-ng`](https://github.com/NativeScript/template-drawer-navigation-ng).

## Cómo correrlo

```bash
npm install
ns run android   # o: ns run ios
```

## Dónde está cada punto de la consigna

| # | Requisito | Archivo(s) |
|---|-----------|-----------|
| 1 | Basado en el template drawer-navigation-ng, enrutador modularizado por features | `src/app/app-routing.module.ts` (lazy loading de `home`, `browse`, `search`, `featured`, `settings`, `noticias`) |
| 2 | Al menos 2 componentes nuevos | `src/app/noticias/noticias-listado/` y `src/app/noticias/noticia-detalle/` |
| 3 | Nuevo módulo de feature | `src/app/noticias/noticias.module.ts` |
| 4 | Submódulo de ruteo para el nuevo módulo | `src/app/noticias/noticias-routing.module.ts` (`forChild`, rutas `''` y `detalle/:id`) |
| 5 | Navegación integrada al side drawer | `src/app/app.component.html` (ítem **Noticias**) |
| 6 | Service nuevo con inyección de dependencias global | `src/app/domain/noticias.service.ts`, registrado en `providers` de `src/app/app.module.ts` e inyectado en ambos componentes |
| 7 | Vista con `*ngFor` | `src/app/noticias/noticias-listado/noticias-listado.component.html` |
| 8 | CSS con sobrecarga de nombres Android / iOS | `noticias-listado.component.android.css` y `noticias-listado.component.ios.css` (+ `src/app.android.scss` / `src/app.ios.scss`) |
| 9 | Ícono personalizado en App_Resources | `App_Resources/Android/src/main/res/drawable-*/noticias_icon.png` y `App_Resources/iOS/Assets.xcassets/noticias_icon.imageset/` (se usa con `res://noticias_icon`) |
| 10 | Asignar valor a una variable solo en Android | `noticias-listado.component.ts` → `if (isAndroid) { this.plataforma = 'Android' }` |
