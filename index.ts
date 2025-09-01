import {Elysia} from "elysia"
import {pruebasRoute} from "./src/pruebas/pruebas";

const app = new Elysia()
    .get("/", () => ({
    message: "Api para llevar los endpooints del punto de venta de una cafetería ☕️",
    version: "0.0.1",
    documentation: "/swagger"
  }))
  .group("/api", (app) => 
    app
    .use(pruebasRoute)
    )
    .listen(3000)
      console.log(`🦊 Servidor corriendo en http://localhost:3000`);
