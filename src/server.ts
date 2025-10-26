import express from "express";
import AuthRoute from "./routes/authRoutes.ts";
import UserRoute from "./routes/userRoutes.ts";
import HabitRoute from "./routes/habitRoutes.ts";

const app = express();

app.get("/health", (req, res) => {
    res.json({time: Date.now(), service: "Habit API"});
});

app.use("/api/auth", AuthRoute);
app.use("/api/users", UserRoute);
app.use("/api/habits", HabitRoute);

export {app};