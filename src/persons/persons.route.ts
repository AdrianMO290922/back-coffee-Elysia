import { eq } from "drizzle-orm";
import { Elysia } from "elysia";
import { persons } from "../config/schema";
import { db } from "../config/database";

export const personsRoutes = new Elysia({ prefix: "/persons" })
    // Listar todas las personas
    .get("/", async () => {
        try {
            const allPersons = await db.select().from(persons);
            return {
                message: allPersons.length
                    ? `Se encontraron ${allPersons.length} personas.`
                    : "No hay personas registradas aún.",
                data: allPersons,
            };
        } catch (error) {
            return {
                error: "Ocurrió un error al obtener las personas. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })
    // Obtener persona por id
    .get("/:id", async ({ params }: { params: Record<string, any> }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return {
                    error: "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo."
                };
            }
            const result = await db.select().from(persons).where(eq(persons.id, id));
            if (!result.length) {
                return {
                    error: `No se encontró ninguna persona con el id ${id}.`
                };
            }
            return {
                message: "Persona encontrada exitosamente.",
                data: result[0]
            };
        } catch (error) {
            return {
                error: "Ocurrió un error al buscar la persona. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })
    // Crear persona
    .post("/", async ({ body }: { body: any }) => {
        try {
            if (!body.first_name || !body.last_name) {
                return {
                    error: "El nombre y apellido son obligatorios. Por favor, verifica los datos."
                };
            }
            if (body.email) {
                const emailExists = await db.select().from(persons).where(eq(persons.email, body.email));
                if (emailExists.length) {
                    return {
                        error: "El correo electrónico ya está registrado. Intenta con otro o recupera tu cuenta."
                    };
                }
            }
            const [newPerson] = await db.insert(persons).values({
                first_name: body.first_name,
                last_name: body.last_name,
                middle_name: body.middle_name,
                email: body.email,
                pin: body.pin,
                birth_date: body.birth_date
            }).returning();
            return {
                message: "Persona registrada exitosamente.",
                data: newPerson
            };
        } catch (error) {
            return {
                error: "Ocurrió un error al registrar la persona. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })
    // Actualizar persona
    .put("/:id", async ({ params, body }: { params: Record<string, any>, body: any }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return {
                    error: "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo."
                };
            }
            const result = await db.select().from(persons).where(eq(persons.id, id));
            if (!result.length) {
                return {
                    error: `No se encontró ninguna persona con el id ${id}.`
                };
            }
            const updateData: any = {};
            ["first_name", "last_name", "middle_name", "email", "pin", "birth_date"].forEach((key) => {
                if (body[key] !== undefined) updateData[key] = body[key];
            });
            if (Object.keys(updateData).length === 0) {
                return { error: "No se enviaron datos para actualizar." };
            }
            if (updateData.email) {
                const emailExists = await db.select().from(persons).where(eq(persons.email, updateData.email));
                if (emailExists.length && emailExists[0].id !== id) {
                    return {
                        error: "El correo electrónico ya está registrado por otra persona."
                    };
                }
            }
            const [updated] = await db.update(persons).set(updateData).where(eq(persons.id, id)).returning();
            return {
                message: "Persona actualizada exitosamente.",
                data: updated
            };
        } catch (error) {
            return {
                error: "Ocurrió un error al actualizar la persona. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    })
    // Eliminar persona
    .delete("/:id", async ({ params }: { params: Record<string, any> }) => {
        try {
            const id = Number(params.id);
            if (isNaN(id)) {
                return {
                    error: "El id proporcionado no es válido. Por favor, verifica e intenta de nuevo."
                };
            }
            const result = await db.select().from(persons).where(eq(persons.id, id));
            if (!result.length) {
                return {
                    error: `No se encontró ninguna persona con el id ${id}.`
                };
            }
            await db.delete(persons).where(eq(persons.id, id));
            return {
                message: "Persona eliminada exitosamente."
            };
        } catch (error) {
            return {
                error: "Ocurrió un error al eliminar la persona. Intenta de nuevo más tarde.",
                details: error instanceof Error ? error.message : String(error),
            };
        }
    });
    // Crear persona
    // .post("/", async ({ body }) => {
    //     try {
    //         if (!body.first_name || !body.last_name) {
    //             return {
    //                 error: "El nombre y apellido son obligatorios. Por favor, verifica los datos."
    //             };
    //         }
    //         if (body.email) {
    //             const emailExists = await db.select().from(persons).where(eq(persons.email, body.email));
    //             if (emailExists.length) {
    //                 return {
    //                     error: "El correo electrónico ya está registrado. Intenta con otro o recupera tu cuenta."
    //                 };
    //             }
    //         }
    //         const [newPerson] = await db.insert(persons).values({
    //             first_name: body.first_name,
    //             last_name: body.last_name,
    //             middle_name: body.middle_name,
    //             email: body.email,
    //             pin: body.pin,
    //             birth_date: body.birth_date
    //         }).returning();
    //         return {
    //             message: "Persona registrada exitosamente.",
    //             data: newPerson
    //         };
    //     } catch (error) {
    //         return {
    //             error: "Ocurrió un error al registrar la persona. Intenta de nuevo más tarde.",
    //             details: error instanceof Error ? error.message : String(error),
    //         };
    //     }
    // });