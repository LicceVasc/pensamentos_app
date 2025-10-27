import express from "express";
import cors from "cors";
import { errorHandler } from "./shared/error/errorHandler.js";
import { conn } from "./config/sequelize.js";
import './shared/database/associations.js'

import usuarioRoutes from "./features/usuario/usuarioRoutes.js"
import pensamentoRoutes from "./features/pensamento/pensamentoRoutes.js"

const app = express();

conn.sync()

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

//todas as rotas
app.use("/api/v1/usuarios", usuarioRoutes)
app.use("/api/v1/pensamentos", pensamentoRoutes)

//404
app.use((request, response) => {
  response.status(404).json({
    success: false,
    statusCode: 404,
    message: "Rota não encontrada",
  });
});

//ERROR
app.use(errorHandler);

export default app;
