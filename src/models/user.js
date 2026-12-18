import mongoose from "mongoose";
import validator from "validator";
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
        trim: true,
        minLength: 4,
        maxLength: 40
    },
    lastName:{
        type: String,
        trim: true,
        minLength: 4,
        maxLength: 40
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 10,
        maxLength: 100,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("invalid email");
            }
        }
    },
    password:{
        type: String,
        required: true,
        minLength: 8
    },
    age:{
        type: Number,
        min: 18
    },
    gender:{
        type: String,
        trim: true,
        validate(value){
            const allowed = ['male','female','other'];
            if(value && !allowed.includes(value)){
                throw new Error("invalid gender");
            }
        }
    },
    photo:{
        type: String,
        default: "",
        trim: true,
        validate(value){
            if(value && !validator.isURL(value)){
                throw new Error("not a valid photo url")
            }
        }
    },
    about:{
        type: String,
        default: "dummy about",
        trim: true
    },
    skills:{
        type: [String]
    }
});

userSchema.methods.getJwt = function(){
   const token  = jwt.sign({userId: this.id},"SECRET",{expiresIn: '1d'});
   return token;
};

userSchema.methods.validatePassword = async function(userPassword) {
    const isValid = await bcrypt.compare(userPassword,this.password);
    return isValid;
}

export default mongoose.model("User",userSchema)