import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
{
    name: 
    {
        type: String,
        maxLength: 30,
        required: true,
    },
    password: 
    {
        type: String,
        minLength: 8,
        required: true
    },
    age:
    {
        type: Number,
        min: 14,
        max: 120,
    },
    email: 
    {
        type: String,
        sparse: true,
        unique: true,
        format: "email"
    },
    phoneNo: 
    {
        type: Number,
        minLength: 10,
        maxLength: 10,
        required: true,
        unique: true
    }
})

const User = mongoose.model("User", userSchema);

export default User;