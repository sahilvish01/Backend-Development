// Common JS Module (CJS)

// Node JS -> Bydefault keval Common JS ko hi samajhta hai

// Importing second file
// const sum = require("./second");    // sum function ko alag se import kar liya call karne ke liye
const {sum, sub} = require("./second");    // sum aur sub function ko alag se import kar liya call karne ke liye

// Jab require ka use karke kisi file ko import karate hai to voh file ek function mein wrap up ho kar aati hai and use turant execute karane ke liye usme IIFE jaisa ek function "Module Wraper Function" use hota hai

// Calling function from second file
sum(3,4);
sub(3,4)
console.log("This is first flie");