# 02 - Decisiones tecnicas

Argumentar una decision tecnica significa explicar por que elegiste una herramienta, estructura o solucion y que beneficio aporto al proyecto.

## Tabla de decisiones

| Decision tecnica | Por que la tome | Beneficio para el proyecto | Evidencia |
|---|---|---|---|
| Usar Bootstrap | Acelera el diseño responsive con componentes listos | Interfaz consistente y adaptable a diferentes pantallas | index.html / src/css/styles.css |
| Usar JSON Server | Permite CRUD sin backend real | Persistencia de datos para visitantes, mejoras, checklist y decisiones | db.json + llamadas en src/js/api.js |
| Separar archivos JS por modulos | Mantener el codigo organizado y mantenible | Facilita lectura y escalabilidad del proyecto | Estructura src/js/*.js |
| Crear validaciones antes de guardar datos | Evitar datos incompletos o invalidos | Calidad de la info mostrada en el dashboard | src/js/validaciones.js + docs/05-informe-incremento.md |
| Usar SweetAlert2 | Mejor UX con confirmaciones/alertas modernas | Reduce errores y hace mas clara la accion de eliminar | src/js/validaciones/confirmarAccion + evidencias/pruebas |
| Usar Chart.js | Graficar intereses de forma simple | Dashboard visual para la exposicion | src/js/dashboard.js |
| Generar informe PDF | Entregar evidencia en formato descargable | Soporte para defensa tecnica y registro del estado | src/js/informePdf.js + boton "Generar informe final PDF" |
| Documentar con README | Asegurar claridad para evaluacion | Facilita entender el proyecto y correr la entrega | README_ENTREGA.md + docs/ |

## Decision mas importante

La decision tecnica mas importante fue **usar JSON Server como base de datos y API REST**. Esto permite que el proyecto no sea solo una maqueta: los registros del formulario persisten en `db.json`, el dashboard se actualiza con datos reales y el usuario puede demostrar CRUD (crear y eliminar) sin necesidad de un backend complejo.

## Decision que cambiarias

Si volviera a desarrollar el proyecto, cambiaria la parte de **generacion de PDF** para mejorar la calidad del renderizado y soportar paginacion mas robusta. Con la captura actual con html2canvas + jsPDF puede haber variaciones en el tamaño/recorte del contenido dependiendo del contenido y el escalado.


