# 01 - Guion de exposicion final

La exposicion debe ser clara, ordenada y demostrativa.

## 1. Saludo e introduccion

Hola, soy [TU NOMBRE] y hoy presento el proyecto **Feria Rural Digital Pro**. Este sitio permite gestionar el registro de visitantes de una feria rural, visualizar estadisticas en un dashboard y documentar el avance del proyecto con checklist, decisiones tecnicas y un informe final en PDF.

## 2. Nombre del proyecto

**Feria Rural Digital Pro**

## 3. Problema o necesidad que resuelve

En ferias rurales, el registro de asistentes suele hacerse de manera manual (papel o calculos), lo que dificulta el seguimiento, la generacion de estadisticas y la toma de decisiones para futuras ediciones. El proyecto digitaliza el proceso y centraliza la informacion para verla de forma clara y ordenada.

## 4. Publico objetivo

Este proyecto esta pensado para organizadores de ferias rurales y equipos que necesiten registrar visitantes y luego interpretar sus intereses para mejorar la feria.

## 5. Tecnologias utilizadas

- **HTML**: estructura semantica del sitio y secciones para registrar, mostrar datos y guiar la exposicion.
- **CSS + Bootstrap**: estilos base y diseño responsive (cards, tablas, formularios y layout).
- **JavaScript**: validaciones, llamadas a API, manejo del DOM, y generacion del PDF.
- **Vite**: empaquetado y entorno de desarrollo con recarga en caliente.
- **JSON Server**: simulacion de API REST para persistir datos en `db.json`.
- **SweetAlert2**: alertas y confirmaciones (por ejemplo, eliminar visitantes).
- **Chart.js**: grafico de barras con los intereses registrados.
- **jsPDF/html2canvas**: captura del contenido del dashboard para crear el informe final PDF.

| Tecnologia | Uso en el proyecto |
|---|---|
| HTML | Estructura semantica del sitio |
| CSS | Personalizacion adicional |
| JavaScript | Logica del frontend |
| Vite | Build y desarrollo del proyecto |
| JSON Server | Persistencia de datos (CRUD) |
| Bootstrap | Responsive y componentes UI |
| SweetAlert2 | Confirmaciones y mensajes |
| Chart.js | Grafico de intereses |
| jsPDF/html2canvas | Generacion de informe PDF |

## 6. Demostracion funcional

Durante la demo mostraremos:

- [x] Inicio del sitio
- [x] Formulario
- [x] Tabla de registros
- [x] JSON Server (mostrando que guarda datos en `db.json`)
- [x] Dashboard
- [x] Checklist final
- [x] Decisiones tecnicas
- [x] Mejora continua
- [x] Informe final PDF

## 7. Pruebas realizadas

- Validacion de campos obligatorios del formulario (errores visibles y no se guarda si hay datos incompletos).
- Validacion de telefono con regla de **exactamente 10 digitos**.
- Eliminacion de registros con confirmacion usando SweetAlert2.
- Actualizacion del dashboard y del resumen del informe despues de guardar/eliminar.
- Generacion del PDF desde la seccion `#informeFinal`.

## 8. Errores o retos corregidos

Un reto fue mejorar la integridad de datos: la validacion de telefono permitia valores incompletos. Se corrigio exigiendo exactamente 10 digitos y se actualizo el mensaje de error. Ademas, se mejoro la confirmacion al eliminar para incluir el nombre del visitante y advertir que la accion no se puede deshacer.

## 9. Decisiones tecnicas que vas a defender

1. **Usar JSON Server** para simular CRUD sin backend real.
2. **Usar Chart.js** para visualizar la distribucion de intereses con un grafico facil de interpretar.
3. **Usar SweetAlert2** para mejorar UX en confirmaciones y mensajes de estado.

## 10. Plan de mejora continua

Una mejora futura seria agregar exportacion de registros a CSV/Excel y un buscador/filtro en la tabla para consultar visitantes por nombre/correo/interes de manera mas rapida.

## 11. Cierre

Con este proyecto aprendimos a integrar validaciones, persistencia de datos con JSON Server, visualizacion con graficos y generacion de evidencia automatizada (PDF) apoyando la argumentacion tecnica en la exposicion.


