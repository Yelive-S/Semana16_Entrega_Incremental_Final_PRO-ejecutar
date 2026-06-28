# README de entrega del estudiante

Completa este archivo antes de subir tu proyecto a Moodle.

## 1. Datos generales

- Nombre del estudiante o equipo: **[ mallerli quintana , doralba franco, yesica velez]**
- Curso / grupo: **[diseñador en desarrollo de sotfware ]**
- Fecha: **[Fecha de entrega]**
- Nombre del proyecto: Feria Rural Digital Pro

## 2. Descripcion del proyecto

La "Feria Rural Digital Pro" es una aplicacion web que permite gestionar el registro de visitantes a una feria rural. Proporciona un formulario de inscripcion con validacion de datos, un dashboard con indicadores y graficos estadisticos sobre los intereses de los visitantes, y herramientas complementarias como checklist de entrega final, registro de decisiones tecnicas, plan de mejora continua y generacion de informe PDF. Todo esto soportado por JSON Server como base de datos local y Vite como entorno de desarrollo.

## 3. Problema o necesidad que resuelve

Las ferias rurales y eventos comunitarios suelen manejar el registro de asistentes de forma manual (papel, hojas de calculo), lo que dificulta el seguimiento, la generacion de estadisticas y la toma de decisiones. Esta aplicacion digitaliza el proceso de registro, permite visualizar datos en tiempo real a traves de un dashboard con graficos, y centraliza la informacion para facilitar la planificacion de futuras ediciones del evento.

## 4. Tecnologias utilizadas

Marca y explica brevemente:

- [x] HTML: Estructura semantica del sitio web con etiquetas accesibles y metaetiquetas descriptivas.
- [x] CSS: Estilos visuales con Bootstrap para diseño responsive y personalizacion adicional.
- [x] JavaScript: Logica del frontend: validacion de formularios, peticiones a la API, generacion de graficos, manejo del DOM.
- [x] Vite: Entorno de desarrollo rapido con recarga en caliente (HMR) y soporte para modulos ES.
- [x] JSON Server: Simula una API REST a partir del archivo db.json para operaciones CRUD sin backend real.
- [x] Bootstrap: Framework CSS para diseño responsive, navbar, cards, tablas, formularios y botones.
- [x] SweetAlert2: Dialogos modales atractivos para confirmacion de eliminacion y mensajes de exito/error.
- [x] Chart.js: Grafico de barras para visualizar la distribucion de intereses de los visitantes.
- [x] jsPDF/html2canvas: Generacion de informe final en PDF con captura del contenido del dashboard.

## 5. Instrucciones de instalacion

Escribe los comandos necesarios.

```bash
npm install
```

## 6. Instrucciones de ejecucion

Escribe como se ejecuta la web.

```bash
npm run start
```

Esto ejecuta simultaneamente JSON Server en el puerto 3001 y Vite con el frontend. Luego abre http://localhost:5173 en el navegador.

Si prefieres ejecutar por separado:

```bash
# Terminal 1: JSON Server
npm run db

# Terminal 2: Vite
npm run dev
```

## 7. Funcionalidades principales

Enumera las funcionalidades que demostraste.

1. **Registro de visitantes**: Formulario con validacion de campos (nombre, correo, telefono, interes, comentario) que guarda los datos en JSON Server via API REST.
2. **Dashboard estadistico**: Visualizacion de indicadores (total visitantes, intereses registrados) y grafico de barras con Chart.js mostrando la distribucion de intereses.
3. **Gestion de registros**: Tabla con listado de visitantes guardados, con opcion de eliminar registros previa confirmacion con SweetAlert2.
4. **Checklist de entrega final**: Checklist interactivo con 8 requisitos que el estudiante debe marcar como cumplidos o pendientes, con campo para agregar evidencia.
5. **Decisiones tecnicas**: Seccion para registrar y documentar decisiones importantes del proyecto con justificacion y beneficio.
6. **Plan de mejora continua**: Propuesta de mejoras futuras con prioridad (Alta/Media/Baja), problema que resuelve y forma de implementacion.
7. **Generacion de informe PDF**: Boton que genera un PDF con resumen del proyecto usando jsPDF y html2canvas.
8. **Modo exposicion**: Guia de 7 pasos para ordenar la presentacion final, mas preguntas de defensa cargadas desde la base de datos.

## 8. Incremento aplicado

Explica que mejora funcional agregaste o completaste.

**Incremento aplicado: Validacion mejorada de telefono (exigir exactamente 10 digitos) y confirmacion mejorada al eliminar**

Se modificaron dos aspectos para mejorar la integridad de los datos y la experiencia de usuario:

1) **Validacion de telefono**
- Se actualizo la funcion `validarVisitante()` en `src/js/validaciones.js` para exigir **exactamente 10 digitos** en el campo telefono.
- Antes se permitian valores con menos digitos; la nueva regla usa la expresion regular `/^\d{10}$/` (o normalizacion eliminando no-digitos y validando longitud) y muestra el mensaje: "El telefono debe tener exactamente 10 digitos".
- Esto asegura que los registros sean consistentes (formato colombiano) y evita datos incompletos en la base.

