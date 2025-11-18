import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
    res.json({ message: "Users retrieved" });
});

router.get("/:id", (req, res) => {
    res.json({message: `user ${req.params.id} retrieved`});
});

router.put("/:id", (req, res) => {
    res.json({message: `user ${req.params.id} updated`}).status(201);
});

router.delete("/:id", (req, res) => {
    res.json({message: `user ${req.params.id} deleted;`});
});

export default router;