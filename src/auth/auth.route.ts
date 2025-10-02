import {Elysia} from "elysia";

export const authRoutes = new Elysia({prefix:"/auth"})
            .get("/login", () => {
            return {
                message: "Login successful",
                user: {
                id: 1,
                name: "John Doe"
                }
            };
            });