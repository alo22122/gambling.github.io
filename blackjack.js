route("/blackjack", () => `
<button onclick="navigate('/')">←</button>
<h2>Blackjack</h2>

<input id="bet" value="10">

<div id="dealer"></div>
<div id="player"></div>

<button onclick="startBJ()">Start</button>
<button onclick="hit()">Hit</button>
<button onclick="stand()">Stand</button>

<div id="result"></div>
`);

let player=[], dealer=[], active=false;

function draw(){
let v = Math.floor(Math.random()*13)+1;
return v>10?10:v;
}

function total(hand){
let sum = hand.reduce((a,b)=>a+b,0);
let aces = hand.filter(x=>x===1).length;

while(aces>0 && sum+10<=21){
sum+=10;
aces--;
}
return sum;
}

function render(){
dealer.innerText="Dealer: "+dealer.join(", ");
player.innerText="Player: "+player.join(", ");
}

function startBJ(){
player=[draw(),draw()];
dealer=[draw(),draw()];
active=true;
render();
}

function hit(){
if(!active) return;
player.push(draw());
render();
if(total(player)>21) end();
}

function stand(){
while(total(dealer)<17){
dealer.push(draw());
}
end();
}

function end(){
active=false;
let bet = parseInt(document.getElementById("bet").value);

if(total(player)>21 || (total(dealer)<=21 && total(dealer)>total(player))){
State.balance -= bet;
result.innerText="LOSE";
}else{
State.balance += bet;
result.innerText="WIN";
}

save();
}
