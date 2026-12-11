// Importing 
import express from "express";
import mongoose from "mongoose";
import User from "./userSchema.js";

// Creating Express App
const app = express();

// Connecting mongoose with express app
await mongoose.connect("mongodb+srv://sahilvish6542_db_user:eiGcusI79XDDQiSD@cluster0.rwve5b6.mongodb.net/bank_db")

// Parsing 
app.use(express.json());

// get data
app.get("/users", async (req, res) =>
{
    const allUsers = await User.find();

    if(!allUsers)
    {
        res.status(404).json({message:"No Data Found", allUsers});
        return;
    }

    res.status(200).json({message:"Data Found", allUsers});
})

app.get("/users/:accountNumber", async (req, res) =>
{
    const accountNumber = req.params.accountNumber;
    const user = await User.findOne({accountNumber});

    if(!user)
    {
        res.status(404).json({message:"User Not Found", user});
        return;
    }

    res.status(200).json({message:"User Found", user});
})


// post data
app.post("/users", async (req, res) => 
{
    console.log(req.body);
    
    const user = await User.create(req.body);

    res.status(201).json({message:"Account Created Sucessfully", user});     // Failed ki condition add karna hai
})

// post data in bulk
app.post("/users/bulk", async (req, res) => 
{
    console.log(req.body);
    
    const users = await User.insertMany(req.body);

    res.status(201).json({message:"Data Uploaded Sucessfully", users});     // Failed ki condition add karna hai
})


// Delete
app.delete("/users/:accountNumber", async (req, res) =>
{
    const accountNumber = req.params.accountNumber;
    const user = await User.findOneAndDelete({accountNumber});

    if(!user)
    {
        res.status(404).json({message:"User Not Found", user});
        return;
    }

    res.status(200).json({message:"Account Deleted Sucessfully", user});
})

// Update
app.patch("/users", async (req, res) =>
{    
    const user = await User.findOneAndUpdate(req.query, req.body, {new: true});

    if(!user)
    {
        res.status(404).json({message:"User Not Found", user});
        return;
    }

    res.status(200).json({message:"Account Updated Sucessfully", user});
})

app.listen(3000, () =>
{
    console.log("Server starts listening..");
})