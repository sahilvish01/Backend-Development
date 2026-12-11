import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    name: 
    {
        type:String,
        minLength: 3,
        maxLength: 20,
        required:true
    },

    accountNumber: 
    {
        type: Number,
        minLength: 4,
        maxLength:4,
        unique: true,
        index: true,        // B+ tree create kara rahe hai 
        required: true
    },
    
    city: 
    {
        type:String,
        minLength: 3,
        maxLength: 20,
    },

    age: 
    {
        type: Number,
        min: 18,
        max: 100,
        required: true
    },

    balance: 
    {
        type: Number,
        min: 0,
        max: 100000000,
        default:0
    },

    accountType:
    {
        type: String,
        enum: ["current", "saving"],
        default: "saving"
    }
})

const User = mongoose.model("user", userSchema);

// By default users collection create kar dega "s" lagayega end mein

export default User;