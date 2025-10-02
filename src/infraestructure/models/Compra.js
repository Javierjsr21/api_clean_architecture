import mongoose from "mongoose";

const compraSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: "Client", required: true },
  product: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

const Compra = mongoose.model("Compra", compraSchema);

export default Compra;