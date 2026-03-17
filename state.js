const State = {
balance: parseInt(localStorage.getItem("balance")) || 1000,
sound: true
};

function save(){
localStorage.setItem("balance", State.balance);
updateBalance();
}

function updateBalance(){
document.getElementById("balance").innerText = State.balance;
}

window.addEventListener("storage", () => {
State.balance = parseInt(localStorage.getItem("balance"));
updateBalance();
});
