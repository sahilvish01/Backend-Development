const express = require("express");
const app = express();

// Middleware
app.use((req,res,next) => 
{
    // Authentication
    // Validation etc

    // Logs
    console.log(`${new Date()} ${req.method}`);

    next();     // Isse hi next function ke paas control paas hota hai jiska route same ho
})


app.get("/", (req, res) => 
{
    res.end("Hey!!");
})

app.post("/", (req, res) =>
{
    res.end("Message Recieved");
})

app.listen(4000, () =>
{
    console.log("Server is listening at 4000");
})