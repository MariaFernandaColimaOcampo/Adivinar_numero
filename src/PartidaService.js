import { Router } from "express";

const partidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

let siguienteId = 3

partidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas)
});

partidasRouter.post("/", (req, res) => {
    const { jugador } = req.body ?? {}

    if (typeof jugador !== "string" || jugador.trim() === "") {
        res.status(400).json({ error: "El jugador es requerido" })
        return
    }

    const nuevaPartida = {
        id: siguienteId,
        jugador: jugador.trim(),
        numeroSecreto: Math.floor(Math.random() * 10) + 1,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    }

    siguienteId = siguienteId + 1

    partidas.push(nuevaPartida)

    res.status(201).json(nuevaPartida)
});

partidasRouter.post("/:id/adivinar", (req, res) => {
    const id = Number(req.params.id)
    const { numero } = req.body ?? {}

    if (Number.isNaN(id)) {
        res.status(400).json({ error: "El id debe ser un número válido" })
        return
    }

    if (typeof numero !== "number" || numero < 1 || numero > 10) {
        res.status(400).json({ error: "El numero debe ser un número entre 1 y 10" })
        return
    }

    const partida = partidas.find(partida => partida.id === id)

    if (!partida) {
        res.status(404).json({ error: "Partida no encontrada" })
        return
    }

    if (partida.estado === "FINALIZADA") {
        res.status(400).json({ error: "La partida ya está finalizada" })
        return
    }

    partida.intentos = partida.intentos + 1

    if (numero < partida.numeroSecreto) {
        res.status(200).json({ mensaje: "El número secreto es mayor", intentos: partida.intentos })
        return
    }

    if (numero > partida.numeroSecreto) {
        res.status(200).json({ mensaje: "El número secreto es menor", intentos: partida.intentos })
        return
    }

    partida.estado = "FINALIZADA"
    partida.ganado = true

    res.status(200).json({ mensaje: "¡Adivinaste el número!", partida: partida })
});

export default partidasRouter;