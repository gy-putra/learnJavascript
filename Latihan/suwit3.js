// Semua pilihan komputer
const choices = ["Gajah", "Orang", "Semut"];
const buttons = document.querySelectorAll(".choice-btn");
const resultEl = document.getElementById("result");

// Score element
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");

// Score counter
let playerScore = 0;
let computerScore = 0;

// === RULES ===
const rules = {
    Gajah: "Orang",
    Orang: "Semut",
    Semut: "Gajah",
};

// === FUNGSI LOGIKA (kamu isi) ===
function getResult(player, computer) {
    if(!choices.includes(player)) return 'Pilihan Tidak Valid';
    if(player === computer) return 'SERI!';
    return rules[player] === computer ? "MENANG" : "KALAH";;
}

// === DOM Handling ===
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
    const playerChoice = btn.dataset.choice;
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    const hasil = getResult(playerChoice, computerChoice);

    // Update score
    if (hasil === "MENANG") playerScore++;
    if (hasil === "KALAH") computerScore++;

    playerScoreEl.innerText = playerScore;
    computerScoreEl.innerText = computerScore;

    // Update UI hasil
    let color = "text-white"; 
    if (hasil === "MENANG") color = "text-green-300";
    if (hasil === "KALAH") color = "text-red-800";
    if (hasil === "SERI") color = "text-gray-300";

    resultEl.className = `text-xl font-bold rounded-2xl py-4 px-6 ${color} bg-white/30`;
    resultEl.innerHTML = `
        Kamu memilih: ${playerChoice}, komputer memilih: ${computerChoice}<br>
        Hasil: ${hasil}
    `;
    });
});