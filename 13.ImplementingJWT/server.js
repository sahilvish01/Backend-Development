// Implementing JWT

import "dotenv/config"
import express from "express"
import mongoose from "mongoose"
import User from "./userSchema.js";
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser";

// Creating Express App
const app = express();

// Connencting with Database
async function connectDB()
{
    await mongoose.connect(process.env.MONGO_URI);
}

// Creating and listening a server
async function startServer()
{
    try
    {
        await connectDB();
        app.listen(3000, () => 
        {
            console.log("Server Starts Listening at 3000");
        })
    }
    catch(err)
    {
        console.log("Server failed to start: ",err.message);
        process.exit(1);
    }
}

// Parsing: 
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) =>
{
    res.send("Jai Shree Ganesh");
})

app.post("/signup", async (req, res) =>
{
    try
    {
        const user = await User.create(req.body);

        const token = jwt.sign({sub: String(user._id)}, process.env.JWT_SECRET, {expiresIn: "30m"});

        res.cookie("token", token, 
        {
            httpOnly: true,
            secure: false,
            maxAge: 30*60*1000
        });
        
        res.status(201).json({message: "User Created successfully!"});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Failed to create user"});
    }
})

app.get("/user", async (req, res) => 
{
    try
    {
        const {token} = req.cookies;

        // token verification
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findOne(payload.sub).select("-password -_id -__v");


        if(!user)
        {
            const error = new Error("Data Not Found");
            error.status = 404;
            throw error;
        }

        res.status(200).json({message: "User Details Found!", user});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});
    }
})

startServer();