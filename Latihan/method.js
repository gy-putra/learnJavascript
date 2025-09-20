let produk = [
  { nama: "Buku", harga: 15000 },
  { nama: "Pensil", harga: 5000 },
  { nama: "Tas", harga: 75000 }
];

// Gunakan map untuk membuat array baru berisi hanya nama produk.
let namaProduk = produk.map(x => x.nama);
console.log(namaProduk);

// Gunakan filter untuk mengambil produk dengan harga > 10000.
let hargaProduk = produk.filter(x =>  {
    return x.harga > 10000;
});
console.log(hargaProduk)

// Gunakan reduce untuk menghitung total harga semua produk.
let allProduk = produk.reduce((sum, item) => sum + item.harga, 0);
console.log(allProduk);