//Buat function hitungRataRata(nilaiSiswa) yang menerima array
let nilai = [80, 90, 70, 100];
function hitungRataRata(nilaiSiswa){
    let total = 0;
    for(let i = 0; i < nilaiSiswa.length; i++){
        total += nilaiSiswa[i];
    }
    let rataRata = total / nilaiSiswa.length;
    return rataRata;
}
console.log(hitungRataRata(nilai));

//Buat function cetakDaftarBarang(barangList) yang menerima array barang
let namaBarang = ['Shampo', 'Sabun', 'Pasta Gigi'];

function cetakDaftarBarang(barangList){
    let barang = '';
    for(let i = 0; i < barangList.length; i++){
        barang += `${i+1}. ${barangList[i]}\n`
    }
    return barang;
}

// console.log(cetakDaftarBarang(namaBarang));
let hargaBarang = [5000, 12000, 15000, 7000];
//Buat function hitungBelanja(daftarHarga) yang menerima array harga barang
function hitungBelanja(daftarHarga){
    let total = 0;
    for(let i = 0; i < daftarHarga.length; i++){
        total += daftarHarga[i];
    }
    return `TOTAL: Rp.${total}`;
}
// console.log(hitungBelanja(hargaBarang));

//Buat function cetakSegitiga(n) yang mencetak pola segitiga dengan loop for
function cetakSegitiga(n){
    for(let i = 1; i <= n; i++){
        let s = '';
        for(let j = 1; j <= i; j++){
            s += '*'
         }
         console.log(s)
    }
}
// cetakSegitiga(7)