//Membuat function kasir toko
function kasirToko(harga, jumlah){
    return harga * jumlah;
}

// let toko = kasirToko(5000, 3);
// console.log(`Total belanja: Rp.${toko}`);

//Membuat fucntion Aplikasi Ojek Online
function gojek(jarak, tarif){
    return jarak * tarif;
}
// console.log(gojek(10, 10000));

//Membuat fucntion Sistem Presensi Sekolah
function cekKehadiran(nama, status){
    return status ? `${nama} HADIR!` : `${nama} TIDAK HADIR!`;
}
// console.log(cekKehadiran("Budi", false));

//Buat function deklarasi beriDiskon yang menerima total belanja.
function beriDiskon(totalBelanja){
    let diskon = 0.12;
    let total;
    if(totalBelanja > 100000){
        total = totalBelanja * (1 - diskon);
        return `Harga setelah diskon ${total}`
    } else {
        total = totalBelanja;
    }
    return total;
}
console.log(beriDiskon(120000));