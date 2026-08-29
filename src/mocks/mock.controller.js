import { MockService } from "./mock.service.js";
import { HTTP_STATUS } from "../constants/index.js";

const mockService = new MockService();

// ── GENERAR sin guardar ──────────────────────────────────────────

export const getMockUsers = (req, res, next) => {
  try {
    const data = mockService.generateUsers(req.query.qty || 5);
    res.status(HTTP_STATUS.OK).json({ status: "success", qty: data.length, payload: data });
  } catch (err) { next(err); }
};

export const getMockRepartidores = (req, res, next) => {
  try {
    const data = mockService.generateRepartidores(req.query.qty || 5);
    res.status(HTTP_STATUS.OK).json({ status: "success", qty: data.length, payload: data });
  } catch (err) { next(err); }
};

export const getMockOrders = (req, res, next) => {
  try {
    const data = mockService.generateOrders(req.query.qty || 5);
    res.status(HTTP_STATUS.OK).json({ status: "success", qty: data.length, payload: data });
  } catch (err) { next(err); }
};

export const getMockDeliveries = (req, res, next) => {
  try {
    const data = mockService.generateDeliveries(req.query.qty || 5);
    res.status(HTTP_STATUS.OK).json({ status: "success", qty: data.length, payload: data });
  } catch (err) { next(err); }
};

export const getMockProducts = (req, res, next) => {
  try {
    const data = mockService.generateProducts(req.query.qty || 5);
    res.status(HTTP_STATUS.OK).json({ status: "success", qty: data.length, payload: data });
  } catch (err) { next(err); }
};

// ── INSERTAR en MongoDB ──────────────────────────────────────────

export const seedUsers = async (req, res, next) => {
  try {
    const result = await mockService.seedUsers(req.query.qty || 10);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};

export const seedRepartidores = async (req, res, next) => {
  try {
    const result = await mockService.seedRepartidores(req.query.qty || 5);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};

export const seedProducts = async (req, res, next) => {
  try {
    const result = await mockService.seedProducts(req.query.qty || 10);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};

export const seedOrders = async (req, res, next) => {
  try {
    const result = await mockService.seedOrders(req.query.qty || 10);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};

export const seedDeliveries = async (req, res, next) => {
  try {
    const result = await mockService.seedDeliveries(req.query.qty || 5);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};

export const seedAll = async (req, res, next) => {
  try {
    const result = await mockService.seedAll(req.query.qty || 5);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: result });
  } catch (err) { next(err); }
};
