import express from "express";
import { validateSigninData, validateSignupData } from '../utils/validations.js';
import bcrypt from 'bcrypt';
import User from "../models/user.js";


const router = express.Router();

router.post("/signup", async (req, res) => {
    console.error("came here");
    try {
        //first validations of data
        validateSignupData(req.body)
        //enc of passwork
        const { password, ...rest } = req.body;
        const encPass = await bcrypt.hash(password, 10);
        rest.password = encPass;
        const user = new User(rest);
        await user.save();
        const token = user.getJwt();
        res.cookie("token", token);
        res.send({user});
    } catch (e) {
        console.log(e)
        res.status(401).json({message:e.message || "some error"})
    }
});

router.post("/signin",async (req, res) => {
    try {
        console.log(req.body);
        validateSigninData(req.body);
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("email - Invalid credentials")
        }
        const isPasswordValid = await user.validatePassword(password);
        if (!isPasswordValid) {
            throw new Error("pass - Invalid credentials")
        }
        const token = user.getJwt();
        res.cookie("token", token);
        res.send({data: user});

    } catch (e) {
        res.status(400).send(e.message);
    }
})

router.post("/signout",async (req, res) => {
    console.log("came");
    try {
       res.cookie('token',null,{expires: new Date(Date.now())}).send("logout success!")
    } catch (e) {
        res.status(400).send(e.message);
    }
})

export default router;