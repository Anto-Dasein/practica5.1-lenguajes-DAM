let cursos = ["1eso", "2eso", "3eso", "4eso"];
// añadir 

// push para añadir al final
cursos.push("1smr");

// pop para quitar al final
// cursos.pop();

// uquita al principio unshift/shift
cursos.unshift("1bach");

// sort para ordenar. 
cursos.sort();

// reverse => para cambiar el orden.
// cursos.reverse();
cursos.splice(2,1);
    alert(cursos.indexOf("1eso"));

// lambda o función con "flecha"

cursos = cursos.map(c=> c+"Bosco");

for (let i = 0; i < cursos.length; i++) {
    document.getElementById("display").innerHTML = document.getElementById("display").innerHTML + "<br>" + cursos[i];
    // También podría ser document.getElementById("display").innerHTML += cursos[i];


    /* for of

        // for (let curso of cursos) {
            document.getElementById("display").innerHTML += cursos[i];

        }
            */
}