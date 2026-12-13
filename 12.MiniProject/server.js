// Electronics App (Mini Project)

// Importing
import "dotenv/config"
import express from "express";
import mongoose from "mongoose";
import Product from "./productSchema.js";

// Create Express App
const app = express();

// DB Connection
async function connectDB()
{
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully!!");
}

// Start Server
async function startServer()
{
    try
    {
        await connectDB();
        app.listen(3000, () =>
        {
            console.log("Server is listening at 3000");
        })
    }
    catch(err)
    {
        console.log("Server failed to start: ", err.message);
        process.exit(1);       // Turant server terminate jab error aayega
    }
}

// Parsing
app.use(express.json());

// Get Method
app.get("/products", async (req, res) => 
{
    try
    {
        const products = await Product.find(req.query).select("-_id -__v");

        if(products.length == 0)
        {
            const error = new Error("No product found!!");
            error.status = 404;
            throw error;
        }

        res.status(200).json({message: "Products Found!!", products});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message||"Internal Server Error"})
    }
})

// Get product by slug
app.get("/products/:slug", async (req, res) => 
{
    try
    {
        const slug = String(req.params.slug);
        const product = await Product.findOne({slug}).select("-_id -__v");

        if(!product)
        {
            const error = new Error("Product Not found!!");
            error.status = 404;
            throw error;
        }

        res.status(200).json({message: "Product Found!!", product});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message||"Internal Server Error"})
    }
})

// Post Method
app.post("/products", async (req, res) =>
{
    try
    {
        const product = await Product.create(req.body);

        res.status(201).json({message: "Product has been created successfully!!", product});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});     
    }
})

// Post products in bulk
app.post("/products/bulk", async (req, res) =>
{
    try
    {
        const products = await Product.insertMany(req.body);
        
        res.status(201).json({message: "Products have been created successfully!!", products});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});       
    }
})

// Update Product (Patch Update)
app.patch("/products/:slug", async (req,res) => 
{
    try
    {
        const slug = req.params.slug;
        const product = await Product.findOneAndUpdate({slug},req.body,{returnDocument: "after", runValidators: true}).select("-_id -__v");
        
        if(!product)
        {
            const error = new Error("Product Not Found!!");

            error.status = 404;

            throw error;
        }

        res.status(201).json({message: "Product has been updated successfully!!", product});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});     
    }
})

// Update Product (Put Update)
app.put("/products/:slug", async (req, res) =>
{
    try
    {
        const slug = req.params.slug;
        const product = await Product.findOneAndReplace({slug},req.body,{returnDocument: "after", runValidators: true}).select("-_id -__v");
        
        if(!product)
        {
            const error = new Error("Product Not Found!!");

            error.status = 404;

            throw error;
        }

        res.status(201).json({message: "Product has been updated successfully!!", product});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});     
    }
})

// Delete Product
app.delete("/products/:slug", async (req, res) =>
{
    try
    {
        const slug = req.params.slug;
        const product = await Product.findOneAndDelete({slug}).select("-_id -__v");

        if(!product)
        {
            const error = new Error("Product Not Found!!");
            error.status = 404;
            throw error;
        }

        res.status(200).json({message: "Product has been deleted successfully!!", product});
    }
    catch(err)
    {
        res.status(err.status || 500).json({message: err.message || "Internal Server Error"});
    }
})

startServer();