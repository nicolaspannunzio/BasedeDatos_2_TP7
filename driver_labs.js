import { MongoClient } from 'mongodb'; 

// 1. Cadena de conexión local -puerto por defecto 27017-
const url = 'mongodb://localhost:27017/'; 
const client = new MongoClient(url); 

// 2. Definimos los nombres de la base de datos y la colección 
const dbName = 'laboratorio'; 
const collectionName = 'sensores'; 

async function main() {
    // Establecemos la conexión con el servidor local
    await client.connect();
    console.log('Conexión exitosa al servidor MongoDB local'); 
    
    // Accedemos a la base de datos y a la colección
    const db = client.db(dbName); 
    const collection = db.collection(collectionName); 
    
    // 3. Preparamos el array con los tres sensores de robótica solicitados
    const sensoresRobotica = [
        { nombre: 'Sensor de Humedad', tipo: 'Analógico', estado: 'Activo' }, 
        { nombre: 'Servo Motor', tipo: 'Actuador', estado: 'Activo' },
        { nombre: 'LED RGB', tipo: 'Salida', estado: 'Activo' } 
    ];
    
    // 4. Insertamos los documentos usando insertMany
    console.log('Insertando sensores en la base de datos...');
    const insertResult = await collection.insertMany(sensoresRobotica);
    
    console.log('¡Documentos insertados con éxito! =>', insertResult); 
    return 'Proceso de la Parte 1 finalizado.'; 
}

try {
    const result = await main(); 
    console.log(result); 
} catch (error) {
    console.error('Error durante la conexión o inserción con el driver nativo:', error); 
} finally {
    // Cerramos la conexión de forma manual para liberar recursos
    await client.close(); 
    console.log('Conexión con MongoDB cerrada.');
}