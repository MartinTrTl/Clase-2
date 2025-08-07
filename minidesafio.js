const buscarbtn = document.getElementById("buscarbtn")
const producto = document.getElementById("producto")

const prod1 = {
    nombre: "Pepsi grande",
    precio: 500,
    stock: 15
}
const prod2 = {
    nombre: "Papas",
    precio: 2000,
    stock: 30
}
const prod3 = {
    nombre: "Vino tinto",
    precio: 5000,
    stock: 7
}
const productos = [prod1, prod2, prod3]

productos.forEach(prod => {
    // agregar fila en la tabla
    
})

buscarbtn.addEventListener("click", () => {
    console.log(productos)
})
