import fs from "fs";
import najjeftiniji from "./dan5vezba.js";

const tekst = fs.readFileSync("cene.json", "utf8");

const cene = JSON.parse(tekst);

const najjeftinijaRadnja = najjeftiniji(cene);

console.log(`Najjeftinije mleko je u radnji ${najjeftinijaRadnja.radnja}, a cena mu je ${najjeftinijaRadnja.cena} dinara`);
