class Alumno {

    constructor(nom,ape,edad,call,num,cp) {
        this.nombre = nom;
        this.apellidos = ape;
        this.edad = edad;

        this.domicilio = { // Objeto anidado dentro de un constructor:
            calle:call,
            numero:num,
            poblacion:cp
        }
    }

    saludar() {
        alert("Hola me llamo " + this.nombre + " " 
        + this.apellidos + " " + "Mi pueblo es " + this.domicilio.poblacion);
    }

}


let pepe = new Alumno("Pepe", "López", 33,"Norte", 3, "Alcázar" );
    // alert(pepe.nombre + " " + pepe.apellidos);

let maria = new Alumno("Maria", "González", 553);
    // alert(maria.nombre + " " + maria.apellidos);

    pepe.saludar()
    maria.saludar()

let alumno1 = {
    nombre: "Carlos",
    apellidos: "Navarro",
    edad: 21,
    domicilio: {
        calle: "Norte",
        numero: "22",
        poblacion: "Alcázar de San Juan"
    },

    saludar(){    // Esta es l forma moderna de representar un método dentro de una clase desde ES6+ 
        alert("Hola, me llamo " + this.nombre) // Antes se representaba: saludar: function() {}
    }
    
};



let alumno2 = {
    nombre: "Maria",
    apellidos: "Pérez",
    edad: 24,
    domicilio: {
        calle: "Mediodía",
        numero: "26",
        poblacion: "Villafranca de los Caballeros"
    },

    saludar(){    // Esta es l forma moderna de representar un método dentro de una clase desde ES6+ 
        alert("Hola, me llamo " + this.nombre) // Antes se representaba: saludar: function() {}
    }
    
};


alumno1.saludar();
alumno2.saludar();


alert(alumno1.domicilio.poblacion);

alert(alumno2.nombre + " " + alumno2.apellidos);



console.log(alumno1.domicilio.poblacion);

console.log(alumno2.nombre + " " + alumno2.apellidos);