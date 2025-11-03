import * as fs from 'fs';
import * as xlsx from 'xlsx';
import * as path from 'path';
import csvParser from 'csv-parser';
import { createObjectCsvWriter } from 'csv-writer';

const outputpath = path.join(process.cwd(), 'files');
async function leerCSV(filename) {
  const datos = [];
  let headers = null;
  const agrupadoPorFecha = {};

  return new Promise((resolve, reject) => {
    fs.createReadStream(filename)
        .pipe(csvParser({
          skipEmptyLines: false,
          raw: false,
          quote: '"',
          escape: '"',
          separator: ';',
          headers: false // Leemos sin headers para acceder por índice
        }))
        .on('data', (fila) => {
          const filaDatos = Object.values(fila);
          // La primera fila son los headers
          if (!headers) {
            headers = filaDatos;
            console.log({headers})
            return;
          }
          // console.log({filaDatos: filaDatos[12]})

          const fechaOferta = filaDatos[12] ? filaDatos[12].trim() : '';
          // const fechaOferta = filaDatos?.[0]?.split(';')?.[12] ? filaDatos[0].split(';')[12].trim() : '';
                
          if (fechaOferta && fechaOferta.length >= 6) {
              try {
                // Extraer año y mes de "20160701" -> "2016-07"
                // const fechaString = `${fechaOferta.slice(1, 5)}-${fechaOferta.slice(5, 7)}`;
                const fechaString = `${fechaOferta.slice(0, 4)}-${fechaOferta.slice(4, 6)}`;
                
                // Crear objeto con los datos de la fila usando headers como keys
                const filaObjeto = {};
                headers.forEach((header, index) => {
                    filaObjeto[header] = filaDatos[index] || '';
                });
                
                if (!agrupadoPorFecha[fechaString]) {
                  console.log({fechaString});
                  agrupadoPorFecha[fechaString] = [];
                }
                agrupadoPorFecha[fechaString].push(filaObjeto);
                  
              } catch (error) {
                console.warn(`Error procesando fecha: ${fechaOferta}`, error);
              }
          } else {
              console.warn(`Fecha inválida o vacía: "${fechaOferta}"`);
          }
        })
        .on('end', async() => {
           
            for (const [fecha, filas] of Object.entries(agrupadoPorFecha)) {
              try {
                  let nombreArchivo = `offers.csv`;
                  if (fs.existsSync(path.join(outputpath, fecha))) {
                    nombreArchivo = `offers_${new Date().getTime()}.csv`;
                  }
                  if (!fs.existsSync(path.join(outputpath, fecha))) {
                    fs.mkdirSync(path.join(outputpath, fecha));
                  }
                  
                  const csvWriter = createObjectCsvWriter({
                      path: path.join(outputpath, fecha, nombreArchivo),
                      header: headers.map(h => ({
                          id: h,
                          title: h
                      })),
                      alwaysQuote: true, // Mantener comillas siempre
                      encoding: 'utf8'
                  });
                  
                  await csvWriter.writeRecords(filas);
                  console.log(`✓ Creado: ${fecha} --> ${nombreArchivo} con ${filas.length} registros`);
                  
              } catch (error) {
                  console.error(`Error creando archivo para ${fecha}:`, error);
              }
            }
            console.log(`original -> ${filename}`);
            resolve();
        })
        .on('error', reject);
});
}

const filename = path.join(
  process.cwd(),
  `oferta_corregida_abril_mayo_2025.csv`,
  // 'query-oferta-enero-2015.csv'
)

leerCSV(filename)