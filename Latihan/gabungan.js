//Buat sebuah function reverseArray(arr) yang membalik urutan elemen di array tanpa memakai method .reverse().
function reverseArray(arr){
    let hasil = [];
    for(let i = arr.length - 1; i >= 0; i--){
        hasil.push(arr[i]);
    }
    return hasil;
}
// console.log(reverseArray([1, 2, 3, 5]));

//Buat program yang menerima input array angka, lalu menampilkan hanya bilangan prima di dalamnya.
function isPrime(n){
    if(n <= 1) return false;
    
    for(let i = 2; i <= Math.sqrt(n); i++){
        if(n % i === 0){
            return false;
        }
    }
    return true;
}

function filterPrima(arr){
    let hasil = [];
    for(let i = 0; i < arr.length; i++){
        if(isPrime(arr[i])){
            hasil.push(arr[i])
        }
    }
    return hasil;
}
console.log(filterPrima([1, 2, 5, 13, 15, 20, 23]))