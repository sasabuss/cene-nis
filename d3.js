import fs, { readFileSync } from "fs";

const informacije = readFileSync("./podaci/cene_proizvoda_Lidl.csv", "utf-8");

const redovi = informacije.split("\n");

console.log(redovi.length);

console.log(redovi[12661]);
