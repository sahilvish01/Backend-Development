// Importing express
import express from "express"

// Imporing fs module
import fs from "fs"

// creating express app
const app = express();

// Parsing
app.use(express.json());


// Read Data
function readDB()
{
    const data = fs.readFileSync("./database.txt", "utf-8");     // "utf - 8" => Encoding style
    return JSON.parse(data);
}

// Write Data
function writeDB(data)
{
    fs.writeFileSync("./database.txt", JSON.stringify(data, null, 2));
}

app.get("/user", (req,res) =>
{
    const data = readDB();
    res.json(data);
})

app.get("/user/:id", (req,res) =>
{
    const id = Number(req.params.id);
    const data = readDB();

    const userData = data.find(user => user.id === id);

    if(!userData)
    {
        res.status(404).json({message: "User Not Found"});
        return;
    }

    res.status(200).json(userData);
})

app.post("/user", (req,res) =>
{
    const user = req.body;
    const data = readDB();

    data.push(user);

    writeDB(data);
    res.status(201).json({message: "Data saved successfully!!"});
})

app.patch("/user", (req, res) => 
{

    const id = Number(req.body.id);

    const data = readDB();

    const userData = data.find(user => user.id === id);

    if(!userData)
    {
        res.status(404).json({message:"Data Not Found"});
        return;
    }

    if(req.body.name != undefined)
        userData.name = req.body.name;

    if(req.body.age != undefined)
        userData.age = req.body.age;

    if(req.body.role != undefined)
        userData.role = req.body.role;

    if(req.body.salary != undefined)
        userData.salary = req.body.salary;

    writeDB(data);

    res.status(200).json({message: "Data Updated successfully!!"});

})

app.delete("/user/:id", (req, res) =>
{
    const id = Number(req.params.id);

    const data = readDB();

    const ind = data.findIndex(user => user.id === id);

    if(ind === -1)
    {
        res.status(404).json({message: "Data Not Found"});
        return;
    }

    data.splice(ind,1);
    writeDB(data);
    res.status(200).json({message: "Data deleted successfully!!"})
})

// Server created and start listening
app.listen(3000, () =>
{
    console.log("Server is listening..");
})