import express from "express";
import { config } from "./config/env.config.js";
import { connectDB } from "./config/db.config.js";
import productRoutes from "./routes/product.routes.js";
import userRoutes from "./routes/user.routes.js";
import mockRouter from "./mocks/mock.router.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/mocks", mockRouter);

// Ruta raíz
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "ShipNow API funcionando",
    endpoints: [
      "GET    /api/products",
      "GET    /api/products/available",
      "GET    /api/products/:id",
      "POST   /api/products",
      "PUT    /api/products/:id",
      "DELETE /api/products/:id",
      "GET    /api/users",
      "GET    /api/users/:id",
      "POST   /api/users",
      "PUT    /api/users/:id",
      "DELETE /api/users/:id",
      "GET    /api/mocks/users?qty=5",
      "GET    /api/mocks/repartidores?qty=5",
      "GET    /api/mocks/orders?qty=5",
      "GET    /api/mocks/deliveries?qty=5",
      "GET    /api/mocks/products?qty=5",
      "POST   /api/mocks/seed/users?qty=10",
      "POST   /api/mocks/seed/repartidores?qty=5",
      "POST   /api/mocks/seed/products?qty=10",
      "POST   /api/mocks/seed/orders?qty=10",
      "POST   /api/mocks/seed/deliveries?qty=5",
      "POST   /api/mocks/seed/all?qty=5",
    ],
  });
});

// Middleware 404 — rutas no encontradas
app.use(notFoundHandler);

// Middleware global de errores — SIEMPRE al final
app.use(errorHandler);

connectDB().then(() => {
  app.listen(config.port, () => {
    console.log(`✅ ShipNow corriendo en http://localhost:${config.port}`);
  });
});
