import { Router } from "express";
import {
  getTourists,
  getTouristById,
  createTourist,
  updateTourist,
  deleteTourist
} from "../controllers/toutist.controller";

const router = Router();

router.get("/", getTourists);
router.get("/:id", getTouristById);
router.post("/", createTourist);
router.put("/:id", updateTourist);
router.delete("/:id", deleteTourist);

export default router;