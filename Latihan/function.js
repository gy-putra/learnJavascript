//Membuat function luas persegi panjang
function luasPersegiPanjang(panjang, lebar){
    return panjang * lebar;
}
// console.log(luasPersegiPanjang(4, 4));

//Buat function faktorial(n) yang mengembalikan hasil faktorial dari suatu angka
function faktorial(n){
    let count = 1;
    for(let i = 1; i <= n; i++){
        count *= i;
    }
    return count;
}
// console.log(faktorial(5))

// Buat function isPrime(n) yang mengembalikan true jika n adalah bilangan prima, dan false jika bukan
function isPrime(n){
    if(n <= 1) return false;
    
    for(let i = 2; i <= Math.sqrt(n); i++){
        if(n % i === 0){
            return false;
        }
    }
    return true;
}
console.log(isPrime(5));