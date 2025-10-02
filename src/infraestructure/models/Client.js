import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  document: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  whatsapp: { type: String }
});

const Client = mongoose.model("Client", clientSchema);

export default Client;