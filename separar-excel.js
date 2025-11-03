import * as fs from 'fs';
import * as xlsx from 'xlsx';
import * as path from 'path';

function getExcelData(filename) {
  const workbook = xlsx.read(filename, {
    type: 'file',
    cellDates: true,
    // raw: true,
    // dateNF: 'DD-MM-YYYY',
  });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(worksheet);
}
function separarPorFechaTransaccion(data) {
  // 2196
  const agrupadoPorFecha = data.reduce((acc, row) => {
    const fecha = row['Fecha Transacción'].toLocaleDateString('es-CL', { year: 'numeric', month: '2-digit', day: '2-digit' });
    // empezar desde el caracter x
    const fechaString = fecha.substring(3);
    if (!acc[fechaString]) {
      console.log(fechaString);
      acc[fechaString] = [];
    }
    acc[fechaString].push(row);
    return acc;
  }, {});

  for (const [fecha, rows] of Object.entries(agrupadoPorFecha)) {
    // console.log(fecha, rows);
    const nuevoLibro = xlsx.utils.book_new();
    const nuevaHoja = xlsx.utils.json_to_sheet(rows);
    xlsx.utils.book_append_sheet(nuevoLibro, nuevaHoja, `Fecha ${fecha}`);
    const nombreArchivo = `transacciones_${fecha}.xlsx`;
    xlsx.writeFile(nuevoLibro, nombreArchivo, {cellDates: true});
    console.log(`Archivo generado: ${nombreArchivo}`);
  }
}



const filename = path.join(
  process.cwd(),
  `transactions.xlsx`,
)
const data = getExcelData(filename);

// console.log(data);
separarPorFechaTransaccion(data);

/* ejemplo de respuesta de cada row 
{
  'Id Transaccion': 5213764,
  'Id Inmueble': 723999,
  'Id Etapa': 138407,
  'Id Proyecto': 22607,
  'Id Cliente': 6979,
  'Pertenece Panel': 'SI',
  'Nombre Cliente': 'NUCLEOS (N)',
  'Nombre Vendedor': 'CONTIGO',
  'Tipo Vivienda': 'DEPARTAMENTO',
  Comuna: 'Renca',
  'Nombre Proyecto': 'LOS ACACIOS 1594 ',
  Etapa: 'I',
  Modelo: ' E03 ',
  'Número': ' E403',
  'Precio Lista': 1400,
  'Precio Promesa': 1400,
  'Precio Puro': 1400,
  'UF M2': 31.32,
  Programa: '2D 1B',
  'Tipo de Cocina': 'AMERICANA',
  'M2 Vendibles': 44.7,
  'M2 Construidos': 45.8,
  'M2 Utiles': 43.6,
  'M2 Terraza': 2.2,
  'M2 Logia': 0,
  Terreno: 0,
  'Fecha Transacción': 44562,
  'Venta o Desestimiento': 1,
  'Extrapolación': false,
  'Cantidad de Bodegas': 0,
  'Cantidad de Estacionamientos': 0
}
*/


