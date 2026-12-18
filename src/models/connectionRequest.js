import mongoose from "mongoose";

const connectionRequestSchema = new mongoose.Schema({
    fromUserId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        require: true
    },
    toUserId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        require: true
    },
    status:{
        type: String,
        enum:{
            values: ['interested','ignore','accept','reject'],
            message: `{VALUE} not a valid status`
        }
    }
},{timestamps: true});

connectionRequestSchema.index({fromUserId: 1, toUserId: 1})

connectionRequestSchema.pre("save",function(next){
    const request = this;
    if(request.fromUserId.equals(request.toUserId)){
        throw new Error("self request not allowed")
    }
})

export default mongoose.model("ConnectionRequest",connectionRequestSchema);