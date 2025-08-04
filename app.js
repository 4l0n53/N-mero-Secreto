let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento (elemento, texto){
    let elementoHTML =document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numerosDeUsuario = parseInt(document.getElementById('valorUsuario').value); 
   
    if (numerosDeUsuario === numeroSecreto){
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuario no acerto
        if (numerosDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El numero secreto es menor');
        } else {
            asignarTextoElemento('p','el numero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
   let valorCaja = document.querySelector('#valorUsuario').value = "";
   
}


function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()* numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
    //si ya sorteamos todos los numero
    if (listaNumeroSorteados.length == numeroMaximo){
        asignarTextoElemento('p', 'Ya sortearon todos los números posibles, debe recargar para iniciar nuevemante');
        document.querySelector('#verificar').setAttribute('disabled', 'true');
        document.getElementById('valorUsuario').setAttribute('disabled', 'true');
    } else{
        //si el numero generado esta incluido en la lista
        if (listaNumeroSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
        } else{
        listaNumeroSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}

function condicionesIniciales(){

    asignarTextoElemento('h1', 'Numero Secreto');
    asignarTextoElemento('p', `Ingresa un numero del 1 al ${numeroMaximo} `)
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;

}
function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //iniciar contador de intentos
    //generar numero secreto
    condicionesIniciales();
   //dasbilitar el boton de nuevo juego
   document.querySelector('#reiniciar').setAttribute('disabled','true');

}
condicionesIniciales();

