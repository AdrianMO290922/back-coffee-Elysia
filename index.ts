import {Elysia} from "elysia"
import {pruebasRoute} from "./src/pruebas/pruebas";
import { userRoutes } from "./src/users/user.route";
import { authRoutes } from "./src/auth/auth.route";
import * as dotenv from 'dotenv';
import { personsRoutes } from "./src/persons/persons.route";
import { employeesRoutes } from "./src/employees/employees.route";
dotenv.config();

const app = new Elysia()
    .get("/", () => ({
    message: "Api para llevar los endpoints del punto de venta de una cafetería ☕️",
    version: "0.0.1",
    documentation: "/swagger"
  }))
  .group("/api", (app) => 
    app
    .use(pruebasRoute)
    .use(userRoutes)
    .use(authRoutes)
    .use(personsRoutes)
    .use(employeesRoutes)
    )
    .listen(3000)
      console.log(`🦊 Servidor corriendo en http://localhost:3000`);
