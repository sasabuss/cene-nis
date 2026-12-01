import fs from "fs";
import najjeftiniji from "./dan5vezba.js";
import najskuplji from "./dan5vezba2.js";

const tekst = fs.readFileSync("cene.json", "utf8");

const cene = JSON.parse(tekst);

const najjeftinijaRadnja = najjeftiniji(cene);

console.log(`Najjeftinije mleko je u radnji ${najjeftinijaRadnja.radnja}, a cena mu je ${najjeftinijaRadnja.cena} dinara`);

const najskupljaRadnja = najskuplji(cene);

console.log(`Najskuplje mleko je u radnji ${najskupljaRadnja.radnja}, a cena mu je ${najskupljaRadnja.cena} dinara`);
