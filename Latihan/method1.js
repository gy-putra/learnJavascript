// let users = [
//   { id: 1, name: "Alice", active: true },
//   { id: 2, name: "Bob", active: false },
//   { id: 3, name: "Charlie", active: true },
//   { id: 4, name: "David", active: false }
// ];

// // Gunakan filter untuk mengambil hanya user yang active.
// let userActive = users.filter(x => x.active === true);
// console.log(userActive);

// // Gunakan map untuk membuat array berisi hanya nama user aktif.
// let aktiveName = users.filter(x => x.active === true).map(x => x.name)
// console.log(aktiveName);

// // Gunakan find untuk mencari user dengan id = 3.
// let cariUser = users.find(e => e.id == 3)
// console.log(cariUser)
// let belanja = [
//   { barang: "Ayam", qty: 2, harga: 30000 },
//   { barang: "Telur", qty: 1, harga: 20000 },
//   { barang: "Beras", qty: 5, harga: 12000 }
// ];

// // Hitung total belanja (qty × harga) dengan reduce.
// let totalBelanja = belanja.reduce((sum, item) => sum + (item.qty * item.harga), 0)

// // Cari barang dengan harga satuan paling mahal menggunakan sort.
// let palingMahal = belanja.sort((a, b) => b.harga - a.harga)
// // Buat array baru berisi nama barang yang qty > 1.
// let namaBarang = belanja.filter(x => x.qty > 1).map(x => x.barang)
// console.log(namaBarang)
let transaksi = [
  { id: 1, jenis: "debit", nominal: 200000 },
  { id: 2, jenis: "kredit", nominal: 50000 },
  { id: 3, jenis: "debit", nominal: 100000 },
  { id: 4, jenis: "kredit", nominal: 30000 }
];

// Gunakan filter untuk memisahkan transaksi debit dan kredit.
// let debit = transaksi.filter(x => x.jenis == "debit");
// let kredit = transaksi.filter(x => x.jenis == "kredit");

// console.log(debit);
// console.log(kredit);

// Hitung total debit dan total kredit dengan reduce.
// let total = transaksi.reduce((sum, item) => {
//   if(item.jenis == "debit") sum.debit += item.nominal;
//   if(item.jenis == "kredit") sum.kredit += item.nominal;
//   sum.total = sum.debit - sum.kredit;
//   return sum;
// }, {debit: 0, kredit: 0, total: 0})
// console.log(total)

// Hitung saldo akhir (total debit – total kredit).
let total = transaksi.reduce((sum, item) => {
  if(item.jenis == "debit") sum.debit += item.nominal;
  if(item.jenis == "kredit") sum.kredit += item.nominal;
  return sum;
}, {debit: 0, kredit: 0})

total.result = total.debit - total.kredit;
console.log(total)