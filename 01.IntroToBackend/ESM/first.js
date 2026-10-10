// ES Modules (ESM) 

// import sum from "./second.js";
import {sum, sub} from "./second.js";

// Node JS -> Bydefault keval Common JS ko hi samajhta hai, ESM(import/export) ko samjhana node JS ka common behavior nahi hai

// Agar ES Modules ka use karna hai to file extention change karna padega with -> .mjs

// Agar .mjs use nahi karna hai -> create package.json

sum(3,4);
sub(3,4);

console.log("This is first flie");