let n = 5;
let s = '';

for(let i = 1; i < n; i++){
    //buat spasi
    for(let k = 1; k <= n - i; k++){
        s += ' ';
    }

    //angka naik
    for(let j = 1; j <= i; j++){
        s += j;
    }

    //angka turun
    for(let l = i - 1; l >= 1; l--){
        s += l;
    }

    s += '\n';
}

for(let i = n - 2; i >= 0; i--){

    for(let k = 1; k <= n - i; k++){
        s += ' ';
    }

    //angka naik
    for(let j = 1; j <= i; j++){
        s += j;
    }

    //angka turun
    for(let l = i - 1; l >= 1; l--){
        s += l;
    }

    s += '\n';
}

console.log(s);