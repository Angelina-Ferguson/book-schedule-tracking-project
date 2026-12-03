import { Router } from "express";
import cors from 'cors';
import * as AuthenticationController from "../src/controllers/AuthenticationController.js";

const loginRouter = Router();

loginRouter.post("/", cors(), AuthenticationController.checkLogin);

export default loginRouter;