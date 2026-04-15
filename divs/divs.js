let jugadores = [
    {
        nombre: "Mbappé",
        edad: 28,
        ficha: 2000000,
        foto:"img/mbappe.jpg"
    },
    {
        nombre: "Valverde",
        edad: 26,
        ficha: 189072513,
        foto:"img/valverde.jpg"
    },
    {
        nombre: "Carvajal",
        edad: 34,
        ficha: 202351035,
        foto:"img/carvajal.jpg"
    },
    {
        nombre: "Vinicius",
        edad: 27,
        ficha: 192351035,
        foto:"img/vinicius.webp"
    }, 
]

    for (let i = 0; i < jugadores.length; i++) {

        let jugador = jugadores[i];

        let nombreJugador = jugador.nombre;

        let edadJugador = jugador.edad;

        let fichaJugador = jugador.ficha;

        let nuevaTarjeta = document.createElement("div");

        let tituloJugador = document.createElement("h1");

        tituloJugador.innerHTML = nombreJugador;

        nuevaTarjeta.appendChild(tituloJugador);
        
        let tituloEdad = document.createElement("h2");
        tituloEdad.innerHTML = "Edad: " + jugadores[i].edad;
        
        nuevaTarjeta.appendChild(tituloEdad);

        // ahora añado la ficha
        let tituloFicha = document.createElement("h3");
        tituloFicha.innerHTML = jugadores[i].ficha;

        // ahora añado la foto

        let fotoJugador = document.createElement("img");
        fotoJugador.src = jugadores[i].foto;
        nuevaTarjeta.appendChild(fotoJugador);
        

        // finalmente añado la tarjeta 
        document.getElementById("contenedor").appendChild(nuevaTarjeta);

    }