import express from "express";
import isAuth from "..//middlewares/isAuth.js";
import { getCurrentUser } from "../controllers/user.controller.js";

const userRouter = express.Routeruter();

userRouter.get("/current-user", isAuth, getCurrentUser); // Route to get the current user, protected by isAuth middleware

export default userRouter;  