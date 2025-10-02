import express from "express";
import { createCompra, getCompras } from "../controllers/compraController.js";

const router = express.Router();

router.post("/", createCompra);
router.get("/", getCompras);

export default router;