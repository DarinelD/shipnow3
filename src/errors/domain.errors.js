import { AppError } from "./AppError.js";
import { HTTP_STATUS } from "../constants/index.js";

// ── Errores de recursos no encontrados ───────────────────────────

export class NotFoundError extends AppError {
  constructor(resource = "Recurso") {
    super(`${resource} no encontrado`, HTTP_STATUS.NOT_FOUND, "NOT_FOUND");
  }
}

export class UserNotFoundError extends AppError {
  constructor() {
    super("Usuario no encontrado", HTTP_STATUS.NOT_FOUND, "USER_NOT_FOUND");
  }
}

export class ProductNotFoundError extends AppError {
  constructor() {
    super("Producto no encontrado", HTTP_STATUS.NOT_FOUND, "PRODUCT_NOT_FOUND");
  }
}

export class OrderNotFoundError extends AppError {
  constructor() {
    super("Pedido no encontrado", HTTP_STATUS.NOT_FOUND, "ORDER_NOT_FOUND");
  }
}

export class DeliveryNotFoundError extends AppError {
  constructor() {
    super("Entrega no encontrada", HTTP_STATUS.NOT_FOUND, "DELIVERY_NOT_FOUND");
  }
}

// ── Errores de conflicto / duplicados ────────────────────────────

export class DuplicateEmailError extends AppError {
  constructor() {
    super("Ya existe un usuario registrado con ese email", HTTP_STATUS.CONFLICT, "DUPLICATE_EMAIL");
  }
}

export class DuplicateProductCodeError extends AppError {
  constructor(code) {
    super(`Ya existe un producto con el código ${code}`, HTTP_STATUS.CONFLICT, "DUPLICATE_PRODUCT_CODE");
  }
}

// ── Errores de validación / datos inválidos ───────────────────────

export class ValidationError extends AppError {
  constructor(message) {
    super(message, HTTP_STATUS.BAD_REQUEST, "VALIDATION_ERROR");
  }
}

export class InvalidRoleError extends AppError {
  constructor(validRoles) {
    super(
      `Rol inválido. Roles permitidos: ${validRoles.join(", ")}`,
      HTTP_STATUS.BAD_REQUEST,
      "INVALID_ROLE"
    );
  }
}

export class InvalidStatusError extends AppError {
  constructor(validStatuses) {
    super(
      `Estado inválido. Estados permitidos: ${validStatuses.join(", ")}`,
      HTTP_STATUS.BAD_REQUEST,
      "INVALID_STATUS"
    );
  }
}

// ── Errores del módulo de mocks ───────────────────────────────────

export class InvalidMockQuantityError extends AppError {
  constructor() {
    super(
      "La cantidad debe ser un número entero positivo entre 1 y 100",
      HTTP_STATUS.BAD_REQUEST,
      "INVALID_MOCK_QUANTITY"
    );
  }
}

export class MockSeedDependencyError extends AppError {
  constructor(message) {
    super(message, HTTP_STATUS.BAD_REQUEST, "MOCK_SEED_DEPENDENCY");
  }
}

export class MockInsertError extends AppError {
  constructor(collection) {
    super(
      `Error al insertar datos de prueba en la colección ${collection}`,
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      "MOCK_INSERT_ERROR"
    );
  }
}
