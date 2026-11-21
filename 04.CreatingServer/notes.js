// Client -> Jo service ki request karta hai

// Server -> Jo Services ko serve karta hai


// Server word ko 2 contexts mein use kar sakte hain:
//
// 1. Hardware Server -> Physical computer/machine jo
// computing resources provide karti hai.
//
// 2. Software Server -> Program/process jo network
// requests ko listen, receive aur process karta hai.
//
// Dono ek doosre ke alternatives nahi hain.
// Server software hardware machine par run karta hai.
// Hamara personal computer bhi server host kar sakta hai.

// Hamara computer bhi hardware server ban sakta hai but ham use banate nahi hai iske 2 main reasons hai

// 1. Hame Hamare computer ko all time active rakhna padega, agar user raat ke 2 baje bhi service ki request karta hai to hame use response karna padega

// 2. Hamare computer ki utni specification nahi hoti hai ki voh bahut users ko handle kar sake, agar user bahut kam numbers mein available hai and hamara computer thoda heavy hai tab to voh handle kar lega, But Jab hamare server par trafic badhne lagega users jyada ho jayenge, tab ham apne server ko scale nahi kar paayenge

// Inhi reasons ki vajah se ham apne computer ko server banane ki jagah third party services ki help lete hai like AWS, Heroku, Azure etc

// Cloud providers computing resources, storage aur networking jaise resources provide karte hain.

// Billing usage-based, fixed-plan ya kisi aur pricing model par ho sakti hai, ye selected service aur provider par depend karta hai.

// Yeh CPUs bahut jyada powerfull hote hai aur inke CPUs all time active jiski vajah client hame kabhi bhi service request kare to server response karega

// ---------------------------------------------------------------

// Ab maan lo mere server par 1000 images rakhi huyi hai 

// Ab ek client aata hai and He said use animals ki jitni images hai voh de do

// To maine manually server se saari animals images filter ki and use de di

// Ab again dusra client aata hai he said ki use jitni bhi hills ki images hai voh chahiye 

// Maine again manually hills ki images filter ki and use send kar di 

// Jab tak clients aur server ka data kam hai tab tak shayad possible hai ki mai manually unhe image find karke de du

// But what if Server mein Data bahut saara aa jaye ya client bhi bahut jyada numbers mein aa jaye

// Tab ye kaam karna manually possible hi nahi rahega 

// Isliye hame ek software server banana hota hai jo inn tasks ko automate kar sake, aur manual work ko overcome kar sake

// Ye software server ko hame banana hota hai

// -----------------------------------------------------------------

// IP -> Internet Protocol

// Jab bhi hamara device internet se connect hota hai to hamare device ka ek IP address hota hai jiske through uss device ko uniquely identify kiya jata 

// Jab bhi server se message aata hai kuch data aata hai to voh hamare device ke IP address ki help se device tak to pahuch jayega

// But device ke andar kis jagah par us data ko show karna like whatsapp, insta, FB etc ye kaisa pata karega?

// Ye chij pata ki jati hai port number ki help se, Har app ya browser tab ka apna port number hona zaroori nahi hai. Port number network service/process ko identify karne mein help karta hai.

// Jab bhi client kisi service ki request karta hai to uske saath uska IP Address and Port Number bhi jata hai

// Yahi Port Number and IP Address jab request ke saath jaate hai tabhi socket create hota hai

// Socket = IP + Port Number

// Socket ek connection establish karta hai client and server ke bich mein

// Socket ke paas client and Server dono ka IP Address hota hai

// -----------------------------------------------------------------

// DNS: Domain Name System

// Jab bhi ham server par kisi service ki request karte hai to url means domain, IP address mein convert hota hai

// DNS domain/hostname ko IP address se resolve karta hai, poore URL ko nahi.

// Ab hamare paas hamari client ka IP address and Port Number hai jo request kar raha hai and jis server ko request kar raha hai uska bhi IP address hai but server ke jis http ya https ko request kar raha hai uska port number kaise pata karenge 

// Isliye http and https ka bydefault port number set kiya hua hai

// http -> 80
// https -> 443

// Server par chalne wala software specified port par incoming connections ke liye listen karta hai.
// HTTP ka default port 80 aur HTTPS ka 443 hai.

// Ek port multipe request ko listen kar sakta hai

// Jab cleint service ki request karta hai to ek socket create hota hai, jo client and server ko connect karta hai, socket mein dono ka IP Address hota hai

// Pahle jaise hi server service ko serve kar deta hai uss socket ko bich se turant remove kar diya jata tha

// But ab Socket ko HTTP persistent connections ki help se ek hi connection ko multiple requests ke liye reuse kiya ja sakta hai.

// Socket connection mein jab tak client sevice ki request nahi kare tab tak server apne man se koi service provide nahi kar sakta

// -----------------------------------------------------------------

// But what if we are creating a chat application

// Jisme samajh lo maine abhi abhi ek account banaya hai

// Mera friend already uss chat app use karta hai

// My friend sends me "Hii"

// To message sabse pahle sever ke paas gaya, sever ne dekha ki usne message mujhe send kiya hai

// To server voh message utha kar mujhe bhej deta hai

// Maine server se kisi bhi service ki request nahi ki thi still, It sent me the meassage "Hii", jo ki mere friend ne mujhe bheja tha

// But ye possible kaise hua?? Kyuki socket connection mein to jab client service request nahi karta hai server khud se koi service provide nahi karta hai

// Ye sab possible hua Web Socket ki help se 

// Web Socket mein Two way communication hota hai

// WebSocket mein client pehle server ke saath connection establish karta hai. Uske baad client aur server dono independently messages send kar sakte hain.