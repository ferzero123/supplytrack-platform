const codigoPro = "00125";
let nombre = "Monitor"
let stock = 0;
let solicitado = 20;
let productoActivo = true;

function validarProducto(productoActivo, solicitado, stock){
    if(!productoActivo){
    console.log("El producto no se encuentra activo");
    return false;
    }

if(solicitado <= 0){
    console.log("La cantidad solicitada debe ser mayor a 0");
    return false;
}

if(stock <= 0){
    console.log("El producto no tiene stock disponible");
    return false;
}

if(solicitado > stock){
    console.log("El producto no tiene suficiente stock para la cantidad solicitada");
    return false;
}

  return true;
}


function solicitarProducto(stock,  solicitado){
    return stock - solicitado;
}

if(validarProducto(productoActivo, solicitado, stock)){
    console.log("Solicitud aprobada");
    console.log(`Producto: ${nombre}`);
    console.log(`Codigo: ${codigoPro}`);
    console.log(`Stock disponible: ${stock}`);
    console.log(`Cantidad solicitda: ${solicitado}`);
    console.log(`Producto activo: ${productoActivo}`);

    stock = solicitarProducto(stock, solicitado);

    console.log(`Cantidad restante en stock: ${stock}`);
} else{
    console.log("Solicitud rechazada");
}
