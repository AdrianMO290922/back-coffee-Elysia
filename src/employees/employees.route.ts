import { eq } from "drizzle-orm";
import { Elysia } from "elysia";
import { employees } from "../config/schema";
import { db } from "../config/database";
import {
    validateRequiredFields,
    createValidationResponse,
    createSuccessResponse,
    ErrorCodes
} from "../utils/validations";

export const employeesRoutes = new Elysia({ prefix: "/employees" })
    // Listar todos los empleados
    .get("/", async () => {
        try {
            const allEmployees = await db.select().from(employees);
            return createSuccessResponse(
                allEmployees.length
                    ? `Se encontraron ${allEmployees.length} empleados.`
                    : "No hay empleados registrados aún.",
                allEmployees
            );
        } catch (error) {
            return {
                error: "Ocurrió un error al obtener los empleados. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })

    // Obtener empleado por id
    .get("/:id", async ({ params }: { params: Record<string, any> }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: "El id proporcionado no es válido.",
                        code: ErrorCodes.INVALID_TYPE
                    }
                ], "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo.");
            }

            const result = await db.select().from(employees).where(eq(employees.id, id));
            if (!result.length) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: `No se encontró ningún empleado con el id ${id}.`,
                        code: ErrorCodes.NOT_FOUND
                    }
                ], `No se encontró ningún empleado con el id ${id}.`);
            }

            return createSuccessResponse("Empleado encontrado exitosamente.", result[0]);
        } catch (error) {
            return {
                error: "Ocurrió un error al buscar el empleado. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })

    // Crear empleado
    .post("/", async ({ body }: { body: any }) => {
        try {
            // Validar campos requeridos
            const requiredFields = [
                { field: "person_id", type: "number" },
                { field: "salary", type: "number" }
            ];
            const validationErrors = validateRequiredFields(body, requiredFields);
            if (validationErrors.length) {
                return createValidationResponse(validationErrors, "Datos de empleado incompletos o incorrectos");
            }

            // Validar que el salario no sea negativo
            if (body.salary < 0) {
                return createValidationResponse([
                    {
                        field: "salary",
                        message: "El salario no puede ser negativo.",
                        code: ErrorCodes.VALIDATION_ERROR
                    }
                ], "El salario no puede ser negativo.");
            }

            // Validar que la persona no esté ya registrada como empleado
            const employeeExists = await db.select().from(employees).where(eq(employees.person_id, body.person_id));
            if (employeeExists.length) {
                return createValidationResponse([
                    {
                        field: "person_id",
                        message: "Esta persona ya está registrada como empleado.",
                        code: ErrorCodes.VALIDATION_ERROR
                    }
                ], "Esta persona ya está registrada como empleado.");
            }

            const [newEmployee] = await db.insert(employees).values({
                person_id: body.person_id,
                role: body.role || "empleado",
                salary: body.salary,
                status: body.status || "activo",
                hire_date: body.hire_date
            }).returning();

            return createSuccessResponse("Empleado registrado exitosamente.", newEmployee);
        } catch (error) {
            return {
                error: "Ocurrió un error al registrar el empleado. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })

    // Actualizar empleado
    .put("/:id", async ({ params, body }: { params: Record<string, any>, body: any }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: "El id proporcionado no es válido.",
                        code: ErrorCodes.INVALID_TYPE
                    }
                ], "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo.");
            }

            // Verificar que el empleado existe
            const result = await db.select().from(employees).where(eq(employees.id, id));
            if (!result.length) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: `No se encontró ningún empleado con el id ${id}.`,
                        code: ErrorCodes.NOT_FOUND
                    }
                ], `No se encontró ningún empleado con el id ${id}.`);
            }

            const updateData: any = {};
            ["person_id", "role", "salary", "status", "hire_date"].forEach((key) => {
                if (body[key] !== undefined) updateData[key] = body[key];
            });

            if (Object.keys(updateData).length === 0) {
                return createValidationResponse([
                    {
                        field: "body",
                        message: "No se enviaron datos para actualizar.",
                        code: ErrorCodes.VALIDATION_ERROR
                    }
                ], "No se enviaron datos para actualizar.");
            }

            // Validar salario si se actualiza
            if (updateData.salary !== undefined && updateData.salary < 0) {
                return createValidationResponse([
                    {
                        field: "salary",
                        message: "El salario no puede ser negativo.",
                        code: ErrorCodes.VALIDATION_ERROR
                    }
                ], "El salario no puede ser negativo.");
            }

            // Validar person_id si se actualiza
            if (updateData.person_id) {
                const employeeExists = await db.select().from(employees).where(eq(employees.person_id, updateData.person_id));
                if (employeeExists.length && employeeExists[0].id !== id) {
                    return createValidationResponse([
                        {
                            field: "person_id",
                            message: "Esta persona ya está registrada como empleado.",
                            code: ErrorCodes.VALIDATION_ERROR
                        }
                    ], "Esta persona ya está registrada como empleado.");
                }
            }

            const [updated] = await db.update(employees)
                .set(updateData)
                .where(eq(employees.id, id))
                .returning();

            return createSuccessResponse("Empleado actualizado exitosamente.", updated);
        } catch (error) {
            return {
                error: "Ocurrió un error al actualizar el empleado. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })

    // Eliminar empleado
    .delete("/:id", async ({ params }: { params: Record<string, any> }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: "El id proporcionado no es válido.",
                        code: ErrorCodes.INVALID_TYPE
                    }
                ], "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo.");
            }

            const result = await db.select().from(employees).where(eq(employees.id, id));
            if (!result.length) {
                return createValidationResponse([
                    {
                        field: "id",
                        message: `No se encontró ningún empleado con el id ${id}.`,
                        code: ErrorCodes.NOT_FOUND
                    }
                ], `No se encontró ningún empleado con el id ${id}.`);
            }

            await db.delete(employees).where(eq(employees.id, id));
            return createSuccessResponse("Empleado eliminado exitosamente.");
        } catch (error) {
            return {
                error: "Ocurrió un error al eliminar el empleado. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    });