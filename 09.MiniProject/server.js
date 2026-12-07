// Mini Project: Food Restaurant Backend

// Imporing Express
const express = require("express");

// Express App
const app = express();

// Food Array
const foodArr = 
[
    {name: "Steam Momos", category: "veg", price: 30},
    {name: "Afgani Momos", category: "veg", price: 60},
    {name: "Kurkure Momos", category: "veg", price: 50},
    {name: "Pasta", category: "veg", price: 50},
    {name: "Chinese", category: "veg", price: 60},
    {name: "Burger", category: "veg", price: 30},
    {name: "Chicken Tikka", category: "non-veg", price: 230},
    {name: "Shwaurma", category: "veg", price: 90},
    {name: "Chicken Curry", category: "non-veg", price: 300},
    {name: "Chicken Momos", category: "non-veg", price: 80},
    {name: "Paneer Curry", category: "veg", price: 200},
    {name: "Chinken Pizza", category: "non-veg", price: 350},
    {name: "Prawn Curry", category: "non-veg", price: 430},
    {name: "Veg Manchurian", category: "veg", price: 60},
    {name: "Chapati", category: "veg", price: 20},
    {name: "Rice", category: "veg", price: 50},
]

// Cart
const Cart = [];

// Parsing
app.use(express.json());

// Middleware
app.use("/admin", (req,res,next) =>
{
    // Authentication
    let Access = (req.query.role === "admin");

    if(Access)
    {
        next();
    }
    else
    {
        let error = new Error("Access Denied");
        error.status = 403;
        next(error);
    }
})

app.get("/", (req, res) => 
{
    res.end("Welcome to the Restaurant!!")
})

// Read
app.get("/food", (req, res) => 
{
    res.status(200).json(foodArr);
})

app.get("/food/:id", (req, res) =>
{
    const id = Number(req.params.id);

    const item = foodArr.find(food => food.id === id);

    if(!item)
    {
        res.status(404).json({message:"Item Not Found"});
        return;
    }    

    res.status(200).json(item);
})

// Create
app.post("/admin", (req, res) => 
{
    foodArr.push(req.body);
    res.status(200).json({message: "Food details are added successfully!!"});
})

// Delete
app.delete("/admin", (req, res) => 
{
    const id = Number(req.body.id);

    const index = foodArr.findIndex(food => food.id === id);

    if(index == -1)
    {
        res.status(404).json({message:"Item Not Found"});
        return;
    }
    
    foodArr.splice(index,1);
    res.status(200).json({message:"Item is deleted successfully!!"});
})

// Update
app.patch("/admin", (req,res) => 
{
    const id = Number(req.body.id);

    const item = foodArr.find(food => food.id === id);

    if(!item)
    {
        res.status(404).json("Item Not Found");
        return;
    }

    if(req.body.name)
        item.name = req.body.name;

    if(req.body.category)
        item.category = req.body.category;

    if(req.body.price != undefined)
        item.price = req.body.price;

    res.status(200).json("Item Updated Successfully");
})


// Add to Cart
app.post("/user", (req, res) =>
{
    const id = Number(req.body.id);

    const item = foodArr.find(food => food.id === id);

    if(!item)
    {
        res.status(404).json({message:"Item Not Found"});
        return;
    }
    
    const CartItem = Cart.find(food => food.id === id);

    if(!CartItem)
        Cart.push({...item, qty:1});
    else
        CartItem.qty++;

    res.status(200).json({message: "Item is added to the cart"});
})

// Check Cart
app.get("/user/cart", (req, res) => 
{
    res.status(200).json(Cart);
})

// Delete Item from Cart
app.delete("/user/cart/:id", (req,res) => 
{
    const id = Number(req.params.id);

    const index = Cart.findIndex(food => food.id === id);

    if(index == -1)
    {
        res.status(404).json({message:"Item Not Found"});
        return;
    }
    if(Cart[index].qty > 1)
        Cart[index].qty--;
    else
        Cart.splice(index,1);

    res.status(200).json({message:"Item is removed from the cart"});
})

// Error Handling
app.use((err, req, res, next) => 
{
    res.status(err.status || 500);
    res.json({message: err.message || "Internal Server Error"});
})


app.listen(4000,() => 
{
    console.log("Server is listening at 4000");
})