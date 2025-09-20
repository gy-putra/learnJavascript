let mahasiswa = 
[
    {
        Nama: 'Andi',
        nilai: [80, 90]
    },
    {
        Nama: 'Satya',
        nilai: [70, 80]
    },
    {
        Nama: 'Bagas',
        nilai: [60, 80]
    }
]

function keterangan(nilai){
    let s = '';
    if(nilai >= 80){
        s = 'Lulus';
    } else{
        s = 'Tidak Lulus';
    }
    return console.log(`Keterangan: ${s}`);
}

for(let i = 0; i < mahasiswa.length; i++){
    console.log(`${i + 1}.Nama: ${mahasiswa[i].Nama}`);

    let total = 0;
    for(let j = 0; j < mahasiswa[i].nilai.length; j++){
        console.log(`Nilai ${j+1}: ${mahasiswa[i].nilai[j]}`);
        total += mahasiswa[i].nilai[j];
    }
    let rata = total / mahasiswa[i].nilai.length;
    console.log(`Total: ${total}`);
    console.log(`rata-rata: ${rata}`);
    keterangan(rata);
}