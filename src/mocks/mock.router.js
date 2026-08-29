import { Router } from "express";
import {
  getMockUsers,
  getMockRepartidores,
  getMockOrders,
  getMockDeliveries,
  getMockProducts,
  seedUsers,
  seedRepartidores,
  seedProducts,
  seedOrders,
  seedDeliveries,
  seedAll,
} from "./mock.controller.js";

const router = Router();

// ── GENERAR sin guardar (GET) ────────────────────────────────────
// Uso: GET /api/mocks/users?qty=5
router.get("/users", getMockUsers);
router.get("/repartidores", getMockRepartidores);
router.get("/orders", getMockOrders);
router.get("/deliveries", getMockDeliveries);
router.get("/products", getMockProducts);

// ── INSERTAR en MongoDB (POST) ───────────────────────────────────
// Uso: POST /api/mocks/seed/users?qty=10
// Orden recomendado: users → repartidores → products → orders → deliveries
router.post("/seed/users", seedUsers);
router.post("/seed/repartidores", seedRepartidores);
router.post("/seed/products", seedProducts);
router.post("/seed/orders", seedOrders);
router.post("/seed/deliveries", seedDeliveries);

// Seed completo en un solo endpoint
router.post("/seed/all", seedAll);

export default router;
