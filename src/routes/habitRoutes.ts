import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
    res.json({message: "habits"});
});

router.get("/:id", (req,res) => {
    res.json({message: `habit ${req.params.id} retrieved`});
});

router.post("/", (req, res) => {
    res.json({message: "habit created"}).status(201);
});

router.delete("/:id", (req, res) => {
    res.json({message: "habit deleted"});
});

router.post("/:id/compelete", (req, res) => {
    res.json({message: "habit completed"}).status(201);
});

export default router;