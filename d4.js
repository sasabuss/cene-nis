async function getData() {
	const res = await fetch("https://data.gov.rs/sr/datasets/r/79be27de-a311-489d-86ae-6df3c7a65345");
	const data = await res.text();
	const redovi = data.split("\n");

	const vazeci = redovi.filter(function (red) {
		const kolone = red.split(";");
		return kolone[14] === "VAZECI_CENOVNIK";
	});

	const preseci = redovi.filter(function (red) {
		const kolone = red.split(";");
		return kolone[14] === "MESECNI_PRESEK";
	});

	console.log(vazeci.length);

	console.log(preseci.length);
}

getData();
