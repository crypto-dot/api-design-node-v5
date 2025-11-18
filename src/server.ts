import express from "express";
import AuthRoute from "./routes/authRoutes.ts";
import UserRoute from "./routes/userRoutes.ts";
import HabitRoute from "./routes/habitRoutes.ts";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import { isTest } from "../env.ts";
const app = express();
// for security used in headers 
app.use(helmet());
// cors can have different options to allow certain domains to access your API since this is completely local this isn't necessary at all
app.use(cors());
// express.json() allows us to properly parse JSON being sent to the server
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(morgan("dev", {
    skip: () => isTest()
}))
app.get("/health", (_req, res) => {
    res.json({time: Date.now(), service: "Habit API"});
});

app.use("/api/auth", AuthRoute);
app.use("/api/users", UserRoute);
app.use("/api/habits", HabitRoute);

export {app};