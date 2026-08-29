import { ProductModel } from "../models/product.model.js";
import { PRODUCT_STATUS } from "../constants/index.js";

// Único lugar de la app que conoce Mongoose/MongoDB para Productos
// Encapsula acceso con filtros y proyecciones por defecto

export class ProductRepository {
  // Por defecto solo devuelve productos disponibles, excluye __v
  async getAll(filters = {}) {
    return await ProductModel.find(filters).select("-__v").lean();
  }

  async getAvailable() {
    return await ProductModel
      .find({ status: PRODUCT_STATUS.AVAILABLE, stock: { $gt: 0 } })
      .select("-__v")
      .lean();
  }

  async getById(id) {
    return await ProductModel.findById(id).select("-__v").lean();
  }

  async getByCode(code) {
    return await ProductModel.findOne({ code }).select("-__v").lean();
  }

  async create(data) {
    const product = new ProductModel(data);
    return await product.save();
  }

  async update(id, data) {
    const { _id, ...updateData } = data;
    return await ProductModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-__v");
  }

  async delete(id) {
    return await ProductModel.findByIdAndDelete(id);
  }

  async updateStock(id, quantity) {
    return await ProductModel.findByIdAndUpdate(
      id,
      { $inc: { stock: quantity } },
      { new: true }
    ).select("-__v");
  }
}
