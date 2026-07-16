const messages = [

"Helloooo Sirrr 👋",

"Kaise hoo? Sab Badiyaaa !",

"Pata nahi...",

"Aaj bas randomly tumhari Yaad aagai 😊",

"Socha bas haal pooch lu...",

"Sab theek chal raha hai na?",

"Life kabhi kabhi itni busy ho jaati hai...",

"Ki baat karne ka waqt hi nahi milta...",

"Lekin kuch log...",

"Important hona kabhi band nahi hote. ❤️",

"Bas itna kehna tha...",

"Jab bhi lage ki kisi apne se baat karni hai...",

"Ya sirf bakchodi karni ho 😂",

"Message kar dena.",

"Main sun lunga ☺️",

"Take care Bosss 🌙",

"Milte hain jaldi ❤️",

"Btw I know you are busy but I just wanted to say that I miss you see you soon 😘",

"Happiestttt Birthdayyyyyy to youuuuu 🎂🎉🎁❤️"
];

const container=document.getElementById("messages");
const typing=document.getElementById("typing");

let index=0;

function addMessage(){

if(index>=messages.length){

typing.style.display="none";

return;

}

const bubble=document.createElement("div");

bubble.className="message";

bubble.innerHTML=messages[index];

container.appendChild(bubble);

container.scrollTop=container.scrollHeight;

index++;

setTimeout(addMessage,2500);

}

setTimeout(addMessage,1500);