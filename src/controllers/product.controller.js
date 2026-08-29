import { ProductService } from "../services/product.service.js";
import { HTTP_STATUS } from "../constants/index.js";

// El controller ya no maneja errores directamente
// Los lanza al middleware global con next(err)

const productService = new ProductService();

export const getAllProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: products });
  } catch (err) { next(err); }
};

export const getAvailableProducts = async (req, res, next) => {
  try {
    const products = await productService.getAvailableProducts();
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: products });
  } catch (err) { next(err); }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: product });
  } catch (err) { next(err); }
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: product });
  } catch (err) { next(err); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: product });
  } catch (err) { next(err); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(HTTP_STATUS.OK).json({ status: "success", message: "Producto eliminado" });
  } catch (err) { next(err); }
};
