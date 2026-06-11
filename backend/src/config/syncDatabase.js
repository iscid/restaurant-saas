import Restaurante from "../models/Restaurante.js";

const syncDatabase = async () => {
  try {
    await Restaurante.sync({
      alter: true,
    });

    console.log("Tabla restaurantes sincronizada");
  } catch (error) {
    console.error(error);
  }
};

export default syncDatabase;
