import express from "express";
import bcrypt from "bcrypt";
import { validatePassword } from "../utils/validations.js";

const router = express.Router();

router.get("/", async (req, res) => {
    console.log(req.user);
    res.send(req.user);
})

router.patch("/update", async (req, res) => {
    try {
        const allowedFields = ['firstName', 'lastName', 'age', 'gender', 'userId'];
        const isAllowed = Object.entries(req.body).map(a => a[0]).every(k => allowedFields.includes(k));
        if (!isAllowed) {
            throw new Error("extra fields");
        }

        let user = req.user;
        Object.entries(req.body).forEach(([key, value]) => {
            user[key] = value;
        });
        await user.save();
        res.send("user updated succesfully")
    } catch (e) {
        res.status(401).send(e.message)
    }
})

router.post("/changepassword",async(req,res)=>{
    try{
        const {password, newpassword} = req.body;
        if(password === newpassword) throw new Error("please enter new password!")
        validatePassword(newpassword);
        const user = req.user;
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) throw new Error("invalid password");
        user.password = await bcrypt.hash(newpassword,10);
        await user.save();
        res.cookie('token',null,{expires: new Date(Date.now())})
        res.send("done!.password changed")
    }catch(e){
        console.log(e);
        res.status(400).send(e.message);
    }
})

export default router