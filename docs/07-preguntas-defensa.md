# 07 - Preguntas de defensa del proyecto

Prepárate para responder estas preguntas durante la exposicion.

1. Que problema resuelve tu proyecto?
2. Para que tipo de usuario fue pensado?
3. Que tecnologias utilizaste y por que?
4. Por que usaste JSON Server?
5. Como se guardan los datos?
6. Que validaciones implementaste?
7. Que evidencia demuestra que el formulario funciona?
8. Que evidencia demuestra que JSON Server esta activo?
9. Que error o reto corregiste durante el proceso?
10. Que decision tecnica fue la mas importante?
11. Que parte del proyecto mejorarias en una nueva version?
12. Como harías el proyecto mas accesible?
13. Como harías el proyecto mas seguro?
14. Que aprendiste sobre validacion y correccion?
15. Que aprendiste sobre exposicion y argumentacion tecnica?

## Respuestas preparadas

1. **Que problema resuelve tu proyecto?**
   - Resuelve la gestion manual del registro de visitantes, permitiendo capturar datos, guardarlos de forma persistente y luego ver estadisticas en un dashboard para tomar decisiones.

2. **Para que tipo de usuario fue pensado?**
   - Para organizadores de ferias rurales y equipos encargados del evento, que necesitan registrar asistentes y entender rapidamente los intereses para mejorar futuras ediciones.

3. **Que tecnologias utilizaste y por que?**
   - Use Vite y JavaScript para el frontend y la logica del DOM, Bootstrap para un diseño responsive, JSON Server para simular la API CRUD, Chart.js para graficar intereses, SweetAlert2 para confirmaciones, y jsPDF/html2canvas para generar un informe PDF.

4. **Por que usaste JSON Server?**
   - Porque permite simular una base de datos y una API REST local con CRUD usando `db.json`, sin tener que implementar un backend real, facilitando pruebas y evidencias.

5. **Como se guardan los datos?**
   - Los datos del formulario se envian via llamadas a la API hacia JSON Server, que persiste los registros en `db.json`. Luego la tabla y el dashboard consultan esos datos para mostrarlos.

6. **Que validaciones implementaste?**
   - Valide campos obligatorios y, en el incremento, el telefono con una regla de **exactamente 10 digitos** usando el patron `/^\d{10}$/` para evitar registros incompletos o invalidos.

7. **Que evidencia demuestra que el formulario funciona?**
   - Las capturas en `evidencias/pruebas/` muestran que el formulario valida los campos y que, con datos correctos, el visitante se guarda y aparece en la tabla.

8. **Que evidencia demuestra que JSON Server esta activo?**
   - Las capturas en `evidencias/json-server/` muestran que el endpoint (por ejemplo `http://localhost:3001/visitantes`) responde con el JSON actualizado.

9. **Que error o reto corregiste durante el proceso?**
   - Corregi la validacion del telefono: antes permitia 7 digitos, y ahora exige 10 digitos exactos para ajustarse al formato de telefono colombiano.

10. **Que decision tecnica fue la mas importante?**
   - La decision mas importante fue usar JSON Server como base de datos y API REST, porque convierte el proyecto en algo demostrable (CRUD real) y no solo una maqueta.

11. **Que parte del proyecto mejorarias en una nueva version?**
   - Mejoraria la generacion de PDF (paginacion y render mas robusto), y tambien agregaria un filtro/busqueda en la tabla para consultar rapidamente visitantes.

12. **Como harías el proyecto mas accesible?**
   - Usaria mas atributos semanticos y etiquetas accesibles, mejoraria el contraste, garantizaria navegacion por teclado y mensajes de error mas claros para lectores de pantalla.

13. **Como harías el proyecto mas seguro?**
   - Agregaria autenticacion (por ejemplo con JWT) y validaciones adicionales en backend (si existiera) para proteger operaciones de escritura/borrado.

14. **Que aprendiste sobre validacion y correccion?**
   - Aprendi que validar bien reduce errores de datos y que las correcciones (como exigir 10 digitos) mejoran la calidad de la informacion para reportes y graficos.

15. **Que aprendiste sobre exposicion y argumentacion tecnica?**
   - Aprendi a explicar decisiones con un “por que” y un “beneficio”, y a respaldar con evidencias (pruebas/capturas) para que la evaluacion se base en demostracion real.



