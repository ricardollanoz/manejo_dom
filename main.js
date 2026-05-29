const inputNota = document.getElementById("inputNota");
const botonAgregar = document.querySelector("#botonAgregar");
const listaNotas = document.getElementById("listaNotas");

let notas = [];

// cargar notas 
let notasGuardadas = localStorage.getItem("notas");
if(notasGuardadas){
    notas = JSON.parse(notasGuardadas);
    console.log(`Se cargaron ${notas.length} notas`);
    for(let i = 0; i < notas.length; i++){
        crearNota(notas[i]);

    }

}
// aqui es funcionalidad agregar 
botonAgregar.addEventListener("click", function(){

    let texto = inputNota.value.trim();
    if(texto === ""){
        alert("Por favor escribe una nota");
        return;
    }

    // agregamos el arreglo
    notas.push(texto);

    // guardamos en el local storage
    localStorage.setItem("notas", JSON.stringify(notas));

    // creamos nota en el DOM
    crearNota(texto);
    console.log(`Se agregó la nota: ${texto}`);
    // limpiar input
    inputNota.value = "";
    inputNota.focus();

});


//funcion crear nota

function crearNota(texto){

    // crear li
    let li = document.createElement("li");
    li.textContent = texto;
    // Crear boton eliminar
    let botonEliminar = document.createElement("button");
    botonEliminar.textContent = "x";
    botonEliminar.classList.add("botonEliminar");


    // agregamos el  boton al li
    li.appendChild(botonEliminar);

    // agregamos li a la lista
    listaNotas.appendChild(li);

    // evento eliminar
    botonEliminar.addEventListener("click", function(){
        // eliminar del dom
        listaNotas.removeChild(li);
        console.log(`Se eliminó la nota: ${texto}`);

        // eliminar del arreglo
        let nuevasNotas = [];

        for(let i = 0; i < notas.length; i++){
            if(notas[i] !== texto){
                nuevasNotas.push(notas[i]);
            }
        }
        notas = nuevasNotas;
        // actualizar local storage
        localStorage.setItem("notas", JSON.stringify(notas));

    });

}