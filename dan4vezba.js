const radnje = [
	{
		naziv: "Lidl",
		proizvodi: [
			{
				naziv: "Mleko",
				cena: 119,
				kolicina: 1,
				barkod: "0129412",
			},
			{
				naziv: "Hleb",
				cena: 131,
				kolicina: 1,
				barkod: "01294412",
			},
			{
				naziv: "Jogurt",
				cena: 145,
				kolicina: 1,
				barkod: "0129413",
			},
			{
				naziv: "Kafa",
				cena: 399,
				kolicina: 1,
				barkod: "0129414",
			},
			{
				naziv: "Šećer",
				cena: 105,
				kolicina: 1,
				barkod: "0129415",
			},
		],
	},
	{
		naziv: "Maxi",
		proizvodi: [
			{
				naziv: "Mleko",
				cena: 125,
				kolicina: 1,
				barkod: "0129412",
			},
			{
				naziv: "Hleb",
				cena: 115,
				kolicina: 1,
				barkod: "01294412",
			},
			{
				naziv: "Jogurt",
				cena: 139,
				kolicina: 1,
				barkod: "0129413",
			},
			{
				naziv: "Kafa",
				cena: 420,
				kolicina: 1,
				barkod: "0129414",
			},
			{
				naziv: "Šećer",
				cena: 110,
				kolicina: 1,
				barkod: "0129415",
			},
		],
	},
];

console.log(radnje);
console.log(radnje[0].proizvodi);
console.log(radnje[1].proizvodi[3].naziv + " " + radnje[1].proizvodi[3].cena + " dinara");
