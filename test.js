import * as fs from 'fs';
import * as xlsx from 'xlsx';
import * as path from 'path';

function getExcelData(filename) {
  const workbook = xlsx.read(filename, {
    type: 'file',
		cellDates: true,
    codepage: 65001
  });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return xlsx.utils.sheet_to_json(worksheet);
}

const filename = path.join(
  process.cwd(),
  `transactions-min.xlsx`,
  // `oferta-min-min.csv`,
)
const data = getExcelData(filename);

console.log(data);