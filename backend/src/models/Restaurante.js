import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Restaurante = sequelize.define(
  "restaurante",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    nombre: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    telefono: {
      type: DataTypes.STRING(20),
    },

    direccion: {
      type: DataTypes.TEXT,
    },

    logo: {
      type: DataTypes.STRING(255),
    },

    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: "restaurantes",
  },
);

export default Restaurante;
