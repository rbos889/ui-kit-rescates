# Rescate Animal | UI Kit

[Abrir la demostración](https://rbos889.github.io/ui-kit-rescates/)

Biblioteca de componentes visuales reutilizables para un sistema de gestión de rescates de animales. Desarrollada con HTML5 y CSS3 puro, sin frameworks ni dependencias externas. Actividad 5.

## Estructura

- `index.html`: demostración de la paleta y los componentes.
- `style.css`: variables, estilos comunes, variantes, estados y diseño responsive.
- `README.md`: documentación básica.

## Cómo ejecutar

Abre `index.html` en un navegador moderno. No es necesario instalar dependencias ni iniciar un servidor. Los datos de los animales son ficticios y los botones son demostrativos: este proyecto no implementa lógica de negocio ni almacenamiento de datos.

## Design System

| Variable | Color | Uso |
|---|---|---|
| `--color-primary` | `#14665E` | Acción principal |
| `--color-secondary` | `#475569` | Acción secundaria |
| `--color-success` | `#166534` | Éxito / prioridad baja |
| `--color-error` | `#B42318` | Peligro / prioridad alta |
| `--color-warning` | `#92400E` | Advertencia / prioridad media |

Las variables se definen en `:root`. La tipografía utiliza fuentes del sistema y todos los elementos aplican `box-sizing: border-box`.

## Guía de componentes

### Botones

Combina la clase común `btn` con una variante: `btn-primary`, `btn-secondary` o `btn-danger`.

```html
<button type="button" class="btn btn-primary">Registrar rescate</button>
<button type="button" class="btn btn-secondary">Ver detalles</button>
<button type="button" class="btn btn-danger">Eliminar caso</button>
```

### Formularios

Usa `form-group` para agrupar la etiqueta y el campo; `form-control` aplica los estilos compartidos a `input` y `select`. Mantén la asociación entre `for` e `id`.

```html
<div class="form-group">
  <label for="animal">Nombre del animal</label>
  <input class="form-control" id="animal" name="animal" type="text">
</div>
<div class="form-group">
  <label for="especie">Especie</label>
  <select class="form-control" id="especie" name="especie">
    <option value="perro">Perro</option>
    <option value="gato">Gato</option>
  </select>
</div>
```

### Tarjetas

Usa `animal-card` para representar cada caso y `card-grid` para organizar varias tarjetas.

```html
<article class="animal-card">
  <span class="badge badge-high">Urgencia alta</span>
  <h3>Max</h3>
  <p>Perro adulto que requiere atención veterinaria.</p>
</article>
```

### Alertas (badges)

Combina `badge` con `badge-high`, `badge-medium`, `badge-low` o `badge-neutral`.

```html
<span class="badge badge-high">Alta</span>
<span class="badge badge-medium">Media</span>
<span class="badge badge-low">Baja</span>
```

## Accesibilidad y adaptabilidad

- Etiquetas visibles asociadas a campos de formulario y navegación mediante teclado.
- Indicadores de foco mediante `:focus` y `:focus-visible`.
- Estados comunicados mediante texto y color, no solo color.
- Botones y controles con altura mínima de 44 px.
- CSS Grid, Flexbox y media queries para ajustar el diseño a pantallas pequeñas.
- Respeto por la preferencia `prefers-reduced-motion`.

## Técnicas CSS aplicadas

Variables personalizadas, modelo de cajas, reutilización de clases base, selectores de hijos directos (`>`), `:is()`, `:where()`, `:not()`, pseudoclases (`:hover`, `:focus`, `:focus-visible`, `:active`, `:focus-within`), pseudoelemento `::before`, sombras y bordes redondeados.

## Cómo comprobar el diseño

1. Abre index.html y pulsa Tab para recorrer los enlaces, botones y campos. El contorno indica qué elemento recibirá la siguiente acción.
2. Escribe Luna, elige Gato y cambia la urgencia. Los datos de la demostración se mantienen solo en la página abierta.
3. Reduce el ancho de la ventana. Las tarjetas pasan de tres columnas a dos al llegar a 850 px y a una a partir de 600 px hacia abajo.
4. Para añadir un caso, copia un article de la cuadrícula y actualiza el código, el nombre, los detalles, la etiqueta y el texto del botón.
