//arrow function es6
// const tambah = (a, b) => a+b;
// console.log(tambah(1, 2));


//arrow function di array
// const angka = [1, 2, 4, 6, 3]
// const kuadrat = angka.map(x => x * x);
// console.log(kuadrat)

//latihan minggu 1/2
const angka = [1, 2, 3, 4, 5, 6];
const angkaGenap = angka.filter(x => x % 2 == 0)
const kuadratGenap = angkaGenap.map(x => x * x)
const total = kuadratGenap.reduce((acc, curr) => acc + curr, 0)
const hitungTotalKuadrat = (arr) => {
    return arr
    .map(x => x * x)
    .reduce((arr, curr) => arr + curr, 0)
}
console.log(hitungTotalKuadrat([3, 5]))