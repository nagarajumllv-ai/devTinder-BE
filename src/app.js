import express from 'express';
import { userAuth } from "./middlewares/auth.js";
import connectToDB from './config/db.js';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.route.js';
import profileRouter from "./routes/profile.route.js"
import requestRouter from "./routes/request.route.js";
import userRouter from "./routes/user.route.js";
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}))

//no auth apis
app.use("/auth", authRouter)

//auth apis
app.use(userAuth);
app.use("/profile", profileRouter);
app.use("/request", requestRouter);
app.use("/user",userRouter)


connectToDB().then(() => {
    console.log("db connected")
    app.listen(3000, () => console.log("listening 3000"))
})



