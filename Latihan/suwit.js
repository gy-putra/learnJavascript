//Menangkap pilihan user
let Player = prompt('Silahkan pilih (Gajah, Orang, Semut):');

//Menangkap pilihan komputer
let Computer = Math.random().toFixed(2);

if(Computer >= 0.34 && Computer <= 0.49){
    Computer = 'Gajah';
} else if(Computer >= 0.50 && Computer <= 0.69){
    Computer = 'Orang';
} else {
    Computer = 'Semut';
}


//Rules
let hasil = '';
if(Player === Computer){
    hasil = 'SERI';
}else if(Player === "Gajah"){
    hasil = (Computer === "Orang") ? 'MENANG' : 'KALAH';
} else if(Player === 'Orang'){
    hasil = (Computer === 'Gajah') ? 'KALAH' : 'MENANG';

} else if(Player === 'Semut'){
    hasil = (Computer === 'Gajah') ? 'MENANG' : 'KALAH';
} else {
    alert('Anda memasukan pilihan yang Salah');
}

alert(`Kamu memilih: ${Player} dan komputer memilih: ${Computer}\nHASILNYA: ${hasil}`);