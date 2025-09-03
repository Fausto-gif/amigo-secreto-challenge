// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema
let amigos = [];

function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();


    if (nombre) {
        if (amigos.includes(nombre)) {
            alert("Ese nombre ya esta en la lista");}
            else {
        amigos.push(nombre);
        console.log(`Se agregó ${nombre}`);
        let lista = document.getElementById("listaAmigos");
        lista.innerHTML ="";
        for (let amigo of amigos){
            lista.innerHTML +=`<li>${amigo}</li>`
        }
        

        input.value ="";}
    } else {
        alert("Por favor, ingrese un nombre valido")}
}

function sortearAmigo() {
    let input = document.getElementById("sortearAmigo")
    if(amigos.length ==0) {alert("No hay amigos para sortear");}
    else {
    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos [indice];
    document.getElementById("resultado").innerHTML = `El amigo sorteado es:${amigoSorteado}`;
}}