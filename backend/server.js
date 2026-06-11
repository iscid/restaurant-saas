import dotenv from "dotenv";
import app from "./src/app.js";

import connectDatabase from "./src/config/connectDatabase.js";
import syncDatabase from "./src/config/syncDatabase.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();

  await syncDatabase();

  app.listen(PORT, () => {
    console.log(`
    =====================================
    Restaurant SaaS API
    Ambiente: ${process.env.NODE_ENV || "development"}
    Puerto: $[PORT]    
    =====================================    
    `);
  });
};

startServer();
