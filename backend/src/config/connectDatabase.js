import sequelize from "./database.js";

const connectDatabase = async () => {
  try {
    await sequelize.authenticate();

    console.log("Conexión a PostgreSQL exitosa");
  } catch (error) {
    console.error("Error conectando a PostgreSQL");

    console.error(error.message);

    process.exit(1);
  }
};

export default connectDatabase;
