import fs, { readFileSync } from "fs";

const informacije = readFileSync("./podaci/cene_proizvoda_Lidl.csv", "utf-8");

const redovi = informacije.split("\n");

const cenovnik = redovi.filter(function (red) {
	const kolone = red.split(";");
	return kolone[14] === "VAZECI_CENOVNIK";
});

const objCenovnik = cenovnik.map(function (red) {
	const kolone = red.split(";");

	return { naziv: kolone[2], barkod: kolone[4], cena: Number(kolone[8]) };
});

console.log(objCenovnik.length);
console.log(cenovnik.length);
