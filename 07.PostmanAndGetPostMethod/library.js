// Library - Mini Project

const express = require("express");

const app = express();

// Parsing 
app.use(express.json());

// Books
const Book = 
[
    {
        id:1,
        name: "Ramayana",
        authour: "Valmiki"
    },
    {
        id:2,
        name: "Ramcharitmanas",
        authour: "Tulsi Das"
    },
    {
        id:3,
        name: "Mahabharat",
        authour: "Ved Vyas"
    },
    {
        id:4,
        name: "Atomic Habits",
        authour: "James Clear"
    },
    {
        id:5,
        name: "Rich Dad & Poor Dad",
        authour: "Robert Kiyosaki"
    },
    {
        id:6,
        name: "Harry Potter",
        authour: "J K Rowling"
    }
]


app.get("/", (req, res) =>
{
    res.send(Book);
})

app.post("/", (req, res) => 
{
    Book.push(req.body);
    res.send("Data Saved Successfully!!");
})

app.delete("/", (req, res) => 
{
    let id = Number(req.body.id);

    let index = Book.findIndex(info => info.id === id);

    if(index === -1) return res.status(404).end("Data Not Found");

    Book.splice(index,1);

    res.end("Data deleted Successfully!!")
})

app.listen(4000, () =>
{
    console.log("Server is at 4000");
})