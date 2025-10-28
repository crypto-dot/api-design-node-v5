import { Router } from "express";
import {z} from "zod/v4";
import { validateBody } from "../middleware/validation.ts";
const router = Router();

const createHabitSchema = z.object({
    name: z.string()
});
router.get("/", (req, res) => {
    res.json({message: "habits"});
});

router.get("/:id", (req,res) => {
    res.json({message: `habit ${req.params.id} retrieved`});
});

router.post("/", validateBody(createHabitSchema), (req, res) => {
    res.json({message: "habit created"}).status(201);
});

router.delete("/:id", (req, res) => {
    res.json({message: "habit deleted"});
});

router.post("/:id/compelete", (req, res) => {
    res.json({message: "habit completed"}).status(201);
});

export default router;