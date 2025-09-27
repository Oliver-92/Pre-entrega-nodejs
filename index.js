const args = process.argv.slice(2);
const command = args[0].toUpperCase();
const param = args[1];
const title = args[2];
const price = args[3];
const category = args[4];

// Listar todos los productos:
// npm start GET products

// Listar producto por id:
// npm start GET "id"

// Agregar producto:
// npm start POST products "title" "price" "category"

// Modificar producto:
// npm start PUT "id" "title" "price" "category"

// Eliminar producto:
// npm start DELETE "id"


switch (command) {
    case 'GET':
        if (isNaN(parseInt(param))) {
            if (param.toLowerCase() === 'products') {
                fetchProducts();
            } else {
                console.log('Parametro no reconocido')
            }
        } else {
            if (param > 0 && param <= 20) {
                fetchProduct(param);
            } else {
                console.log('El id debe estar entre 1 y 20');
            }
        }
        break;
    case 'POST':
        if (param && title && price && category && param.toLowerCase() === 'products') {
            addProduct(title, price, category);
            console.log(`Producto agregado satisfactoriamente. Titulo: ${title}, Precio: ${price}, Categoria: ${category}`)
        } else {
            console.log('Introduce todos los parametros. Por ejemplo: "npm start POST products T-Shirt 25.1 Remeras"');
        }
        break;
    case 'PUT':
        if (!isNaN(parseInt(param)) && param > 0 && param <= 20) {
            if (title && price && category) {
                updateProduct(param, title, price, category);
                console.log(`Modificamos el item con id: ${param} satisfactoriamente.`);
            } else {
                console.log('Introduce todos los parametros. Por ejemplo: "npm start PUT 1 T-Shirt 25.1 Remeras"');
            }
        } else {
            console.log('El id debe ser un numero entre 1 y 20');
        }
        break;
    case 'DELETE':
        if (param) {
            if (!isNaN(parseInt(param)) && param > 0 && param <= 20) {
                deleteProduct(param);
                console.log(`El item con el id: ${param} se eliminó con éxito`);
            } else {
                console.log('El id debe ser un numero entre 1 y 20');
            }

        } else {
            console.log('Falta el id del producto');
        }
        break;
    default:
        console.log('Comando no reconocido');
}

function fetchProducts() {
    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => console.log(data))
        .catch((e) => console.log(`Error: ${e}`))
        .finally(() => console.log('Proceso finalizado'))
}

function fetchProduct(id) {
    fetch(`https://fakestoreapi.com/products/${id}`)
        .then(response => response.json())
        .then(data => console.log(data))
        .catch((e) => console.log(`Error: ${e}`))
        .finally(() => console.log('Proceso finalizado'))
}

function addProduct(title, price, category) {
    const product = { title, price, category };

    fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        body: JSON.stringify(product)
    })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch((e) => console.log(`Error: ${e}`))
        .finally(() => console.log('Proceso finalizado'))
}

function updateProduct(id, title, price, category) {
    const product = { title, price, category };
    fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
    })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch((e) => console.log(`Error: ${e}`))
        .finally(() => console.log('Proceso finalizado'))
}

function deleteProduct(id) {
    fetch(`https://fakestoreapi.com/products/${id}`, {
        method: 'DELETE'
    })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch((e) => console.log(`Error: ${e}`))
        .finally(() => console.log('Proceso finalizado'))
}