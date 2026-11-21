// local host ka IP address: 127.0.0.1
// Port Number: http -> 80
//              https -> 443

// Ham custom port number bhi create kar sakte hai jo hamne niche 4000 kiya hai

// Importing http module
const http = require("http");

// Creating a server
// req -> Request jo client ne ki
// res -> Response jo server dega
const server = http.createServer((req, res) => 
{
    // Creating Routing
    if(req.url === "/")
        res.end("Jai Shree Ganesh");
    else if(req.url === "/about")
        res.end("About Page");
    else if(req.url === "/contact")
        res.end("Contact Page");
    else
    {
        res.statusCode = 404;
        res.end("Page Not Found")
    }
})

// Adding a listener
server.listen(4000, () => 
{
    console.log("Server starts listening");
})