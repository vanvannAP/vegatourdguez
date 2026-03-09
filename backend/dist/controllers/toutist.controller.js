"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTourist = exports.updateTourist = exports.createTourist = exports.getTouristById = exports.getTourists = void 0;
const db_1 = require("../src/db");
// Obtener todos los turistas
const getTourists = async (req, res) => {
    try {
        const result = await db_1.pool.query("SELECT * FROM tourists");
        res.json(result.rows);
    }
    catch (err) {
        console.error("Error getTourists:", err);
        res.status(500).json({ error: String(err) });
    }
};
exports.getTourists = getTourists;
// Obtener un turista por ID
const getTouristById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db_1.pool.query("SELECT * FROM tourists WHERE id = $1", [id]);
        if (result.rows.length === 0)
            return res.status(404).json({ error: "Turista no encontrado" });
        res.json(result.rows[0]);
    }
    catch (err) {
        res.status(500).json({ error: "Error al obtener turista" });
    }
};
exports.getTouristById = getTouristById;
// Crear turista
const createTourist = async (req, res) => {
    try {
        const { id, name, lastName, country, age, email, phone, place } = req.body;
        const result = await db_1.pool.query(`INSERT INTO tourists (id, name, "lastName", country, age, email, phone, place)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`, [id, name, lastName, country, age, email, phone, place]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        res.status(500).json({ error: "Error al crear turista" });
    }
};
exports.createTourist = createTourist;
// Actualizar turista
const updateTourist = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, lastName, country, age, email, phone, place } = req.body;
        const result = await db_1.pool.query(`UPDATE tourists SET name=$1, "lastName"=$2, country=$3, age=$4, email=$5, phone=$6, place=$7
       WHERE id=$8 RETURNING *`, [name, lastName, country, age, email, phone, place, id]);
        res.json(result.rows[0]);
    }
    catch (err) {
        res.status(500).json({ error: "Error al actualizar turista" });
    }
};
exports.updateTourist = updateTourist;
// Eliminar turista
const deleteTourist = async (req, res) => {
    try {
        const { id } = req.params;
        await db_1.pool.query("DELETE FROM tourists WHERE id = $1", [id]);
        res.json({ message: "Turista eliminado" });
    }
    catch (err) {
        res.status(500).json({ error: "Error al eliminar turista" });
    }
};
exports.deleteTourist = deleteTourist;
