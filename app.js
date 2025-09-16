let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario =parseInt( document.getElementById('valorUsuario').value);
   
    
    if (numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `Acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez': 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        //el usuario no acerto
        if (numeroDeUsuario> numeroSecreto){
            asignarTextoElemento ('p', 'El numero secreto es menor');
        } else {
            asignarTextoElemento('p', 'El nuero secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
    
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario').value = '';

}
function generarNumeroSecreto() {
   let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados);  

   //si ya sorteamos todos los numeros

   if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', ' ya se sortearon todos los numeros posibles');
   } 
   else {
         // si el numero generado esta incluido en la lista
   if (listaNumerosSorteados.includes(numeroGenerado)){
     return generarNumeroSecreto();
   } else{
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
   }
}
}

function condicionesIniciales(){
asignarTextoElemento('h1','Juego del numero secreto!' );
asignarTextoElemento('p', `Indica un numero del 1 al ${numeroMaximo}` );
numeroSecreto = generarNumeroSecreto();
intentos =1;
}

function reiniciarJuego(){
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar el numero aleatorio
    //inicializar el numero de intentos
    condicionesIniciales()
    //deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}
condicionesIniciales();



/*function mostrarHola(){
    console.log('hola mundo');
}
mostrarHola();*/

/*function mostrarNombre(nombre){
    console.log(`hola, ${nombre}`);
}

mostrarNombre("alicia");*/

/*function calcularDoble(numero){
return numero*2
}

let resultadoDoble = calcularDoble(5);
console.log(resultadoDoble);*/

/*function calcularPromedio (a, b, c){
    return (a+b+c)/3;
}

let promedio = calcularPromedio(4, 5, 6);
console.log(promedio);*/

/*function encontrarMayor(a,b){
    return a > b ? a : b;
}

let numeroMayor = encontrarMayor(4,6);
console.log(numeroMayor);*/

/*function cuadrado(numero){
    return numero * numero;
}
 let resultado = cuadrado(2)
 console.log(resultado);*/

 /*function calcularIMC(altura, peso){
var imc = peso / (altura*altura)
return imc;
 }*/

 /*function cacularFactorial(numero){
    if (numero === 0 || numero === 1){
        return 1;
    }else{
        return numero * cacularFactorial (numero -1 );
    }
 }

 let numero = 12;
 let resultado = cacularFactorial(numero);
 console.log(`el factorial de ${numero} es ${resultado}`);*/

 /*function convertirDolaresAReales(dolares){
    var cotizacionDolar = 4.80;
    var reales = dolares * cotizacionDolar;
    return reales;
 }
 let valorEnDolar = 50;
 let valorEnReales = convertirDolaresAReales(valorEnDolar);
 console.log(`${valorEnDolar} dolares son ${valorEnReales} reales`);*/

 /*function calcularAreaYPerimetroRectangular(altura, anchura){
    var area = altura * anchura;
    var perimetro = 2 * (altura + anchura);
    console.log("area: " +area);
    console.log("perimetro: " + perimetro);
 }

 let altura = 3;
 let anchura = 5;
 calcularAreaYPerimetroRectangular(altura , anchura);*/

 /*function calcularAreaYPerimetroCircular(radio){
    var pi = 3.14;
    var area = pi * radio * radio;
    var perimetro = 2 * pi * radio
    console.log("area: "+ area);
    console.log("perimetro: " + perimetro);
 }

 let radio = 4;
 calcularAreaYPerimetroCircular(radio);*/

 /*function mostrarTablaDeMultiplicar(numero){
    for (var i = 1; i<=10; i++){
        var resultado = numero * i;
        console.log(numero + "x" + i + "=" + resultado);
    }
 }

let numero=5;
mostrarTablaDeMultiplicar(numero);*/

/*let listaGenerica = [];*/
/* let lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

lenguagesDeProgramacion.push('Java', 'Ruby', 'GoLang');

function mostrarLenguagesSeparadamente() {
  for (let i = 0; i < lenguagesDeProgramacion.length; i++) {
    console.log(lenguagesDeProgramacion[i]);
  }
}

mostrarLenguagesSeparadamente();*/

/*function calcularMedia (lista){
    let suma = 0;
    for (let i= 0; i< lista.length; i++){
        suma += lista[i];
    }
    return suma / lista.length;
}

let numeros = [10, 20 , 30, 40, 50];
let media = calcularMedia(numeros);
console.log('media: ', media);*/
