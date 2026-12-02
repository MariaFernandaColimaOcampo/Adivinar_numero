import express from "express";
import cors from "cors";
import partidasRouter from "./PartidaService.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("API del juego de adivinanzas");
});

app.use("/partidas", partidasRouter);

export default app;