//Ejercicio 1
/*
let puntuacion = 85;

if (puntuacion>90) {
    alert("A");
} else if (puntuacion > 80) {
    alert("B");
} else if (puntuacion > 70) {
    alert("C");
} else if (puntuacion > 60) {
    alert("D");
} else {
    alert("F");
}
*/

//Ejercicio 2
/*
let diaSemana = Math.round((Math.random()*6)+1);
if(diaSemana < 6) {
    alert("Dia laboral");
} else if (diaSemana <= 7) {
    alert("Fin de semana");
} else {
    alert("Dia no valido");
}
*/

//Ejercicio 3

const colorLuz = "amarillo";
let txt = String()
if(colorLuz == "rojo") {
    txt = "Detenerse";
} else if (colorLuz == "amarillo") {
    txt = "Precaucion";
} else if (colorLuz == "verde") {
    txt = "Avanzar";
}
alert(txt);