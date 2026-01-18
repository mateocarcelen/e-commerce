// 1. Importar la librería para crear aplicaciones Web
const express = require('express');

// 2. Crear una instacia de express (aplicación principal)
const app = express();

// 3. Definir un puerto sobre el cual funciona nuestra app
const PORT = 3000;

// --- CONFIGURACIÓN ---
// Establecer EJS como motor de vistas
app.set('view engine', 'ejs');

// Establecer la carpeta publica con elementos estáticos
app.use(express.static('public'));

// Simular una lista de productos
const listaProductos = [
    {
    nombre: "Laptop Pro",
    precio: 850,
    categoria: "computadores",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Laptop"
},
{
    nombre: "Mac Air",
    precio: 800,
    categoria: "computadores",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Mac+Air"
},
{
    nombre: "PC Desktop Gamer",
    precio: 1200,
    categoria: "computadores",
    imagen: "https://dummyimage.com/200x200/000/fff&text=PC+Gamer"
},
{
    nombre: "Audifonos Sony",
    precio: 125,
    categoria: "perifericos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Audifonos"
},
{
    nombre: "Mouse ergonómico",
    precio: 50,
    categoria: "perifericos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Mouse"
},
{
    nombre: "Teclado Mecánico",
    precio: 80,
    categoria: "perifericos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Teclado"
},
{
    nombre: "Iphone 17",
    precio: 1090,
    categoria: "telefonos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=iPhone+17"
},
{
    nombre: "Samsung S21",
    precio: 1000,
    categoria: "telefonos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Samsung+S21"
},
{
    nombre: "Google Pixel",
    precio: 990,
    categoria: "telefonos",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Google+Pixel"
},
{
    nombre: "Xbox Serie X",
    precio: 650,
    categoria: "consolas",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Xbox+Serie+X"
},
{
    nombre: "PlayStation 5",
    precio: 600,
    categoria: "consolas",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Playstation+5"
},
{
    nombre: "Nintendo Switch 2",
    precio: 450,
    categoria: "consolas",
    imagen: "https://dummyimage.com/200x200/000/fff&text=Nintendo+Switch+2"
},
];


// -- RUTAS --
app.get('/', (req, res) => {
    // Renderizar la plantilla con los datos proporcionados
    res.render('index', { 
        productos: listaProductos, 
        titulo: "Todos los Productos" 
    }); 
});

// Ruta dinámica para categorías
app.get('/categoria/:nombreCategoria', (req, res) => {
    const cat = req.params.nombreCategoria;
    
    // Filtramos el arreglo según la categoría de la URL
    const productosFiltrados = listaProductos.filter(
        p => p.categoria === cat);
    
    res.render('index', { 
        productos: productosFiltrados, 
        titulo: cat.charAt(0).toUpperCase() + cat.slice(1) // Para poner la primera letra en mayúscula
    });
});

// 5. Encender el servidor
app.listen(PORT, () =>{
    console.log(`>>> Servidor corriendo en http://localhost:${PORT}`);
    console.log(`>>> Presione Ctrl + c para detener`);
});