fetch('miCliente.json')
    .then(response => response.json())
    .then(cliente => {
        // alert(cliente.nombre);
        document.getElementById("nombre").value = cliente.nombre;
        document.getElementById("apellidos").value = cliente.apellidos;
        document.getElementById("edad").value = cliente.edad
        if (cliente.suscrito) {
            document.getElementById("suscrito").setAttribute("checked");
        }
        document.getElementById("calle").value = cliente.direccion.calle;

        for (let i = 0; i < cliente.aficiones.length; i++) {
            if ( i == cliente.aficiones.length - 1)  {

            } else {
            document.getElementById("aficiones").value += cliente.aficiones[i]+ ","
            }
        }

    });