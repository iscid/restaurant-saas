import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

console.log({
  host: process.env.DB_HOST,
  host: process.env.DB_PORT,
  host: process.env.DB_NAME,
  host: process.env.DB_USER,
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",

    logging: false,

    define: {
      timestamps: true,
      underscored: true,
      freezeTableName: true,
    },
  },
);

export default sequelize;
