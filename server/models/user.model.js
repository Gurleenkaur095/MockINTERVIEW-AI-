import mongoose from  "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type : String,
        required : true
    },
    email: {
        type: String,
        required : true,
        unique : true
    },
    credits: {
        type: Number,
        default : 100
    }
}, { timestamps : true });

const User = mongoose.model("User", userSchema); // creates a User model based on the userSchema

export default User; // exports the User model so that it can be used in other parts of the application