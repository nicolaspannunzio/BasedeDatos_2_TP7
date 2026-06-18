import mongoose from 'mongoose';

// 1. Definimos la URL de conexión local y el nombre de la base de datos
const url = 'mongodb://localhost:27017';
const dbName = 'laboratorio';

// 2. Definimos el Esquema (Schema) para los componentes electrónicos
const componenteSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true // El nombre es obligatorio
    },
    stock: {                       
        type: Number,
        default: 0 // Si no se pasa stock, por defecto empieza en 0
    }
}, {
    // 3. Activamos timestamps para guardar automáticamente fechas de creación y modificación
    timestamps: true 
});

// 4. Creamos el Modelo a partir del esquema. 
// Mongoose guardará esto en una colección llamada 'componentes' (en plural)
const ComponenteModel = mongoose.model('Componente', componenteSchema);

async function main() {
    // Conexión a MongoDB usando Mongoose
    await mongoose.connect(`${url}/${dbName}`);
    console.log('Conexión exitosa a MongoDB usando Mongoose (ODM)');
    
    // 5. Preparamos un componente de robótica de prueba para la inserción
    const nuevoComponente = {
        nombre: 'Sensor Ultrasonico HC-SR04',
        stock: 15
    };
    
    console.log('Insertando componente de prueba con Mongoose...');
    // Creamos una instancia del modelo y la guardamos en la base de datos
    const componenteInsertado = await ComponenteModel.create(nuevoComponente);
    
    console.log('¡Componente insertado con éxito! =>', componenteInsertado);
    return 'Proceso de la Parte 2 finalizado.';
}

try {
    const result = await main();
    console.log(result);
} catch (error) {
    console.error('Error en la conexión o validación con Mongoose:', error);
} finally {
    // 6. Cierre de la conexión de forma correcta y controlada
    await mongoose.connection.close();
    console.log('Conexión con Mongoose cerrada.');
}