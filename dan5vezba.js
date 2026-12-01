const mleko = [
	{ radnja: "Lidl", cena: 119 },
	{ radnja: "Maxi", cena: 125 },
	{ radnja: "Idea", cena: 115 },
	{ radnja: "Univerexport", cena: 110 },
];

function najjeftiniji(lista) {
	let najjeftinijaRadnja = lista[0];
	for (let i = 1; i < lista.length; i++) {
		if (lista[i].cena < najjeftinijaRadnja.cena) {
			najjeftinijaRadnja = lista[i];
		}
	}
	return najjeftinijaRadnja;
}

export default najjeftiniji;
