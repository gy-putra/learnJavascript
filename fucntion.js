function jmlhVolumeKubus(){
 let hasil = 0;
 for(let i = 0; i < arguments.length; i++){
    hasil += arguments[i];
    // console.log(arguments[i]);
 }
 return hasil;
}

let coba = jmlhVolumeKubus(30*2, 10);
console.log(coba);