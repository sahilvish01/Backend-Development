// libuv is just a code written in C

// Node JS mein V8 engine hota hai jo JS as input leta hai and machine code mein convert kar deta hai

// But javaScript ek synchronous language hai

// Agar JS mein asynchronous task perform karane ho to hum direct System ki chijo ko access nahi kar sakte

// System ki chijo se intract karne ke liye hame pahle uss system ke OS se intract karna hoga

// Node.js ki help se hum JavaScript ke through OS se interact kar sakte hain

// OS se interact karne ke liye kisi particular programming language ki requirement nahi hoti

// Libuv ka purpose cross-platform asynchronous I/O aur event loop functionality provide karna hai

// Libuv ek cross platform c ka code hai, jiski help se ham OS se intract karte hai

// JS V8 engine mein synchronously execute hoti hai and jab bhi usme koi aisa async task aata hai jise libuv handle karta hai to Node JS use utha kar libuv ko de deta hai handle karne ke liye

// Sabse pahle callstack mein GEC create hota hai, JS ka saara code line by line execute hota hai, then jo bhi async task aate hai use Node JS libuv ko de deta hai handle karne ke liye

// Fir jaise hi async task complete ho jata hai Node JS unn tasks ko utha kar Callback Queue mein daal deti hai

// Fir Event loop, callstack ko dekhta rahta hai and jaise hi callback stack khali hota hai to event loop tasks ko callback queue se utha kar callstack mein daal deta hai

// Keval callstack ke khali hone par hi event loop unn callback queues mein rakhe tasks ko callstack shift karta hai

// Aisa isliye kiya jata hai taaki output predictable

// Aur callqueue ke saath yaha par ek Microtask Queue bhi hoti hai, jiski priority callback queue se bhi jyada hoti hai, Jab callstack khali hota hai to Event loop sabse pahle microtasks queue ke hi tasks ko callstack mein daalta hai, agar present ho tab

// V8 (C++ mein likha hai) aur libuv (C mein likha hai) direct baat nahi kar sakte. Node.js ke andar "C++ Bindings" hoti hain. Yeh ek bridge ki tarah kaam karti hain. V8 in bindings ko hit karta hai, aur yeh bindings libuv ko command deti hain ki ye perticular task perform kar do