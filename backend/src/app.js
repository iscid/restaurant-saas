import express from "express";
import cors from "cors";

import restauranteRoutes from "./routes/restauranteRoutes.js";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/restaurantes", restauranteRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Restaurant SaaS API funcionando",
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Ruta no encontrada",
  });
});

app.use(notFound);
app.use(errorHandler);

export default app;
