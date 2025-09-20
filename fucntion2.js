//Buat function deklarasi hitungParkir(jam, tarifPerJam) yang menghitung biaya parkir
function hitungParkir(jam, tarifPerjam){
    if(jam <= 2){
        return jam * tarifPerjam;
    } else {
        let biayaAwal = 2 * tarifPerjam;
        let biayaTambahan = (jam - 2) * (tarifPerjam * 2);
        return biayaAwal + biayaTambahan;
    }

}
console.log(`Total parkir : ${hitungParkir(2, 2000)}`);

//membuat fucntion Aplikasi Penilaian Siswa
function nilaiSiswa(nilai){
    let status;
    if(nilai >= 90 && nilai <= 100) status = 'A';
    else if(nilai >= 80 && nilai <= 89) status = 'B';
    else if(nilai >= 70 && nilai <= 79) status = 'C';
    else status = 'D';
    return status;
} 
// console.log(nilaiSiswa(90));

//Buat function hitungBelanja(totalBelanja, ongkir)
function hitungBelanja(totalBelanja, ongkir){
    if(totalBelanja > 200000){
        return totalBelanja;
    } else {
       return totalBelanja + ongkir;
    }
}
console.log(hitungBelanja(150000, 20000));

//Buat function hitungBMI(berat, tinggi) untuk menghitung BMI
function hitungBMI(berat, tinggi){
    let tinggiMeter = tinggi/100;
    let bmi = berat / (tinggiMeter * tinggiMeter);
    let status;

    if(bmi < 18.5){
        status = 'KURUS';
    } else if(bmi >= 18.5 && bmi <= 24.9){
        status = 'Normal'
    } else if(bmi >= 25 && bmi <= 29.9){
        status ='Gemuk'
    } else {
        status = 'OBESITAS'
    }
    console.log(bmi.toFixed(2))
    return status;
}
// console.log(hitungBMI(100, 169));