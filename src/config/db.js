import mongoose from "mongoose";

const connectToDB = async()=>{
    await mongoose.connect("mongodb+srv://nagarajumllv_db_user:AgV5NyCFdNoFyd6D@devtinder.qbix6vj.mongodb.net/devtinder")
}

export default connectToDB;