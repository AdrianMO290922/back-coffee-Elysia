import { Elysia } from "elysia"

export const userRoutes = new Elysia ({ prefix: "/users" })
            .get("/lista", () => [
                { id:1, name : "Adrian" },
                { id:2, name : "Maria" }
            ])
            .get("/:id", ({ params }) => ({ id: params.id, name: "Usuario Demo" }))
            .get("/search",() =>[
                { id:1, name : "Adrian" },
                { id:2, name : "Sango" }
            ])
    
