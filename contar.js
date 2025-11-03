import { createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join, resolve as _resolve } from 'path';
import * as fs from 'fs';
import csvParser from 'csv-parser';

async function leerCSV(filename) {
    let totalRows = 0;
    return new Promise((resolve, reject) => {
      fs.createReadStream(filename)
          .pipe(csvParser({
            skipEmptyLines: false,
            raw: false,
            quote: '"',
            escape: '"',
            separator: ',',
            headers: false // Leemos sin headers para acceder por índice
          }))
          .on('data', (fila) => {
            totalRows++;
          })
          .on('end', async() => {
            resolve(totalRows);
          })
          .on('error', reject);
  });
}

// Función para contadorr directorio recursivamente
async function contarRegistros(source, destination) {
    try {
        // Crear directorio de destino si no existe
        if (!existsSync(destination)) {
            mkdirSync(destination, { recursive: true });
        }
        
        // Leer contenido del directorio fuente
        const items = readdirSync(source);
        let totalOrigen = 0;
        for (const item of items) {
            const sourcePath = join(source, item);
            
            const total = await leerCSV(sourcePath);
            totalOrigen += total;
            console.log(`📄 total registros origen: ${sourcePath} -> ${total}`);
            
        }
        const totalFinal = await leerCSV(destination);
        console.log(`📄 total registros origen: ${totalOrigen}`);
        console.log(`📄 total registros final: ${destination} -> ${totalFinal} -> ${items.length} - 1 -> ${totalOrigen - (items.length - 1)}`);
        console.log(`---------------------------------------------------------`);
    } catch (error) {
        console.error(`❌ Error al contar: ${error.message}`);
        throw error;
    }
}

// Función principal
async function main() {

    for (let i = 2025; i <= 2025; i++) {
        for (let j = 1; j <= 4; j++) {
            const inputFolder = _resolve(`C:/Users/dherrera/Documents/devs/excels/files/${i}-${j.toString().padStart(2, '0')}`);
            const outputFolder = _resolve(`C:/Users/dherrera/Pictures/info/data nucleo power bi/abril 2025/subir/${i}/${i}-${j.toString().padStart(2, '0')}/offers.csv`);
            // Validar que el folder de entrada existe
            if (!existsSync(inputFolder)) {
                console.error(`❌ El directorio de entrada no existe: ${inputFolder}`);
                process.exit(1);
            }

            // Validar que el folder de entrada es un directorio
            if (!statSync(inputFolder).isDirectory()) {
                console.error(`❌ La ruta de entrada no es un directorio: ${inputFolder}`);
                process.exit(1);
            }
            
            console.log(`🚀 Iniciando contador de archivos...`);
            console.log(`📂 Origen: ${inputFolder}`);
            console.log(`📂 Destino: ${outputFolder}`);
            console.log('');
            
            try {
                await contarRegistros(inputFolder, outputFolder);
                console.log('');
                console.log('✅ contar completada exitosamente!');
            } catch (error) {
                console.error(`❌ Error durante la contador: ${error.message}`);
                process.exit(1);
            }
        }
    }

    
    
}

// Ejecutar el script
main();
