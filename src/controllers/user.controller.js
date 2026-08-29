import { UserService } from "../services/user.service.js";
import { HTTP_STATUS } from "../constants/index.js";

const userService = new UserService();

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: users });
  } catch (err) { next(err); }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: user });
  } catch (err) { next(err); }
};

export const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(HTTP_STATUS.CREATED).json({ status: "success", payload: user });
  } catch (err) { next(err); }
};

export const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    res.status(HTTP_STATUS.OK).json({ status: "success", payload: user });
  } catch (err) { next(err); }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await userService.deleteUser(req.params.id);
    res.status(HTTP_STATUS.OK).json({ status: "success", message: "Usuario desactivado", payload: user });
  } catch (err) { next(err); }
};
