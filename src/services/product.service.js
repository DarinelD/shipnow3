import { ProductRepository } from "../repositories/product.repository.js";
import { PRODUCT_STATUS } from "../constants/index.js";
import {
  ProductNotFoundError,
  DuplicateProductCodeError,
} from "../errors/domain.errors.js";

const productRepository = new ProductRepository();

export class ProductService {
  async getAllProducts() {
    return await productRepository.getAll();
  }

  async getAvailableProducts() {
    return await productRepository.getAvailable();
  }

  async getProductById(id) {
    const product = await productRepository.getById(id);
    if (!product) throw new ProductNotFoundError();
    return product;
  }

  async createProduct(data) {
    const existing = await productRepository.getByCode(data.code);
    if (existing) throw new DuplicateProductCodeError(data.code);

    if (data.stock === 0) {
      data.status = PRODUCT_STATUS.OUT_OF_STOCK;
    }

    return await productRepository.create(data);
  }

  async updateProduct(id, data) {
    await this.getProductById(id);

    if (data.stock !== undefined) {
      data.status =
        data.stock > 0 ? PRODUCT_STATUS.AVAILABLE : PRODUCT_STATUS.OUT_OF_STOCK;
    }

    return await productRepository.update(id, data);
  }

  async deleteProduct(id) {
    await this.getProductById(id);
    return await productRepository.delete(id);
  }
}
