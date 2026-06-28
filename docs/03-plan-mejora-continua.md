# 03 - Plan de mejora continua

La mejora continua significa reconocer que un proyecto puede funcionar, pero aun puede crecer, optimizarse o adaptarse mejor a los usuarios.

## Mejoras propuestas

| Mejora propuesta | Problema que resuelve | Prioridad | Como se implementaria | Evidencia o justificacion |
|---|---|---|---|---|
| Filtro y busqueda en la tabla de visitantes | Facilita encontrar rapidamente registros por nombre, correo o interes | Alta | Agregar un input de busqueda y filtrar los datos en `visitantes.js` | Ahorra tiempo al consultar y mejorar la experiencia del usuario |
| Exportar registros a CSV/Excel | Permite compartir y analizar datos fuera del navegador | Media | Crear un boton “Exportar” que genere un CSV/Excel desde los datos obtenidos | Complementa el dashboard con reportes descargables |
| Autenticacion de usuarios | Controla el acceso y evita cambios no autorizados | Alta | Implementar login (JWT) y proteger rutas del dashboard y administracion | Aumenta la seguridad y habilita trabajo multiusuario |
| Paginacion/ordenamiento avanzado | Mejora rendimiento y usabilidad con muchos registros | Media | Implementar paginacion y orden por columnas en la tabla | Evita que la tabla se vuelva inmanejable |
| Registro de evidencias del checklist mas estructurado | Organiza mejor evidencias y estados del checklist | Baja | Estructurar evidencias (link/archivo) y estandarizar campos | Mejora la trazabilidad y documentacion |

## Mejora prioritaria

La mejora prioritaria seria implementar **filtro y busqueda en la tabla de visitantes**. Es la opcion mas rapida de aplicar y aporta valor inmediato: el usuario puede consultar por nombre/interes sin tener que revisar manualmente toda la tabla.


## Mejora avanzada

Una mejora avanzada seria agregar **autenticacion de usuarios** (por ejemplo con JWT) y migrar la persistencia a una base de datos gestionada (Firebase/Supabase). Esto permitiria que distintos organizadores administren su feria con mayor seguridad y escalabilidad.


