// Array penumpang
let penumpang = [];

// Ambil elemen DOM
const inputNama = document.getElementById("namaInput");
const listPenumpang = document.getElementById("listPenumpang");
const btnTambah = document.getElementById("btnTambah");
const btnHapus = document.getElementById("btnHapus");

// TODO: bikin fungsi tambahPenumpang & hapusPenumpang (kamu isi sendiri logiknya)
function tambahPenumpang(nama, penumpang) {
    if(penumpang.length === 0){
        penumpang.push(nama);
        return penumpang;
    }

    if(penumpang.includes(nama)){
        alert(`${nama} Sudah ada di dalam angkot`);
         return penumpang;
    }

    let kursiKosong = penumpang.findIndex(x => x === undefined);
    if(kursiKosong !== -1){
        penumpang[kursiKosong] = nama;
    } else {
        penumpang.push(nama)
    }
    return penumpang;
}

function hapusPenumpang(nama, penumpang) {
    if(penumpang.length === 0){
        alert(`Penumpang Kosong`);
        return penumpang;
    }

    let index = penumpang.findIndex(x => x == nama);
    if(index !== -1){
        penumpang[index] = undefined;
    } else {
        alert(`${nama} Tidak ada di dalam angkot`);
    }

    return penumpang;
}

// Event Tambah
btnTambah.addEventListener("click", () => {
    let nama = inputNama.value.trim();
    if (!nama) return;
    penumpang = tambahPenumpang(nama, penumpang);
    render();
    inputNama.value = "";
});

// Event Hapus
btnHapus.addEventListener("click", () => {
    let nama = inputNama.value.trim();
    if (!nama) return;
    penumpang = hapusPenumpang(nama, penumpang);
    render();
    inputNama.value = "";
});

// Render daftar penumpang ke UI
function render() {
    listPenumpang.innerHTML = "";
    penumpang.forEach((p, i) => {
    let li = document.createElement("li");
    li.textContent = p ? p : "(Kosong)";
    listPenumpang.appendChild(li);
    });
}