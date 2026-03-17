route("/roulette", () => `
<button onclick="navigate('/')">←</button>
<h2>Roulette</h2>

<canvas id="wheel" width="300" height="300"></canvas>

<input id="bet" value="10">
<select id="choice">
<option value="red">Red</option>
<option value="black">Black</option>
</select>

<button onclick="spinRoulette()">Spin</button>
<div id="result"></div>
`);

function spinRoulette(){
let canvas = document.getElementById("wheel");
let ctx = canvas.getContext("2d");

let angle = 0;
let target = Math.random()*10;

function draw(a){
ctx.clearRect(0,0,300,300);
ctx.save();
ctx.translate(150,150);
ctx.rotate(a);

for(let i=0;i<36;i++){
ctx.beginPath();
ctx.arc(0,0,140,i*Math.PI/18,(i+1)*Math.PI/18);
ctx.lineTo(0,0);
ctx.fillStyle=i%2?"red":"black";
ctx.fill();
}

ctx.restore();
}

function anim(){
angle += 0.1;
draw(angle);

if(angle < target) requestAnimationFrame(anim);
else resolve();
}

function resolve(){
let bet = parseInt(document.getElementById("bet").value);
let choice = document.getElementById("choice").value;

let win = Math.random()>0.5?"red":"black";

if(win === choice){
State.balance += bet;
result.innerText="WIN";
}else{
State.balance -= bet;
result.innerText="LOSE";
}

save();
}

anim();
}
