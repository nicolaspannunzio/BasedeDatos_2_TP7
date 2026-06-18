# Base de Datos II - Unidad VII: Conexión de Aplicaciones

Este repositorio contiene la resolución del **Trabajo Práctico N° 7** correspondiente a la asignatura Base de Datos II de la Tecnicatura Universitaria en Programación (UTN). El objetivo del laboratorio es implementar y comparar los dos enfoques principales para gestionar la comunicación entre una aplicación de Node.js y un motor de base de datos MongoDB.

## 📁 Estructura del Proyecto

* `driver_labs.js`: Implementación utilizando el **Driver Nativo** de MongoDB (`mongodb`).
* `mongoose_labs.js`: Implementación utilizando un **ODM (Object Document Modeling)** (`mongoose`).
* `package.json`: Configuración del entorno del proyecto, especificación de módulos de ECMAScript (`"type": "module"`) y registro de dependencias.
* `.gitignore`: Archivo de configuración para omitir la subida de dependencias locales (`node_modules/`).

## 🛠️ Tecnologías Utilizadas

* **Node.js** (Entorno de ejecución para JavaScript)
* **MongoDB** (Motor de base de datos de documentos)
* **Driver Nativo de MongoDB** (Librería oficial `mongodb`)
* **Mongoose** (Capa de abstracción ODM)

## 🚀 Instalación y Ejecución Local

1.  **Clonar el repositorio:**
    ```bash
	git clone https://github.com/nicolaspannunzio/BasedeDatos_2_TP7.git
    cd Proyecto_TP7
    ```

2.  **Instalar las dependencias:**
    Asegurate de tener Node.js instalado. Luego, ejecutá el comando para descargar las librerías necesarias:
    ```bash
    npm install
    ```

3.  **Ejecutar los laboratorios:**
    Asegurate de tener una instancia local de MongoDB corriendo en el puerto por defecto (`27017`).

    * Para correr el script con el **Driver Nativo** (Inserción en la colección `sensores`):
        ```bash
        node driver_labs.js
        ```
    * Para correr el script con **Mongoose** (Inserción con esquema y *timestamps* en la colección `componentes`):
        ```bash
        node mongoose_labs.js
        ```


## Autor

**Nicolás A. Pannunzio** – Full Stack Developer & QA Automation 
🔗 [Perfil de LinkedIn](https://www.linkedin.com/in/nicolas-a-pannunzio-/)