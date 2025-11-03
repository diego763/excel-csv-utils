import { createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join, resolve as _resolve } from 'path';
import * as fs from 'fs';
import csvParser from 'csv-parser';

async function daleAlFetch() {
    try {
        const response = await fetch("http://localhost:3802/1.0/infoinmobiliario/scripts/project/load-excel");
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
}
function emularEsperaAPI(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// Función para contadorr directorio recursivamente

// Función principal
async function main() {

    for (let i = 1; i <= 60; i++) {
        console.log(`-------------------------------- ${i} --------------------------------`)
        const data = await daleAlFetch();
        console.log({ data });
        console.log(`-------------------------------- ${i} --------------------------------`)
        await emularEsperaAPI(2000)
    }

}

main();
