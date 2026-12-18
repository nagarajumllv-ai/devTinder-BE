import express from 'express';
import ConnectionRequest from '../models/connectionRequest.js';
import User from "../models/user.js";

const router = express.Router();

const SAFEFIELDS = ['firstName', 'lastName', 'email', 'age', '_id', 'photo'];

router.get("/requests", async (req, res) => {
    try {
        const user = req.user;

        const data = await ConnectionRequest.find({
            toUserId: user.id,
            status: 'interested'
        }).populate("fromUserId", SAFEFIELDS).lean();

        const fromatedData = data.map(r => ({
            ...r,
            fromUserId: r.fromUserId._id,
            fromUserDetails: { ...r.fromUserId }
        }));

        res.send({ requests: fromatedData });

    } catch (e) {
        console.log(e);
        res.status(400).send(e.message);
    }
})

router.get("/connections", async (req, res) => {
    try {
        const user = req.user;

        const data = await ConnectionRequest.find({
            $or: [
                {
                    status: 'accept',
                    fromUserId: user._id
                },
                {
                    status: 'accept',
                    toUserId: user._id
                }
            ]
        }).populate("fromUserId", SAFEFIELDS).populate("toUserId", SAFEFIELDS).lean();

        const connections = data.map(r => {
            if (user._id.equals(r.fromUserId._id)) {
                return r.toUserId;
            } else {
                return r.fromUserId;
            }
        });

        res.send({ connections });

    } catch (e) {
        console.log(e);
        res.status(400).send(e.message);
    }
})

router.get("/feed", async (req, res) => {
    try {
        let limit = parseInt(req.query.limit) || 2;
        const user = req.user;
        const hideUsers = await ConnectionRequest.find({
            $or: [
                { fromUserId: user._id },
                { toUserId: user._id }
            ]
        }).select("fromUserId toUserId");
        const uniqueUsers = new Set();
        hideUsers.forEach(u => {
            uniqueUsers.add(u.fromUserId.toString());
            uniqueUsers.add(u.toUserId.toString());
        });

        const users = await User.find({
            $and: [
                { _id: { $nin: Array.from(uniqueUsers) } },
                { _id: { $ne: user._id } }
            ]
        }).limit(limit).lean();

        res.send({ users } );

    } catch (e) {
    res.status(400).send(e.message);
}
})

export default router;