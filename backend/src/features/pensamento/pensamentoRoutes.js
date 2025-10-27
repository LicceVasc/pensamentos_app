import { Router } from "express";
import { verifyToken } from "../../middlewares/verifyToken.js";
import { listarPensamentos } from "./pensamentoController.js";

const router = Router();

router.get("/", verifyToken , listarPensamentos);

export default router;
