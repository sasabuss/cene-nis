import fs from "fs";

const tekst = fs.readFileSync("cene.json", "utf8");

const cene = JSON.parse(tekst);

function prosek(lista) {
	let zbir = 0;
	for (let i = 0; i < lista.length; i++) {
		zbir = zbir + lista[i].cena;
	}

	return zbir / lista.length;
}

console.log(`Prosecna cena mleka je ${prosek(cene)} dinara`);
