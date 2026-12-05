import fs, { readFileSync } from "fs";

let redovi = "";
let cenovnik = [];

try {
	let informacije = readFileSync("./podaci/cene_proizvoda_Lidlasfa.csv", "utf-8");
	redovi = informacije.split("\n");

	cenovnik = redovi.filter(function (red) {
		const kolone = red.split(";");
		return kolone[14] === "VAZECI_CENOVNIK";
	});
} catch (error) {
	console.log("Cenovnik nije pronadjen");
}

const objCenovnik = cenovnik.map(function (red) {
	const kolone = red.split(";");

	return { naziv: kolone[2], barkod: kolone[4], cena: Number(kolone[8]) };
});

ispravni = cenovnik.filter(function (red) {
	const kolone = red.split(";");
});

console.log(objCenovnik.length);
