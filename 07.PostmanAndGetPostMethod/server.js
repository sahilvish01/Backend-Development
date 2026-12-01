const express = require("express");
const app = express();

// Postman api testing ke liye use hota hai but iske ilava bhi iske bahut kaam hai 


// app.use sabhi tarah ki request ko handle kar sakta hai 
// But usme agar Routing partially match karte hai tab bhi voh uss function ko call kar deta hai

// app.use("/", (req,res) => {
//     res.end("Hello")
// })

app.use(express.json());    //Parsing
// Data ko JSON(bits) ki form se JS object mein convert kar diya

// Incoming JSON request body ko JavaScript object mein parse karta hai.

app.get("/", (req,res) => 
{
    res.end(JSON.stringify({name:"Sahil", age:20, role: "Daveloper"})); 
})

app.post("/", (req,res) => 
{
    console.log(req.body);
    res.end("Data Saved Successfully!!");
})

app.listen(4000, () =>
{
    console.log("Listening at 4000");
})