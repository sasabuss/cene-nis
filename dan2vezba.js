let najmanjaCena = 119.99;
let najjeftinijaRadnja = "Lidl";
let novaRadnja = "Maxi";
let novaCena = 109;

if (novaCena < najmanjaCena) {
	najjeftinijaRadnja = novaRadnja;
	najmanjaCena = novaCena;
}

console.log(najjeftinijaRadnja, najmanjaCena);
