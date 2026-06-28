# 05 - Informe del incremento aplicado

Una entrega incremental debe demostrar avance. No basta con cambiar colores: debes explicar que mejoraste, que archivos modificaste y como probaste el resultado.

## Nombre del incremento

Validacion mejorada de telefono (exigir exactamente 10 digitos) y confirmacion mejorada al eliminar visitantes

## Problema o necesidad que mejora

1. **Validacion de telefono:** La validacion anterior solo exigia 7 digitos, lo cual no es suficiente para numeros de telefono colombianos que tienen exactamente 10 digitos. Esto permitia registrar datos incompletos o invalidos.
2. **Confirmacion al eliminar:** El mensaje de confirmacion era generico ("Estas seguro de eliminar este visitante?") y no mostraba informacion especifica del registro que se iba a eliminar, lo que podria causar confusion o eliminaciones accidentales.

## Descripcion del incremento

Se modificaron dos archivos JavaScript para mejorar la experiencia de usuario y la integridad de los datos:

1. En `src/js/validaciones.js` se cambio la regla de validacion del telefono de `length < 7` a `length !== 10`, usando el patron `/^\d{10}$/` para exigir exactamente 10 digitos. Esto asegura que solo se guarden numeros de telefono colombianos completos y validos.

2. En `src/js/visitantes.js` se mejoro el mensaje de confirmacion de eliminacion para mostrar el nombre del visitante y una advertencia clara de que la accion no se puede deshacer. Esto reduce el riesgo de eliminaciones accidentales y mejora la experiencia de usuario.

## Archivos modificados

| Archivo | Cambio realizado | Por que fue necesario |
|---|---|---|
| `src/js/validaciones.js` | Se cambio la validacion de telefono de `length < 7` a `length !== 10` con mensaje de error actualizado | Para cumplir con el formato de numeros colombianos (10 digitos exactos) y evitar datos invalidos |
| `src/js/visitantes.js` | Se mejoro el mensaje de confirmacion al eliminar para incluir el nombre del visitante y advertencia de irreversibilidad | Para reducir eliminaciones accidentales y dar mayor control al usuario |

## Pruebas realizadas

| Prueba | Resultado esperado | Resultado obtenido | Evidencia |
|---|---|---|---|
| Ingresar telefono con menos de 10 digitos (ej: 300123) | El formulario muestra error "El telefono debe tener exactamente 10 digitos" | El campo se marca en rojo con el mensaje de error | evidencias/pruebas/ |
| Ingresar telefono con exactamente 10 digitos (ej: 3001234567) | El formulario acepta el telefono y permite guardar | El visitante se guarda correctamente en db.json | evidencias/pruebas/ |
| Ingresar telefono con letras o simbolos | El formulario muestra error, solo se permiten digitos | El campo se marca invalido correctamente | evidencias/pruebas/ |
| Eliminar un visitante | El dialogo muestra el nombre del visitante y advertencia de que no se puede deshacer | SweetAlert2 muestra "¿Eliminar a 'Ana Martinez'? Esta accion no se puede deshacer." | evidencias/pruebas/ |
| Cancelar la eliminacion de un visitante | El registro no se elimina y permanece en la tabla | Al hacer clic en "Cancelar" el visitante sigue en la tabla | evidencias/pruebas/ |

## Decision tecnica relacionada

**Usar SweetAlert2 para confirmaciones:** Se eligio SweetAlert2 porque proporciona dialogos modales atractivos y accesibles que mejoran la experiencia de usuario. En lugar de usar el confirm nativo del navegador (que es poco personalizable y visualmente basico), SweetAlert2 permite mostrar mensajes claros, con iconos de advertencia y botones personalizados. Esto es especialmente importante en la confirmacion de eliminacion, donde se debe alertar al usuario sobre una accion destructiva.

## Resultado final

Se comprobo que el incremento funciona correctamente mediante las siguientes verificaciones:
1. Al intentar guardar un visitante con telefono de menos de 10 digitos, el formulario muestra el error y no permite el envio.
2. Al intentar guardar con telefono de exactamente 10 digitos, el registro se guarda exitosamente.
3. Al hacer clic en eliminar, el dialogo de SweetAlert2 muestra el nombre del visitante y advierte que la accion es irreversible.
4. Si el usuario cancela la eliminacion, el registro permanece intacto en la base de datos.