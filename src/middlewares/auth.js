import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const userAuth = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) throw new Error("UnAuthorized")
        const { userId } = jwt.verify(token, "SECRET");
        if (!userId) throw new Error("UnAuthorized")
        const user = await User.findById(userId);
        console.log(user);
        if (!user) throw new Error("User not Found!")
        req.user = user;
        next();
    } catch (e) {
        res.status(401).send(e.message)
    }
}