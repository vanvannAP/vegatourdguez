import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import touristRoutes from "../routes/tourist.routes";
import "./db";

dotenv.config({ path: './src/.env' });

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tourists", touristRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});