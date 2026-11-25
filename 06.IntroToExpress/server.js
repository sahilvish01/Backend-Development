const { log } = require("console");
const express = require("express");

const app = express();

app.use("/abo{u}t",(req, res) =>    // "u" optional ho gaya
{
    res.end("about");
})

app.use("/home",(req, res) => 
{
    res.end("Jai Shree Ganesh");
})

// Route Parameters (Params)
app.use("/contact/:id/:name",(req, res) => 
{
    log(req.params);
    res.end("Contact");
})


// Sabse last mein rakhte hai "/"
app.use("/", (req,res) => 
{
    res.end("This is the front")
})


app.listen(4000, () => 
{
    log("listening at 4000 port")
})

// Jo bhi code mein changes karo use apply karne ke liye baar server restart karna padta hai

// Solution -> Nodemon: Isse jo bhi changes karo voh seedha apply hote jaate hai