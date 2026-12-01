console.log(jeftinije(129, 119));

function jeftinije(novaCena, trenutnaCena) {
	if (novaCena > trenutnaCena) {
		return trenutnaCena;
	} else if (novaCena < trenutnaCena) {
		return novaCena;
	} else return trenutnaCena;
}

console.log(jeftinije(129, 119));
console.log(jeftinije(119, 129));