2) **Confirmacion mejorada al eliminar**
- Se ajusto el flujo de eliminacion para que el usuario reciba un mensaje mas claro usando SweetAlert2, incluyendo el **nombre del visitante** y una advertencia de que la accion **no se puede deshacer**.
- Esto reduce eliminaciones accidentales y mejora la trazabilidad de la accion del usuario.

La mejora se documenta en `docs/05-informe-incremento.md` y se valida con evidencias en `evidencias/incremento/` (capturas del incremento) y `evidencias/pruebas/` (validacion y operaciones CRUD).


## 9. Pruebas realizadas

Describe al menos cinco pruebas.

| Prueba | Resultado esperado | Evidencia |
|---|---|---|
| Registro de visitante con datos validos | El visitante se guarda en db.json y aparece en la tabla | evidencias/pruebas/ |
| Validacion de formulario con campos vacios | El formulario muestra errores en rojo y no envia datos | evidencias/pruebas/ |
| Validacion de telefono con menos de 10 digitos | El campo telefono se marca como invalido con mensaje de error | evidencias/pruebas/ |
| Eliminacion de visitante con confirmacion | SweetAlert2 pregunta confirmacion, al aceptar se elimina el registro | evidencias/pruebas/ |
| Dashboard muestra grafico de intereses | Chart.js renderiza grafico de barras con los datos de visitantes | evidencias/pruebas/ |
| Generacion de PDF desde el boton | Se descarga un archivo PDF con el resumen del proyecto | evidencias/pruebas/ |

## 10. Errores encontrados y correcciones

| Error | Archivo o modulo | Correccion aplicada | Evidencia |
|---|---|---|---|
| Validacion de telefono solo exigia 7 digitos | src/js/validaciones.js | Se cambio la regla a `/^\d{10}$/` para exigir exactamente 10 digitos | evidencias/incremento/ |
| Sin confirmacion al eliminar visitante | src/js/visitantes.js | Se integro SweetAlert2 con `confirmarAccion()` antes de eliminar | evidencias/pruebas/ |
| Checklist no guardaba cambios en db.json | src/js/entregaFinal.js | Se agrego funcion para persistir los cambios del checklist via API | evidencias/pruebas/ |

## 11. Decisiones tecnicas importantes

| Decision | Justificacion | Beneficio |
|---|---|---|
| Usar JSON Server como base de datos | Permite simular una API REST sin backend real, ideal para proyectos educativos | Facilita practicar CRUD y almacenamiento persistente sin configurar servidor |
| Usar Chart.js para graficos | Libreria ligera con buena documentacion y facil integracion con JavaScript vanilla | Dashboard visual interactivo sin dependencias pesadas |
| Usar SweetAlert2 para mensajes | Mejora la experiencia de usuario con dialogos atractivos y accesibles | Confirmaciones y alertas profesionales sin escribir CSS adicional |
| Usar Vite como bundler | Entorno de desarrollo moderno con recarga en caliente y zero config | Desarrollo mas rapido y eficiente comparado con Webpack |

## 12. Mejora continua

Explica tres mejoras futuras.

| Mejora | Prioridad | Como se implementaria |
|---|---|---|
| Autenticacion de usuarios | Alta | Agregar login con JWT y proteger las rutas del dashboard para que solo usuarios autorizados accedan |
| Exportar registros a CSV/Excel | Media | Agregar un boton "Exportar" que descargue los visitantes en formato CSV usando FileSaver.js |
| Filtro y busqueda de registros | Media | Implementar un campo de busqueda en la tabla de visitantes para filtrar por nombre, correo o interes usando JavaScript |

## 13. Evidencias incluidas

- [x] Proyecto funcionando
- [x] Consola sin errores criticos
- [x] JSON Server activo
- [x] Formulario probado
- [x] Vista responsive
- [x] Incremento final
- [x] Informe final PDF

- [x] Exposicion preparada

## 14. Reflexion final

Que aprendiste al preparar esta entrega final?

**Aprendi que una entrega profesional no depende solo de que el sitio funcione, sino de poder demostrarlo con pruebas, evidencias y una buena documentacion. En este proyecto integré varias tecnologias (frontend con JavaScript/Vite, persistencia con JSON Server, graficos con Chart.js y alertas con SweetAlert2) y entendi que cada una cumple un rol especifico: las validaciones aseguran la calidad de los datos, el CRUD con JSON Server permite comprobar cambios reales y el dashboard resume informacion para tomar decisiones. Tambien refuerce la importancia de documentar decisiones tecnicas y justificar mejoras, porque esto permite que otra persona entienda el por que del diseño y los beneficios obtenidos. Finalmente, el modulo de incremento (telefono de exactamente 10 digitos y confirmacion mejorada al eliminar) me mostro que iterar sobre detalles de usabilidad y seguridad de la informacion mejora la experiencia del usuario y reduce errores.**
