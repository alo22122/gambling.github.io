route("/slots", () => `
<button onclick="navigate('/')">←</button>
<h2>Slots</h2>

<input id="bet" value="10">

<div id="reels"></div>

<button onclick="spinSlots()">Spin</button>
<div id="result"></div>
`);

function spinSlots(){
let bet = parseInt(document.getElementById("bet").value);
if(bet > State.balance) return;

let reels = document.getElementById("reels");
reels.innerHTML = "";

let symbols = ["A","B","C","D","E"];
let final = [];

for(let i=0;i<3;i++){
let div = document.createElement("div");
div.style.height="60px";
div.style.overflow="hidden";

let inner = document.createElement("div");

let spinCount = 20 + Math.random()*10;

for(let j=0;j<spinCount;j++){
let s = symbols[Math.floor(Math.random()*symbols.length)];
inner.innerHTML += `<div>${s}</div>`;
}

div.appendChild(inner);
reels.appendChild(div);

let last = symbols[Math.floor(Math.random()*symbols.length)];
final.push(last);

setTimeout(()=>{
inner.innerHTML += `<div>${last}</div>`;
},300);
}

setTimeout(()=>{
if(final[0]===final[1] && final[1]===final[2]){
State.balance += bet*5;
document.getElementById("result").innerText="WIN";
}else{
State.balance -= bet;
document.getElementById("result").innerText="LOSE";
}
save();
},800);
}
