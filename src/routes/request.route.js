import express from "express";
import ConnectionRequest from "../models/connectionRequest.js";
import User from "../models/user.js";

const router =  express.Router();


router.post("/send/:status/:toUserId",async(req,res)=>{
    try{
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;
      //status check
      const allowedStatus  = ['interested','ignore'];
      if(!allowedStatus.includes(status)){
        throw new Error("invalid status");
      }
      //from user check
      const fromUser = await User.findById(toUserId);
      if(!fromUser){
        throw new Error("to user not present");
      }
      //dup check
      const isAlredyExist = await ConnectionRequest.find({
        $or:[
            {fromUserId,toUserId},
            {fromUserId: toUserId, toUserId: fromUserId}
        ]
      });
      console.log("check",isAlredyExist);
      if(isAlredyExist.length){
        throw new Error("connection request already exist");
      }


      const request = new ConnectionRequest({
           fromUserId,
           toUserId,
           status
      });
      await request.save();
      res.send("request sent successfully!");
    }catch(e){
        console.log(e);
        res.status(400).send(e.message);
    }
});

router.post("/review/:status/:requestId",async(req,res)=>{
   try{
    let user = req.user;
    const allowedStates = ['accept','reject'];
    const {status,requestId} = req.params;
    if(!allowedStates.includes(status)){
      throw new Error("invalid status")
    };
    const request = await ConnectionRequest.findOne({
      _id: requestId,
      status: 'interested',
      toUserId: user._id
    });
    if(!request){
      throw new Error("request not found")
    };
    request.status = status;
    await request.save();
    res.send("success");
   }catch(e){
    console.log(e);
    res.status(400).send(e.message);
   }
})

export default router;