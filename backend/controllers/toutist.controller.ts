import { Request, Response } from "express";
import { pool } from "../src/db";

// Obtener todos los turistas
export const getTourists = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM tourists");
    res.json(result.rows);
  } catch (err) {
    console.error("Error getTourists:", err);
    res.status(500).json({ error: String(err) });
  }
};

// Obtener un turista por ID
export const getTouristById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM tourists WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Turista no encontrado" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener turista" });
  }
};

// Crear turista
export const createTourist = async (req: Request, res: Response) => {
  try {
    const { id, name, lastName, country, age, email, phone, place } = req.body;
    const result = await pool.query(
      `INSERT INTO tourists (id, name, "lastName", country, age, email, phone, place)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [id, name, lastName, country, age, email, phone, place]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al crear turista" });
  }
};

// Actualizar turista
export const updateTourist = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, lastName, country, age, email, phone, place } = req.body;
    const result = await pool.query(
      `UPDATE tourists SET name=$1, "lastName"=$2, country=$3, age=$4, email=$5, phone=$6, place=$7
       WHERE id=$8 RETURNING *`,
      [name, lastName, country, age, email, phone, place, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar turista" });
  }
};

// Eliminar turista
export const deleteTourist = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM tourists WHERE id = $1", [id]);
    res.json({ message: "Turista eliminado" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar turista" });
  }
};