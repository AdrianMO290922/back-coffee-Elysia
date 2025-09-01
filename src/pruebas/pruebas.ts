import {Elysia} from "elysia"

export const pruebasRoute = new Elysia()
    .get("/ping", () => ({message:"Hi Elysia mas Bun"}))
