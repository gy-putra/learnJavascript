// Pilihan yang tersedia
const choices = ["Gajah", "Orang", "Semut"];

//Pilihan user
const player = prompt("Silahkan pilih (Gajah, Orang, Semut):");

//Pilihan Komputer
let Comp = choices[Math.floor(Math.random() * choices.length)];

// Aturan menang: key = player, value = siapa yang dikalahkan
let rules = {
    Gajah: "Orang",
    Orang: "Semut",
    Semut: "Gajah"
}

// Fungsi cek hasil
function getResult(player, comp){
    if(!choices.includes(player)) return 'Pilihan Tidak Valid';
    if(player === comp) return 'SERI!';
    return rules[player] === comp ? "MENANG" : "KALAH";
}

// Jalankan game
const hasil = getResult(player, computer);
alert(`Kamu memilih: ${player} dan komputer memilih: ${computer}\nHASILNYA: ${hasil}`);