import { UserModel } from "../models/user.model.js";
import { OrderModel } from "../models/order.model.js";
import { DeliveryModel } from "../models/delivery.model.js";
import { ProductModel } from "../models/product.model.js";
import {
  generateUser,
  generateRepartidor,
  generateOrder,
  generateDelivery,
  generateProduct,
} from "./generators.js";
import { USER_ROLES } from "../constants/index.js";
import { MockSeedDependencyError } from "../errors/domain.errors.js";

export class MockRepository {
  async insertUsers(qty) {
    const users = Array.from({ length: qty }, () => generateUser());
    return await UserModel.insertMany(users);
  }

  async insertRepartidores(qty) {
    const repartidores = Array.from({ length: qty }, () => generateRepartidor());
    return await UserModel.insertMany(repartidores);
  }

  async insertProducts(qty) {
    const products = Array.from({ length: qty }, () => generateProduct());
    return await ProductModel.insertMany(products);
  }

  async insertOrders(qty) {
    const users = await UserModel.find({
      role: { $in: [USER_ROLES.USER, USER_ROLES.ADMIN] },
      active: true,
    }).lean();

    if (!users.length) {
      throw new MockSeedDependencyError(
        "No hay usuarios en la DB. Primero ejecuta POST /api/mocks/seed/users"
      );
    }

    const orders = Array.from({ length: qty }, () => {
      const randomUser = users[Math.floor(Math.random() * users.length)];
      return generateOrder(randomUser._id);
    });

    return await OrderModel.insertMany(orders);
  }

  async insertDeliveries(qty) {
    const orders = await OrderModel.find().lean();
    const repartidores = await UserModel.find({ role: USER_ROLES.REPARTIDOR, active: true }).lean();

    if (!orders.length) {
      throw new MockSeedDependencyError(
        "No hay pedidos en la DB. Primero ejecuta POST /api/mocks/seed/orders"
      );
    }
    if (!repartidores.length) {
      throw new MockSeedDependencyError(
        "No hay repartidores en la DB. Primero ejecuta POST /api/mocks/seed/repartidores"
      );
    }

    const deliveries = Array.from({ length: qty }, () => {
      const order = orders[Math.floor(Math.random() * orders.length)];
      const repartidor = repartidores[Math.floor(Math.random() * repartidores.length)];
      return generateDelivery(order._id, repartidor._id);
    });

    return await DeliveryModel.insertMany(deliveries);
  }
}
