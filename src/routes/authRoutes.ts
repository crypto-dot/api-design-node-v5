import {Router} from "express";

const router = Router();

router.post("/register", (_req,res) => {
    res.json({
        message: "User signed up"
    }).status(201);
});

router.post("/login", (_req, res) => {
    res.json({
        message: "User logged in"
    }).status(201);
});

export default router;