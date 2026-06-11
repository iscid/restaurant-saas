import Restaurante from "../models/Restaurante.js";

export const obtenerRestaurantes = async () => {
  return await Restaurante.findAll({
    order: [["id", "ASC"]],
  });
};

export const obtenerRestaurantePorId = async (id) => {
  return await Restaurante.findByPk(id);
};

export const crearRestaurante = async (data) => {
  return await Restaurante.create(data);
};

export const actualizarRestaurante = async (id, data) => {
  const restaurante = await Restaurante.findByPk(id);

  if (!restaurante) {
    return null;
  }

  await restaurante.update(data);

  return restaurante;
};

export const eliminarRestaurante = async (id) => {
  const restaurante = await Restaurante.findByPk(id);

  if (!restaurante) {
    return null;
  }

  await restaurante.destroy();

  return true;
};
