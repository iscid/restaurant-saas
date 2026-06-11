import * as restauranteService from "../services/restauranteService.js";

export const listar = async (req, res) => {
  try {
    const restaurantes = await restauranteService.obtenerRestaurantes();

    res.status(200).json(restaurantes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const obtener = async (req, res) => {
  try {
    const restaurante = await restauranteService.obtenerRestaurantePorId(
      req.params.id,
    );

    if (!restaurante) {
      return res.status(404).json({
        message: "Restaurante no encontrado",
      });
    }

    res.json(restaurante);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const crear = async (req, res) => {
  try {
    console.log("Body: ", req.body);

    const restaurante = await restauranteService.crearRestaurante(req.body);

    res.status(201).json(restaurante);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const actualizar = async (req, res) => {
  try {
    const restaurante = await restauranteService.actualizarRestaurante(
      req.params.id,
      req.body,
    );

    if (!restaurante) {
      return res.status(404).json({
        message: "Restaurante no encontrado",
      });
    }

    res.json(restaurante);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const eliminar = async (req, res) => {
  try {
    const eliminado = await restauranteService.eliminarRestaurante(
      req.params.id,
    );

    if (!eliminado) {
      return res.status(404).json({
        message: "Restaurante no encontrado",
      });
    }

    res.json({
      message: "Restaurante eliminado",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
