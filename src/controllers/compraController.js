import Compra from "../infraestructure/models/Compra.js";

export const createCompra = async (req, res) => {
  try {
    const compra = new Compra(req.body);
    await compra.save();
    res.status(201).json(compra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getCompras = async (req, res) => {
  try {
    const compras = await Compra.find().populate("clientId");
    res.json(compras);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};