//Ejercicio 1
/*
//Alerta que dice Hola mundo al abrir la pagina
alert("Hola Mundo!");
//Alerta que aparece despues de cerrar la primera alerta
alert("Soy el primer script");
*/

//Ejercicio 2
/*
let mensaje =  "Hola mundo!\nQué facil es incluir 'comillas simples'\ny \"comillas dobles\"";
alert(mensaje);
*/

//Ejercicio 3
/*
let meses = ["Enero", "Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
for(let i = 0; i < 12; i++) {
    alert(meses[i])
}
*/

//Ejercicio 4
/*
var valores = [true, 5, false, "hola","adios", 2];
if(valores[3].length > valores[4].length) {
    alert(valores[3])
} else {
    alert(valores[4])
}

alert(valores[0] || valores[2])
alert(valores[0] && valores[2])


alert(valores[1]+= valores[5])
alert(valores[1]-= valores[5])
alert(valores[1]*= valores[5])
alert(valores[1]/= valores[5])
alert(valores[1]%= valores[5])
*/

//Ejercicio 5
/*
var numero1 = 5;
var numero2 = 8;
if(numero1 < numero2) {
alert("numero1 no es mayor que numero2");
}
if(numero2 > 0) {
alert("numero2 es positivo");
}
if(numero1 < 0 || numero1 != 0) {
alert("numero1 es negativo o distinto de cero");
}
if(numero1+1 < numero2) {
alert("Incrementar en 1 unidad el valor de numero1 no lo hace mayor o igual que numero2");
}
*/

//Ejercicio6
/*
var letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N','J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];
//1
let dni = prompt("Introduce el numero del dni");
let dniLetra = prompt("Introduce la letra del DNI");
//2
if(dni >99999999 || dni < 0) {
    alert("El numero proporcionado no es valido");
} else {
    //3
    let letra = letras[dni%23];
    //4
    if (letra != dniLetra) {
        alert("La letra indicada no es correcta");
    } else {
        alert("Son correctos");
    }
}
*/

//Ejercicio 7
/*
let num = prompt("Introduce un numero");
let count = num;
for(let i = num-1;i>0;i--) {
    count*=i;
}
alert(count);
*/

//Ejercicio 8
/*
function paridad(num) {
    if (num%2==0) {
        return "Par";
    } else {
        return "Impar";
    }
}

alert(paridad(3));
*/

//Ejercicio 9
/*
function stringInfo(str) {
    if(str.toLowerCase() == str) {
        return "Solo minusculas";
    } else if (str.toUpperCase() == str) {
        return "Solo mayusculas";
    } else {
        return "Mixto";
    }
}

alert(stringInfo("ding"));
*/
//Ejercicio 10
function palindrome(str) {
    let ln = str.length;
    if(ln%1==0) {
        let finalstr = str.substring(ln/2);
        alert(finalstr);
    }
}

palindrome("diid")