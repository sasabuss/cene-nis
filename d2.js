const proizvodi = [
	{ naziv: "Krompir pire", cena: 269.99 },
	{ naziv: "Krem za kuvanje", cena: 119.99 },
	{ naziv: "Kroasan", cena: 34.99 },
];

// const naziviProizvoda = proizvodi.map(function (proizvod) {
// 	return proizvod.naziv;
// });

// console.log(proizvodi);
// console.log(naziviProizvoda);

// const jeftini = proizvodi.filter(function (proizvod) {
// 	return proizvod.cena < 150;
// });

// console.log(jeftini);

// const zbir = proizvodi.reduce(function (ukupno, x) {
// 	return ukupno + x.cena;
// }, 0);

// console.log(zbir);

// const nule = proizvodi.map(function (proizvod) {
// 	proizvod.cena = 0;
// 	return proizvod;
// });
// console.log(proizvodi);

const noveNule = proizvodi.map(function (proizvod) {
	return { naziv: proizvod.naziv, cena: 0 };
});

console.log(noveNule);
console.log(proizvodi);
