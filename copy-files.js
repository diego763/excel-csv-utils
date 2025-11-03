import { createReadStream, createWriteStream, existsSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join, resolve as _resolve } from 'path';

// Función para copiar un archivo
function copyFile(source, destination) {
    return new Promise((resolve, reject) => {
        const readStream = createReadStream(source);
        const writeStream = createWriteStream(destination);
        
        readStream.on('error', reject);
        writeStream.on('error', reject);
        writeStream.on('finish', resolve);
        
        readStream.pipe(writeStream);
    });
}

// Función para copiar directorio recursivamente
async function copyDirectory(source, destination) {
    try {
        // Crear directorio de destino si no existe
        if (!existsSync(destination)) {
            mkdirSync(destination, { recursive: true });
        }
        
        // Leer contenido del directorio fuente
        const items = readdirSync(source);
        
        for (const item of items) {
            const sourcePath = join(source, item);
            const destPath = join(destination, item);
            
            const stats = statSync(sourcePath);
            
            if (stats.isDirectory()) {
                // Si es directorio, copiar recursivamente
                await copyDirectory(sourcePath, destPath);
                console.log(`📁 Directorio copiado: ${sourcePath} -> ${destPath}`);
            } else {
                // Si es archivo, copiarlo
                await copyFile(sourcePath, destPath);
                console.log(`📄 Archivo copiado: ${sourcePath} -> ${destPath}`);
            }
        }
    } catch (error) {
        console.error(`❌ Error al copiar: ${error.message}`);
        throw error;
    }
}

// Función principal
async function main() {
    // Obtener argumentos de línea de comandos
    const args = process.argv.slice(2);
    
    if (args.length !== 2) {
        console.log('❌ Uso incorrecto del script');
        console.log('📖 Uso: node copy-files.js <input_folder> <output_folder>');
        console.log('📝 Ejemplo: node copy-files.js ./source ./destination');
        process.exit(1);
    }
    
    const inputFolder = _resolve("C:/Users/dherrera/Documents/devs/excels/files/"+args[0]);
    const outputFolder = _resolve("C:/Users/dherrera/Pictures/info/data nucleo power bi/abril 2025/subir/"+args[1]);
    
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
    
    console.log(`🚀 Iniciando copia de archivos...`);
    console.log(`📂 Origen: ${inputFolder}`);
    console.log(`📂 Destino: ${outputFolder}`);
    console.log('');
    
    try {
        await copyDirectory(inputFolder, outputFolder);
        console.log('');
        console.log('✅ ¡Copia completada exitosamente!');
    } catch (error) {
        console.error(`❌ Error durante la copia: ${error.message}`);
        process.exit(1);
    }
}

// Ejecutar el script
main();
