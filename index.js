// CREAMOS EL OBJETO PERSONA
let persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// ACCEDEMOS A LAS PROPIEDADES DEL OBJETO MEDIANTE NOTACIÓN DE PUNTO
console.log("Nombre:", persona.nombre);
console.log("Edad:", persona.edad);

// AÑADIMOS UNA NUEVA PROPIEDAD AL OBJETO
persona.pais = "España";

// ELIMINAMOS UNA PROPIEDAD DEL OBJETO
delete persona.trabajo;

// IMPRIMIMOS EL OBJETO COMPLETO
console.log("Objeto persona:", Object.values(persona));

// ACCEDEMOS A LA PROPIEDAD EDAD DEL OBJETO MEDIANTE NOTACIÓN DE CORCHETES
console.log("Edad:", persona["edad"]);

/* ============================================================
   APARTADO 2: Bucle ForEach
   ============================================================ */

//RECORREMOS EL OBJETO CON UN BUCLE FOREACH EN BUSCA DE LA PROPIEDAD NOMBRE Y APELLIDO
// COMPROBAMOS SI EXISTE LA PROPIEDAD NOMBRE
Object.keys(persona).forEach(clave => {
    if (clave === "nombre") {
        console.log("Existe la propiedad nombre");

    }
});

// COMPROBAMOS SI EXISTE LA PROPIEDAD APELLIDO
Object.keys(persona).forEach(clave => {
    if (clave === "apellido") {
        console.log("Existe la propiedad apellido");
    }else {
        console.log("No existe la propiedad apellido");
        
    }
});

// RECORREMOS EL OBJETO CON UN BUCLE FOREACH PARA IMPRIMIR CADA CLAVE Y SU VALOR
Object.entries(persona).forEach(([clave, valor]) => {
    console.log(clave + ": " + valor);
});

/* ============================================================
   APARTADO 3:  Referencias de objetos y clonación
   ============================================================ */

// CREAMOS UN NUEVO OBJETO USUARIO1
let usuario1 = {
    nombre: "Rafa",
    edad: 22,
    email: "rafa@gmail.com"
};

// CREAMOS UNA REFERENCIA A USUARIO1 LLAMADA USUARIO2
let usuario2 = usuario1; 
usuario2.nombre = "Sergio"; // MODIFICAMOS EL NOMBRE DE USUARIO2

console.log("Comprobamos si ha cambiado usuario1", Object.values(usuario1));

// CLONAMOS EL OBJETO SUPERFICIALMENTE USANDO Object.assign() Y MODIFICAMOS EL NOMBRE DEL CLON
let clon = Object.assign({}, usuario1);
clon.nombre = "Manuel";

console.log("Objeto original:", usuario1);
console.log("Clon modificado:", clon);

/* ============================================================
   APARTADO 4:  Métodos en objetos y uso de "this"
   ============================================================ */

// CREAMOS EL CONSTRUCTOR DE OBJETOS CAR
function Car(name, model, year) {
//USAMOS EL THIS PARA ASIGNAR LOS VALORES DE LOS PARÁMETROS A LAS PROPIEDADES DEL OBJETO
    this.name = name;
    this.model = model;
    this.year = year;
}

// CREAMOS UN COCHE UTILIZANDO EL CONSTRUCTOR DE OBJETOS CAR
let coche = new Car("Opel", "Astra", 2015);

console.log(coche); // IMPRIMIMOS EL OBJETO COCHE

/* ============================================================
   APARTADO 5: Symbol y claves ocultas
   ============================================================ */
// CREAMOS UN SYMBOL PARA USARLO COMO CLAVE DE UNA PROPIEDAD
let id = Symbol("id");

// Creamos el objeto empleado
let empleado = {
    prueba: "prueba"
};

// AÑADIMOS LA PROPIEDAD ID AL OBJETO EMPLEADO 
empleado[id] = 123;

// RECORREMOS EL OBJETO EMPLEADO CON UN BUCLE FOR...IN PARA IMPRIMIR LAS CLAVES
for (let clave in empleado) {
    console.log(clave);
}
//NO APARECE LA PROPIEDAD CON SYMBOL 

