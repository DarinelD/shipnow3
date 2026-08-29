import {
  USER_ROLES,
  ORDER_STATUS,
  ORDER_PRIORITY,
  DELIVERY_STATUS,
} from "../constants/index.js";

// Datos base para generar nombres, emails y direcciones realistas
const FIRST_NAMES = ["Ana", "Luis", "María", "Carlos", "Laura", "Jorge", "Sofía", "Diego", "Valentina", "Andrés"];
const LAST_NAMES = ["García", "López", "Martínez", "Rodríguez", "Hernández", "Pérez", "González", "Sánchez", "Ramírez", "Torres"];
const STREETS = ["Av. Insurgentes", "Calle Reforma", "Blvd. Ávila Camacho", "Calle Hidalgo", "Av. Juárez", "Calle Morelos"];
const CITIES = ["CDMX", "Guadalajara", "Monterrey", "Puebla", "Querétaro"];
const CATEGORIES = ["embalaje", "electronica", "ropa", "alimentos", "hogar"];

// Helper: número aleatorio entre min y max
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper: elemento aleatorio de un array
const pick = (arr) => arr[rand(0, arr.length - 1)];

// Helper: valor aleatorio de un objeto de constantes
const pickConst = (obj) => pick(Object.values(obj));

// Helper: genera un email a partir de nombre y apellido
const toEmail = (first, last) =>
  `${first.toLowerCase()}.${last.toLowerCase()}${rand(1, 99)}@shipnow.test`;

// Genera un usuario simulado (sin guardar en DB)
export const generateUser = (role = null) => {
  const firstName = pick(FIRST_NAMES);
  const lastName = pick(LAST_NAMES);
  const assignedRole = role || pickConst(USER_ROLES);

  return {
    firstName,
    lastName,
    email: toEmail(firstName, lastName),
    password: "test1234",
    role: assignedRole,
    active: true,
  };
};

// Genera un repartidor simulado (usuario con rol REPARTIDOR)
export const generateRepartidor = () => generateUser(USER_ROLES.REPARTIDOR);

// Genera un pedido simulado asociado a un userId
export const generateOrder = (userId) => {
  const qty = rand(1, 4);
  const unitPrice = rand(50, 500);
  const quantity = rand(1, 5);

  return {
    userId,
    products: Array.from({ length: qty }, () => ({
      productId: null, // simulado, sin referencia real
      quantity,
      unitPrice,
    })),
    total: unitPrice * quantity * qty,
    status: pickConst(ORDER_STATUS),
    priority: pickConst(ORDER_PRIORITY),
    address: `${pick(STREETS)} #${rand(1, 999)}, ${pick(CITIES)}`,
    notes: "Pedido generado por mock",
  };
};

// Genera una entrega simulada asociada a un orderId y repartidorId
export const generateDelivery = (orderId, repartidorId) => {
  const daysAhead = rand(1, 7);
  const estimated = new Date();
  estimated.setDate(estimated.getDate() + daysAhead);

  return {
    orderId,
    repartidorId,
    status: pickConst(DELIVERY_STATUS),
    estimatedDelivery: estimated,
    notes: "Entrega generada por mock",
  };
};

// Genera un producto simulado
export const generateProduct = () => {
  const names = ["Caja chica", "Caja mediana", "Caja grande", "Sobre acolchado", "Pallet", "Bolsa térmica"];
  const name = pick(names);
  const code = `PROD-${Date.now()}-${rand(100, 999)}`;

  return {
    name,
    description: `${name} para envíos nacionales`,
    price: rand(50, 2000),
    stock: rand(0, 100),
    category: pick(CATEGORIES),
    code,
  };
};
