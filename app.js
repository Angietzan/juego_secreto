let NumeroSecreto = 0;
let intentos = 0;
let listanumerosorteados = []
let numero_maximo = 10

//console.log(NumeroSecreto);

function asignarTextoElemento(html, mensaje){
    let elementoHTML = document.querySelector(html);
    elementoHTML.innerHTML = mensaje;
}
function verificarintento() {
    let intentousuario= parseInt(document.getElementById('valorid').value)
  //  console.log(typeof(intentousuario));
  //  console.log(intentousuario);
  //  console.log(typeof(NumeroSecreto));
  // console.log(intentos)
  // console.log(NumeroSecreto===intentousuario) 
    if (NumeroSecreto===intentousuario){
        asignarTextoElemento('p', `Acertaste el numero secreto con ${intentos} ${(intentos === 1) ? 'Intento' : 'Intentos'}`)
    document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //el usuario no acerto
        if (NumeroSecreto>intentousuario){
            asignarTextoElemento('p', 'El numero es mayor')
        } else 
            asignarTextoElemento('p', 'El numero es menor')
        intentos = intentos + 1;
        limpiarCaja();    
        } 


    
}

function limpiarCaja(){
    document.querySelector('#valorid').value = ''
}

function generarNumeroSecreto() {
    let numerogenerado = Math.floor(Math.random()*numero_maximo)+1;
    console.log(numerogenerado)
    console.log(listanumerosorteados)
    if (listanumerosorteados.length == numero_maximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los numeros posibles')
    }
        else{
        if (listanumerosorteados.includes(numerogenerado)) {
            return generarNumeroSecreto()
        } else {
            listanumerosorteados.push(numerogenerado)
            return numerogenerado
        }
    }
}

function condicionesgenerales(){
    asignarTextoElemento('h1', 'JUEGO NUMERO SECRETO');
    asignarTextoElemento('p', `Selecciona un numero del 1 al ${numero_maximo}`);
    NumeroSecreto = generarNumeroSecreto();
    intentos = 1
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalos de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesgenerales();
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true')
}
condicionesgenerales(  )
