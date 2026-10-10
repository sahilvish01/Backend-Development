
console.log("This is second file");

// Writting a function 

function sum(a,b)
{
    console.log(a+b);    
}

function sub(a,b)
{
    console.log(a-b);
}


// exporting the function 
// module.exports = sum;

// Exporting multiple functions (Best)
module.exports = {sum,sub};

// // Exporting multiple functions (Another way)
// module.exports.sum = sum;
// module.exports.sub = sub;