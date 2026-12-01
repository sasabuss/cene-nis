const proizvodi = [
	{ naziv: "Krompir pire", cena: 269.99 },
	{ naziv: "Krem za kuvanje", cena: 119.99 },
	{ naziv: "Kroasan", cena: 34.99 },
];

const naziviProizvoda = proizvodi.map(function (proizvod) {
	return proizvod.naziv;
});

console.log(proizvodi);
console.log(naziviProizvoda);
