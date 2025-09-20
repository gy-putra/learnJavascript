// Gunakan forEach untuk mencetak setiap angka ke console.
// let angka = [1, 2, 3, 4, 5, 10];
// angka.forEach(e => {
//     console.log(e);
// })

// Gunakan map untuk membuat array baru berisi angka dikalikan 2.
let angka = [1, 2, 3, 4, 5, 10];
let hasil = angka.map(x => x * 2);
console.log(hasil);

// Gunakan filter untuk mengambil angka genap saja.
let angkaFilter = [1, 2, 3, 4, 5, 10];
let genap = angkaFilter.filter(x => x % 2 == 0)
console.log(genap)

// Gunakan includes untuk mengecek apakah ada "Cici".
let nama = ["Andi", "Budi", "Cici", "Dodi"];
console.log(nama.includes('Cici'));

// Gunakan join untuk menggabungkan semua nama jadi string, dipisahkan koma.
console.log(nama.join(' - '))