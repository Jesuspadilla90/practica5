/*
const persona= {
nombre : "daniel ",
    edad: 22,
    profesion: "estudiante ",
    saludar : function(){
        console.log ("hola, soy "+ this.name)
    }
}
persona.saludar();

//objeto anillado
const universidad ={
    nombre : "UNIVO",
    ubicacion :{
cuidad : "San miguel",
pais : "el salvador ",

},
facultades:{
    ingeneriaYarquitectura:{
        carreras: ["Ingeneria en desarrollo de software ", "Industrial","arquitectura"],
    }
}
}

*/
/* ejercicio de clase */
const estudiante = {
    nombre: "jesus",
    edad: 18,
    contacto: {
        email: "jesusmembreno634@gmail.com",
        telefono: "78428270"
    },
    materia: ["desarrollo matematico ", "ingles", "sistemas operativos", "programacion estructurada ", "tecnicas de instrumentos "],
    saludar: function() {
        console.log("hola, me llamo " + this.nombre + "y llevo la materia de " + this.materia);
    }
};

estudiante.saludar();

//ejercicio2
const tienda = {
    nombre: "tienda del campo",
    producto: {
        campo: {
            nombre: "carton de huevos ",
            stock: 5,
            precio: 7.5
        }, 
        celulares: { 
            nombre: "sanmsung s22+", 
            stock: 10,
            precio: 450
        }
    }
};

console.log("\n\n\nnombre del producto: ", tienda.producto.celulares.nombre);
console.log("precio del producto", tienda.producto.celulares.precio);
console.log("cantidad de stock restante :", tienda.producto.celulares.stock - 1);
