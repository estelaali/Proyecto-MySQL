import "dotenv/config";
import express from "express";
import cors from "cors";
import sequelize from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);

// Probar conexión a la DB al arrancar
(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión a MySQL OK");
    // No cambies el esquema: ya tenés la tabla creada.
    // Si quisieras crear/ajustar tablas automáticamente:
    // await sequelize.sync({ alter: true });
  } catch (err) {
    console.error("❌ Error conectando a MySQL:", err.message);
  }
})();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server http://localhost:${PORT}`));