let penumpang = [];

let tambahPenumpang = function(namaPenumpang, penumpang){
    if(penumpang.length === 0){
      penumpang.push(namaPenumpang);
      return penumpang;
    }

    if(penumpang.includes(namaPenumpang)){
      console.log(`${namaPenumpang} Sudah ada di dalam angkot`);
      return penumpang;
    }

    let kursiKosong = penumpang.findIndex(x => x === undefined);
    if(kursiKosong !== -1){
      penumpang[kursiKosong] = namaPenumpang;
    } else {
      penumpang.push(namaPenumpang);
    }

    return penumpang;
}

let hapusPenumpang = function(namaPenumpang, penumpang){
  if(penumpang.length == 0){
    console.log('Penumpang Kosong');
    return penumpang;
  }

  let index = penumpang.findIndex(x => x == namaPenumpang);
  if(index !== -1){
    penumpang[index] = undefined;
  } else {
    console.log(`penumpang ${namaPenumpang} Tidak ada di dalam Angkot`);
  }
  return penumpang;
}

let a = '5';
console.log(Number(a))