// 1. Importar la librería para crear aplicaciones Web
const express = require('express');
const mongoose = require('mongoose');
// Importar el modelo de Producto
const Producto = require('./models/Producto');

// 2. Crear una instacia de express (aplicación principal)
const app = express();

// 3. Definir un puerto sobre el cual funciona nuestra app
const PORT = 3000;

// --- CONFIGURACIÓN ---
// Establecer EJS como motor de vistas
app.set('view engine', 'ejs');

// Agregar esta línea para ser explícitos con la ruta
app.set('views', './views');

// Establecer la carpeta publica con elementos estáticos
app.use(express.static('public'));

// ---- CONEXION CON MONGODB ----
mongoose.connect('mongodb://127.0.0.1:27017/tienda')
    .then(() => console.log("[ OK ] Conectado a MongoDB local"))
    .catch(err => console.log("[FAIL] Error de conexión:", err));

 // Para que pueda recibir y procesar informacion de los formularios
 app.use(express.json());
app.use(express.urlencoded({ extended: true }));   

// -- RUTAS --
app.get('/', async (req, res) => {
    // Consultamos la base de datos EN CADA petición
    const listaProductos = await Producto.find();

    // Renderizar la plantilla con los datos proporcionados
    res.render('index', { 
        productos: listaProductos, 
        titulo: "Todos los Productos" 
    }); 
});


//RUTA agregada para DETALLES DE PRODUCTOS 
app.get('/producto/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        res.render('detalle', { producto, titulo: "Detalle del Producto" });   
     } catch (error) {
        res.status(404).send("Producto no encontrado");
    }
});

app.use(express.urlencoded({ extended: true })); // Para procesar formularios


// Ruta dinámica para categorías
app.get('/categoria/:nombreCategoria', async (req, res) => {
    const cat = req.params.nombreCategoria;
    
    try {
        // Dejamos que MongoDB haga el filtro (más eficiente)
        const productosFiltrados = await Producto.find({ categoria: cat });
        
        res.render('index', { 
            productos: productosFiltrados, 
            titulo: cat.charAt(0).toUpperCase() + cat.slice(1)
        });
    } catch (error) {
        res.status(500).send("Error al filtrar categorías");
    }
});

// --- NUEVAS RUTAS DE ADMINISTRACIÓN ---

// 1. Ver la tabla de productos (Panel de control)
app.get('/admin', async (req, res) => {
    const lista = await Producto.find();
    res.render('admin', { productos: lista, titulo: "Panel de Control" });
});

// 2. Ver el formulario para agregar
app.get('/admin/nuevo', (req, res) => {
    res.render('formulario', { titulo: "Agregar Nuevo Producto" });
});

// 3. Acción de guardar el producto
app.post('/admin/nuevo', async (req, res) => {
    try {
        await Producto.create(req.body); // Guarda los datos del formulario
        res.redirect('/admin'); // Redirige a la tabla
    } catch (err) {
        res.send("Error al guardar");
    }
});

// 4. Acción de eliminar
app.post('/admin/eliminar/:id', async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.redirect('/admin');
});


// 5. Encender el servidor
app.listen(PORT, () =>{
    console.log(`>>> Servidor corriendo en http://localhost:${PORT}`);
    console.log(`>>> Presione Ctrl + c para detener`);
});