# Vinos de Argentina

Catálogo y guía de vinos argentinos, en vivo en https://famatias.github.io/Vinos_Argentina/

## Qué es hoy (2026)

Aplicación **Angular 22 standalone** sin backend ni registro: catálogo de 42 vinos de bodegas reales con filtros por región, varietal y tipo, búsqueda, fichas, favoritos en el navegador, mapa SVG de regiones y una guía completa para principiantes y para quien viene del vino español: tipos de vino, varietales comparados sin equivalencias falsas, cómo leer una etiqueta argentina, temperatura de servicio, copas, maridaje con asado y empanadas, y glosario.

Sin precios, añadas ni premios inventados: las fichas describen estilo de cepa y bodega.

## Arquitectura

- `catalogo/` — código fuente Angular (componentes standalone, signals, FormsModule). Datos locales tipados en el componente; favoritos en `localStorage`.
- `docs/` — build de producción servido por GitHub Pages (rama `root`, carpeta `/docs`).
- Compilar: `cd catalogo && npm install && npx ng build` genera `../docs`.

## Historia del proyecto

Este proyecto nació en 2023 mientras estudiaba Desarrollo Web: un e-commerce con Angular 14 en `Vinos Argentina Front/` y Spring Boot 2.5 + MySQL en `Vinos Argenina Back/` (con el typo histórico incluido), más la documentación UML en `Documentation/`. Quedó parado un tiempo, como me pasó con varios proyectos de esa época, y en diciembre de 2026 lo retomé, lo actualicé y lo publiqué como el catálogo que se ve hoy. El código original se conserva intacto, tal cual estaba, como historia del aprendizaje; dependía de una API en `localhost:8080`, por eso la versión 2026 funciona sin backend.

## Autor

Fabricio Matías Toso — https://famatias.github.io/
