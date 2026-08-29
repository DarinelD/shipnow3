import { MockRepository } from "./mock.repository.js";
import {
  generateUser,
  generateRepartidor,
  generateOrder,
  generateDelivery,
  generateProduct,
} from "./generators.js";
import {
  InvalidMockQuantityError,
  MockSeedDependencyError,
  MockInsertError,
} from "../errors/domain.errors.js";

const mockRepository = new MockRepository();

// Valida que qty sea un entero positivo entre 1 y 100
const validateQty = (qty) => {
  const n = parseInt(qty);
  if (isNaN(n) || n < 1 || n > 100) throw new InvalidMockQuantityError();
  return n;
};

export class MockService {
  // ── GENERAR sin guardar ──────────────────────────────────────────

  generateUsers(qty) {
    const n = validateQty(qty);
    return Array.from({ length: n }, () => generateUser());
  }

  generateRepartidores(qty) {
    const n = validateQty(qty);
    return Array.from({ length: n }, () => generateRepartidor());
  }

  generateOrders(qty) {
    const n = validateQty(qty);
    const fakeUserId = "000000000000000000000001";
    return Array.from({ length: n }, () => generateOrder(fakeUserId));
  }

  generateDeliveries(qty) {
    const n = validateQty(qty);
    const fakeOrderId = "000000000000000000000001";
    const fakeRepartidorId = "000000000000000000000002";
    return Array.from({ length: n }, () => generateDelivery(fakeOrderId, fakeRepartidorId));
  }

  generateProducts(qty) {
    const n = validateQty(qty);
    return Array.from({ length: n }, () => generateProduct());
  }

  // ── INSERTAR en MongoDB ──────────────────────────────────────────

  async seedUsers(qty) {
    const n = validateQty(qty);
    try {
      const inserted = await mockRepository.insertUsers(n);
      return { insertados: inserted.length, coleccion: "users" };
    } catch (err) {
      throw new MockInsertError("users");
    }
  }

  async seedRepartidores(qty) {
    const n = validateQty(qty);
    try {
      const inserted = await mockRepository.insertRepartidores(n);
      return { insertados: inserted.length, coleccion: "users (repartidores)" };
    } catch (err) {
      throw new MockInsertError("users (repartidores)");
    }
  }

  async seedProducts(qty) {
    const n = validateQty(qty);
    try {
      const inserted = await mockRepository.insertProducts(n);
      return { insertados: inserted.length, coleccion: "products" };
    } catch (err) {
      throw new MockInsertError("products");
    }
  }

  async seedOrders(qty) {
    const n = validateQty(qty);
    try {
      const inserted = await mockRepository.insertOrders(n);
      return { insertados: inserted.length, coleccion: "orders" };
    } catch (err) {
      if (err.errorCode === "MOCK_SEED_DEPENDENCY") throw err;
      throw new MockInsertError("orders");
    }
  }

  async seedDeliveries(qty) {
    const n = validateQty(qty);
    try {
      const inserted = await mockRepository.insertDeliveries(n);
      return { insertados: inserted.length, coleccion: "deliveries" };
    } catch (err) {
      if (err.errorCode === "MOCK_SEED_DEPENDENCY") throw err;
      throw new MockInsertError("deliveries");
    }
  }

  async seedAll(qty) {
    const n = validateQty(qty);
    const users = await mockRepository.insertUsers(n);
    const repartidores = await mockRepository.insertRepartidores(Math.ceil(n / 2));
    const products = await mockRepository.insertProducts(n);
    const orders = await mockRepository.insertOrders(n);
    const deliveries = await mockRepository.insertDeliveries(Math.ceil(n / 2));

    return {
      users: users.length,
      repartidores: repartidores.length,
      products: products.length,
      orders: orders.length,
      deliveries: deliveries.length,
      total: users.length + repartidores.length + products.length + orders.length + deliveries.length,
    };
  }
}
