//Diberikan array let angka = . Buat program yang menghitung total dari semua elemen array tersebut.
let angkaTotal = [80, 50, 10, 20];
let count = 0;
for(let i = 0; i < angkaTotal.length; i++){
    count += angkaTotal[i];
}
// console.log(count);

//Buat program yang menemukan nilai terbesar di dalam sebuah array (Math.max tidak boleh digunakan, harus dengan loop).
let angka = [0, 10, 23, 130, 100];
let Max = angka[0];

for(let i = 0; i < angka.length; i++){
    if(angka[i] > Max){
        Max = angka[i]
    }
}
// console.log(Max)

//Buat function filterGenap(arr) yang menerima sebuah array angka, lalu mengembalikan array baru berupa angka-angka genap saja.
function filterGenap(arr){
    let hasil = [];
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            hasil.push(arr[i])
        }
    }
    return hasil;
}
console.log(filterGenap([1, 2, 3, 4, 5, 6]))