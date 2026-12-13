import mongoose from "mongoose";

// Product Schema
const productSchema = new mongoose.Schema(
{
    name:
    {
        type:String,
        maxLength:30,
        required:true,
        trim: true
    },
    slug:
    {
        type:String,
        maxLength:50,
        required:true,
        trim: true,
        unique:true,        // indexing + unique
    },
    brand:
    {
        type:String,
        maxLength:20,
        required:true,
        trim: true
    },
    category:
    {
        type:String,
        enum:["mobile", "laptop", "tv", "earbuds", "watch", "camera", "headphones", "accessory", "accessory", "speaker", "tablet"],
        required:true,
        trim: true
    },
    price: 
    {
        type: Number,
        min:0,
        required:true,
        trim: true
    },
    stock:
    {
        type: Number,
        min:0,
        required:true,
        trim: true
    },
    tags:
    {
        type:Array
    },
    rating:
    {
        type:Number,
        min:0,
        max:5,
        required:true,
        trim: true
    }
});

const Product = mongoose.model("Product", productSchema);

export default Product;