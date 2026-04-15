let jugadores = ["Mbappé", "Butragueño", "Raúl", "Zidane", "Ronaldo"]

function cargarLista() {

    document.getElementById("lista-jugadores").innerHTML = "";
    
    for (let i = 0; i < jugadores.length; i++) {

        

        let nuevoLi = document.createElement("li");

        nuevoLi.innerHTML = jugadores[i];

        nuevoLi.setAttribute("style", "color:purple");

        document.getElementById("lista-jugadores").appendChild(nuevoLi)

    }
}