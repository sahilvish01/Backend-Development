// Not a standard practice
// const sum = require("./math/sum")
// const sub = require("./math/sub")
// const multiply = require("./math/multiply")
// const devide = require("./math/devide")

// Standard Practice
const {sum, sub, multiply, devide} = require("./math");     // index.js likhne ki jarurat bhi nahi padi by default index.js ko hi find kiya jata hai jab keval folder ka name likha ho

// Hamne jitne functions/files -> math folder ke andar banaya tha sabko index.js mein improt karaya and then uska ek object bana kar vaha se export kar diya

// Ab jab bhi use karna hoga to har files se baar baar import likhne ki jarurat nahi hai

// Jab import karte time keval folder ka name likhte hai to, Ye Node Js ka common behavior hai ki voh uss folder ke andar index.js ko find karega and vaha se import kar dega

// Aur agar index.js vaha nahi mila to error dega

// Is approach ko software engineering mein "Barrel Pattern" ya "Barrel Export" kehte hain.

// Kyuki saare modules ko barrel mein daal kar ek hi jagah se export kara rahe hai

sum(10,20);
sub(1,20);
multiply(10,2);
devide(10,2);

console.log("This is first.js");