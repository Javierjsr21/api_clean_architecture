import express from "express";
import userRoutes from "../routes/userRoutes.js";
import clientRoutes from "../routes/clientRoutes.js";
import compraRoutes from "../routes/compraRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/compras", compraRoutes);

app.get("/", (req, res) => {
  res.send("🚀 API funcionando");
});

export default app;