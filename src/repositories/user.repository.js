import { UserModel } from "../models/user.model.js";

// Único lugar de la app que conoce Mongoose/MongoDB para Usuarios
// Proyección por defecto: excluye password y __v

export class UserRepository {
  async getAll() {
    return await UserModel.find({ active: true }).select("-password -__v").lean();
  }

  async getById(id) {
    return await UserModel.findById(id).select("-password -__v").lean();
  }

  async getByEmail(email) {
    // Este método SÍ incluye password porque lo necesita el Service para autenticar
    return await UserModel.findOne({ email }).select("-__v").lean();
  }

  async create(data) {
    const user = new UserModel(data);
    return await user.save();
  }

  async update(id, data) {
    const { _id, password, ...updateData } = data; // nunca se actualiza password por esta vía
    return await UserModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password -__v");
  }

  async delete(id) {
    // Soft delete: marca como inactivo en vez de borrar
    return await UserModel.findByIdAndUpdate(
      id,
      { active: false },
      { new: true }
    ).select("-password -__v");
  }
}
