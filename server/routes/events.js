import express from "express";
import { create, view, update, deleteEvent } from "../controllers/event.js";
import Protected from "../middleware/auth.js";
const router = express.Router();

router.post("/create", Protected, create);
router.get("/view", view);
router.put("/update:id", Protected, update);
router.delete("/delete:id", Protected, deleteEvent);

export default router;
