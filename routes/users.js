import { Router } from "express";
import cors from 'cors';
import * as UsersController from "./src/controllers/UsersController.js";

const userRouter = Router();

userRouter.post("/create-user", cors(), UsersController.createUser);

export default userRouter;