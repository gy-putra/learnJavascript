//Buat program menampilkan bilangan genanp 1-50
for(let i= 2; i <= 50; i += 2){
    console.log(i);
}

//Buat program yang menghitung bilangan ganji menggunakan while loop
let i = 1;
let count = 0;

while(i <= 100){
    if(i % 2 != 0){
        count = i;
        console.log("Jumlah bilangan ganjil 1–100 adalah:", count);
    }
    i++;
}

//Buat program tabel perkalian 1-10 menggunakan loop nested
for(let i = 1; i <= 10; i++){
    let row = '';
    for(let j = 1; j <= 10; j++){
        row += (i * j) + '\t';
    }
    console.log(row);
}