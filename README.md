# ShipNow API

API REST con arquitectura por capas **Controller → Service → Repository**.

## Cómo correr el proyecto localmente

```bash
# 1. Instalar dependencias
npm install

# 2. Crear el archivo .env
cp .env.example .env

# 3. Iniciar MongoDB (macOS)
brew services start mongodb-community

# 4. Iniciar el servidor
npm run dev
```

## Variables de entorno

```env
PORT=8080
MONGODB_URI=mongodb://localhost:27017/shipnow
NODE_ENV=development
```

> Si falta cualquiera de estas variables, la app lanza un error descriptivo y **no arranca**.

## Estructura del proyecto

```
src/
├── app.js
├── config/
│   ├── env.config.js         ← Validación de variables de entorno
│   └── db.config.js          ← Conexión a MongoDB
├── constants/
│   └── index.js              ← Roles, estados, prioridades (Object.freeze)
├── models/
│   ├── product.model.js
│   ├── user.model.js
│   ├── order.model.js
│   └── delivery.model.js
├── repositories/
│   ├── product.repository.js
│   └── user.repository.js
├── services/
│   ├── product.service.js
│   └── user.service.js
├── controllers/
│   ├── product.controller.js
│   └── user.controller.js
├── routes/
│   ├── product.routes.js
│   └── user.routes.js
└── mocks/
    ├── generators.js         ← Funciones puras que generan datos falsos
    ├── mock.repository.js    ← Inserta datos en MongoDB
    ├── mock.service.js       ← Orquesta generación e inserción
    ├── mock.controller.js    ← Maneja req/res
    └── mock.router.js        ← Router bajo /api/mocks
```

## Endpoints de Mocking `/api/mocks`

### Generar datos sin guardar (GET)

| Endpoint | Descripción |
|---|---|
| `GET /api/mocks/users?qty=5` | Genera usuarios simulados |
| `GET /api/mocks/repartidores?qty=5` | Genera repartidores simulados |
| `GET /api/mocks/products?qty=5` | Genera productos simulados |
| `GET /api/mocks/orders?qty=5` | Genera pedidos simulados |
| `GET /api/mocks/deliveries?qty=5` | Genera entregas simuladas |

### Insertar en MongoDB (POST)

> Orden recomendado: users → repartidores → products → orders → deliveries

| Endpoint | Descripción |
|---|---|
| `POST /api/mocks/seed/users?qty=10` | Inserta usuarios en DB |
| `POST /api/mocks/seed/repartidores?qty=5` | Inserta repartidores en DB |
| `POST /api/mocks/seed/products?qty=10` | Inserta productos en DB |
| `POST /api/mocks/seed/orders?qty=10` | Inserta pedidos (requiere usuarios) |
| `POST /api/mocks/seed/deliveries?qty=5` | Inserta entregas (requiere pedidos y repartidores) |
| `POST /api/mocks/seed/all?qty=5` | Inserta todo en el orden correcto |

## ¿Por qué separar Service y Repository?

**Repository** habla exclusivamente con MongoDB. Encapsula filtros, proyecciones y operadores de Mongoose. Si cambiamos de base de datos, solo tocamos el Repository.

**Service** contiene las reglas de negocio: si el stock es 0 el status es OUT_OF_STOCK, no se puede crear un producto con código duplicado, etc. Estas reglas pertenecen al dominio, no a la base de datos.

Esta separación permite testear el Service con un Repository mockeado sin necesitar una base de datos real.

## Manejo de errores (Módulo 3)

### Estructura uniforme de respuesta de error

Todos los errores responden con este formato:

```json
{
  "status": "error",
  "errorCode": "USER_NOT_FOUND",
  "message": "Usuario no encontrado",
  "timestamp": "2026-07-01T20:00:00.000Z"
}
```

### Errores del dominio implementados

| errorCode | HTTP | Descripción |
|---|---|---|
| `USER_NOT_FOUND` | 404 | Usuario no encontrado |
| `PRODUCT_NOT_FOUND` | 404 | Producto no encontrado |
| `ORDER_NOT_FOUND` | 404 | Pedido no encontrado |
| `DUPLICATE_EMAIL` | 409 | Email ya registrado |
| `DUPLICATE_PRODUCT_CODE` | 409 | Código de producto duplicado |
| `INVALID_ROLE` | 400 | Rol no permitido |
| `INVALID_STATUS` | 400 | Estado no permitido |
| `INVALID_MOCK_QUANTITY` | 400 | qty inválido (debe ser 1-100) |
| `MOCK_SEED_DEPENDENCY` | 400 | Faltan datos previos para el seed |
| `MOCK_INSERT_ERROR` | 500 | Error al insertar en MongoDB |
| `INVALID_ID` | 400 | ID con formato inválido |
| `ROUTE_NOT_FOUND` | 404 | Ruta inexistente |

### Cómo probar casos inválidos

**ID inválido:**
```
GET /api/products/id-invalido
→ 400 INVALID_ID
```

**Usuario no encontrado:**
```
GET /api/users/000000000000000000000099
→ 404 USER_NOT_FOUND
```

**Email duplicado:**
```
POST /api/users (con email ya existente)
→ 409 DUPLICATE_EMAIL
```

**Cantidad inválida en mocks:**
```
GET /api/mocks/users?qty=-5
GET /api/mocks/users?qty=200
GET /api/mocks/users?qty=abc
→ 400 INVALID_MOCK_QUANTITY
```

**Seed sin datos previos:**
```
POST /api/mocks/seed/orders (sin usuarios en DB)
→ 400 MOCK_SEED_DEPENDENCY
```

**Ruta inexistente:**
```
GET /api/ruta-que-no-existe
→ 404 ROUTE_NOT_FOUND
```
