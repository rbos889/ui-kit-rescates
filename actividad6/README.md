# Actividad 6 · Rescate Animal

Descarga la rama feature/responsive-layout, extrae el ZIP y abre dashboard.html en esta carpeta. No requiere instalación ni servidor.

- dashboard.html muestra cuatro fichas enlazadas a los registros.
- reportar.html permite probar la validación y el reinicio con datos ficticios. reporte.js evita el envío. No se guardan datos.
- rescates.html conserva siete campos por caso y transforma las filas en fichas en móvil.
- index.html muestra el catálogo del UI Kit y style.css reúne los componentes y las reglas de distribución.

## Pruebas

Con F12, activa el modo de dispositivos y compara 390 × 844, 820 × 1180 y 1366 × 900. Prueba también 767 y 768 px. El menú pasa de columna a fila y el formulario de una a dos columnas. Verifica que el ancho del documento coincida con el ancho visible. Abre cada ficha y prueba el formulario vacío, completo y restablecido.

Validación con el Nu Html Checker del W3C desde la carpeta de la actividad (requiere Java y vnu.jar):

    java -jar vnu.jar --also-check-css *.html style.css

## Origen

Adaptación de las [páginas de la Unidad 2](https://github.com/rbos889/maquetacion-html) con los componentes del UI Kit de la Actividad 5. El inicio se convirtió en el Dashboard. Los ejemplos de Quito son datos académicos.
