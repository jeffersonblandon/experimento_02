// src/app.js
import express from "express"; // Asumiendo que también necesitas importar express
import authRoutes from "./routes/authRoutes.js"; // <-- MANTENER SOLO ESTA LÍNEA

const app = express();
// ... (resto de tu código)
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("¡Bienvenido a la aplicación!");
})

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));
