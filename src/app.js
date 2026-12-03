import express from 'express';
import cors from 'cors';
import indexRouter from "../routes/index.js";
import loginRouter from "../routes/login.js";
import 'dotenv/config.js';
import userRouter from '../routes/users.js';

const app = express();
const app_url = `http://localhost:${process.env.PORT}`
const api_url = `http://localhost:${process.env.API_PORT}/routes`
const allowedOrigins = [
  app_url, api_url 
];
app.use(express.json())
app.use(cors());

//note: verify that these will work for all subroutes from these points (ex /login works for /login/:id or something farther down the line)
app.use("/routes/", indexRouter);
app.use("/routes/login/", loginRouter);
app.use("/routes/users/", userRouter);

app.listen(process.env.API_PORT, () => {
  console.log(`Server running at http://localhost:${process.env.API_PORT}`);
});