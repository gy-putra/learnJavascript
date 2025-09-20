//Hitung total belanja
function hitungTotal(harga, jumlah){
    return harga * jumlah;
}

//Hitung diskon
function hitungDiskon(totalBelanja, persenDsikon){
 if(totalBelanja > 100000){
    let totalAfterDsikon = totalBelanja * (1 - persenDsikon / 100);
    return {
        total: totalAfterDsikon,
        diskon: totalBelanja - totalAfterDsikon
    }
 }else {
    return {
        total: totalBelanja,
        diskon: 0
    }
 }
}
// console.log(hitungDiskon(120000, 10).diskon);

//Hitung ongkir
function hitungOngkir(totalBelanja, ongkir){
    if(totalBelanja > 200000) return 0;
    else return ongkir;
}
// console.log(hitungOngkir(150000, 10000));

//Function cetakStruk(namaBarang, harga, jumlah, persenDiskon, ongkir) yang:
function cetakStruk(namaBarang, harga, jumlah, persenDiskon, ongkir){
    let totalBelanja = hitungTotal(harga, jumlah);
    let diskonInfo =  hitungDiskon(totalBelanja, persenDiskon);
    let ongkirBiaya = hitungOngkir(diskonInfo.total, ongkir)
    let totalBayar = diskonInfo.total + ongkirBiaya;

    console.log('==== Cetak Struk Belanja ====');
    console.log(`Nama : ${namaBarang}`);
    console.log(`Jumlah : ${jumlah}`);
    console.log(`Harga/Pcs : ${harga}`);
    console.log(`Total: ${totalBelanja}`);
    console.log(`Diskon: ${persenDiskon}% - (Rp.${diskonInfo.diskon})`);
    console.log(`Ongkir : ${ongkirBiaya}`)
    console.log('==============================');
    console.log(`TOTAL BAYAR: ${totalBayar}`);
}

cetakStruk("Sabun", 5000, 30, 10, 20000);