/* ============================================================
   APARTADO 6: Conversión de objetos a valores primitivos 
   ============================================================ */

// CREAMOS UN OBJETO CUENTA BANCARIA CON UNA PROPIEDAD SALDO Y UN MÉTODO toString() QUE DEVUELVE EL SALDO EN FORMATO DE CADENA
let cuentaBancaria = {
    saldo: 1000,
//SOBREESCRIBIMOS EL MÉTODO toString() PARA QUE DEVUELVA EL SALDO EN FORMATO  LEGIBLE
    toString: function() {
        return "Saldo: " + this.saldo + " €";
    }
};

// IMPRIMIMOS EL OBJETO LLAMANDO AL MÉTODO toString() 
console.log(cuentaBancaria.toString());

/* ============================================================
   APARTADO 7: HERENCIA DE CLASES
   ============================================================ */

// CREAMOS LA CLASE VEHICLE
class Vehicle {

    constructor(nombre) {
        this.name = nombre;
    }

    move() {
        console.log(`${this.name} se está moviendo`);
    }
}

// CREAMOS LA CLASE COCHE QUE HEREDA DE VEHICLE NO SE PUEDE LLAMAR CAR PORQUE YA EXISTE UN CONSTRUCTOR LLAMADO CAR
class Coche extends Vehicle {

    constructor(name, model) {
        super(name, model);
        this.model = model;
    }

    // SOBREESCRIBIMOS EL MÉTODO move() DE LA CLASE PADRE VEHICLE
    move() {
        console.log(`${this.name} is Rolling out!`);
    }

    // Método adicional
    info() {
        console.log("Name: " + this.name);
        console.log("Model: " + this.model);
    }
}

// CREAMOS EL OBJETO myCar USANDO EL CONSTRUCTOR DE LA CLASE COCHE
let myCar = new Coche("Toyota", "BZ4X");

// LLAMAMOS A LOS MÉTODOS DEL OBJETO myCar 
myCar.move();
myCar.info();

/* ============================================================
   APARTADO 8: Encapsulación con Propiedades Privadas
   ============================================================ */

// CREAMOS LA CLASE CAJAFUERTE
class CajaFuerte {

    // CREAMOS UNA PROPIEDAD PRIVADA LLAMADA codigo
    #codigo;

    constructor(propietario, codigoInicial) {
        this.propietario = propietario;
        this.#codigo = codigoInicial; // ASIGNAMOS EL CÓDIGO INICIAL A LA PROPIEDAD PRIVADA
    }

    // METODO PARA VER EL CÓDIGO
    verCodigo() {
        return this.#codigo;
    }

    // METODO PARA CAMBIAR EL CÓDIGO
    cambiarCodigo(nuevoCodigo) {

       const textoCodigo = String(nuevoCodigo);

  // COMPROBAMOS SI EL NUEVO CÓDIGO TIENE 4 DÍGITOS Y ES UN NÚMERO
  if (textoCodigo.length === 4 && !isNaN(nuevoCodigo)) {
    this.#codigo = nuevoCodigo;
    console.log("Código cambiado correctamente.");
  } else {
    console.log("Error: El código debe tener 4 dígitos.");
  }
    }
}

// CREAMOS EL OBJETO miCaja USANDO EL CONSTRUCTOR DE LA CLASE CAJAFUERTE
let miCaja = new CajaFuerte("Ana", 1234);

// CONSULTAMOS EL CÓDIGO DE LA CAJA FUERTE
console.log(miCaja.verCodigo());

// LLAMAMOS AL MÉTODO PARA CAMBIAR EL CÓDIGO DE LA CAJA FUERTE
miCaja.cambiarCodigo(5678);

// COMPROBAMOS SI EL CÓDIGO HA CAMBIADO CORRECTAMENTE
console.log(miCaja.verCodigo());

// INTENTAMOS ACCEDER A LA PROPIEDAD PRIVADA #codigo
//console.log(miCaja.#codigo); // TE DA UN ERROR QUE DICE QUE PROIEDAD ES PRIVADA Y NO SE PUEDE ACCEDER FUERA DE LA CLASE