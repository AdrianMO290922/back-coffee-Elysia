/**
 * REGLAS Y ESTÁNDARES PARA ENDPOINTS Y RUTAS (basado en persons.route.ts)
 *
 * 1. Estructura de rutas:
 *    - Usar prefijos semánticos y agrupados por recurso (ej: /persons, /users).
 *    - Usar métodos HTTP correctos: GET (listar/obtener), POST (crear), PUT (actualizar), DELETE (eliminar).
 *    - Para obtener, actualizar o eliminar por id, usar la ruta '/:id'.
 *
 * 2. Validación de datos:
 *    - Validar campos requeridos y tipos usando 'validateRequiredFields' antes de cualquier operación de escritura (POST/PUT).
 *    - Si hay errores de validación, responder con 'createValidationResponse' y detallar los campos.
 *    - Validar unicidad de campos importantes (ej: email) antes de insertar/actualizar.
 *
 * 3. Respuestas:
 *    - En éxito, usar 'createSuccessResponse' para respuestas uniformes.
 *    - En error de validación, usar 'createValidationResponse'.
 *    - En error de servidor, retornar un objeto con 'error' y 'details' (mensaje técnico).
 *    - Siempre incluir mensajes UX friendly y, si aplica, detalles técnicos solo para debugging.
 *
 * 4. Manejo de existencia:
 *    - Antes de actualizar/eliminar, verificar existencia del recurso y responder NOT_FOUND si no existe.
 *    - Para búsquedas por id, validar que el id sea numérico y responder INVALID_TYPE si no lo es.
 *
 * 5. Código limpio y seguro:
 *    - No exponer detalles sensibles en los mensajes de error.
 *    - Usar utilidades de validación y respuesta para evitar duplicación de lógica.
 *    - Mantener el tipado explícito en los handlers ({ params, body }: { params: Record<string, any>, body: any })
 *
 * 6. Agregar nuevos endpoints:
 *    - Seguir la estructura de rutas y validaciones descrita arriba.
 *    - Agregar el endpoint al grupo correspondiente usando '.get', '.post', '.put', '.delete' sobre la instancia de Elysia.
 *    - Si el endpoint es de un nuevo recurso, crear un nuevo archivo de rutas siguiendo este estándar y exportar la constante de rutas.
 *    - Importar y usar el grupo de rutas en el archivo principal (index.ts) bajo el prefijo '/api'.
 *
 * 7. Ejemplo de respuesta de error de validación:
 *    {
 *      success: false,
 *      error: "Datos de persona incompletos o incorrectos",
 *      code: "VALIDATION_ERROR",
 *      validation_errors: [
 *        { field: "first_name", message: "El campo 'first_name' es requerido", code: "REQUIRED_FIELD" }
 *      ]
 *    }
 *
 * 8. Ejemplo de respuesta de éxito:
 *    {
 *      success: true,
 *      message: "Persona registrada exitosamente.",
 *      data: { ... }
 *    }
 *
 * Estas reglas deben seguirse para cualquier nuevo endpoint o recurso en la API.
 */