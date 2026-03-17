document.getElementById("add").onclick = () => {
State.balance += 1000;
save();
};

document.getElementById("reset").onclick = () => {
State.balance = 1000;
save();
};

route("/", () => `
<div class="grid">
<div class="card" onclick="navigate('/slots')">Slots</div>
<div class="card" onclick="navigate('/roulette')">Roulette</div>
<div class="card" onclick="navigate('/blackjack')">Blackjack</div>
</div>
`);

render();
updateBalance();
