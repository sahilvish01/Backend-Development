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

// export default sum;

// For multiple exports
export {sum,sub};