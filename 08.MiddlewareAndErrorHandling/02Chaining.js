// Middleware Chaining

const express = require("express");
const app = express();

// Middleware Chaining mein route path ka prefix match ho kar bhi execution ho jata hai
app.use((req, res, next) =>         
{
    console.log("A");
    next();
})

app.use("/users", (req, res, next) =>
{
    console.log("B");
    next();
})

app.use("/users/ash", (req, res, next) =>
{
    console.log("C");
    next();
})

app.use("/about", (req, res, next) =>
{
    console.log("D");
    next();
})

app.get("/users/ash", (req, res) =>
{
    console.log("E");
    res.end("Hello");
})

app.listen(4000, () => 
{
    console.log("Server Starts listening");
})