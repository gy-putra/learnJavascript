var tanya = true;
while(tanya == true){
    //Menangkap pilhan user
    let player = prompt('Silahkan pilih: Gajah, orang, semut');

    //Menangkap pilihan Komputer
    let comp = Math.random();
    let pilihanComp = '';
    if(comp >= 0.34 && comp <= 0.64){
        pilihanComp = 'Gajah';
    } else if(comp > 0.64){
        pilihanComp = 'Orang';
    } else {
        pilihanComp = 'Semut';
    }

    //Rules
    let hasil = '';
    if(player === pilihanComp){
    hasil = 'SERI';
    } else if(player == 'Gajah'){
        hasil = (comp == 'Orang') ? 'MENANG' : 'KALAH';
    } else if(player == 'Orang'){
        hasil = (comp == 'Gajah') ? 'KALAH' : 'MENANG';
    } else if(player == 'Semut'){
        hasil = (comp == 'Gajah') ? 'MENANG' : 'KALAH';
    } else {
        hasil = 'Anda memasukan inputan yang salah!';
    }

    alert(`Kamu : ${player}\nKomputer:${pilihanComp}\nKamu : ${hasil}`);
    tanya = confirm("Lagi?");
    console.log(tanya)

   
}