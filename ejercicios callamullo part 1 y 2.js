let masc = [
"juan","pedro","diego","carlos","lucas","martin","pablo","nicolas","franco","tomas",
"agustin","mateo","benjamin","facundo","lautaro","maximiliano","gonzalo","ezequiel","leandro","federico",
"rodrigo","andres","mariano","sebastian","alejandro","jorge","ricardo","oscar","raul","sergio",
"gabriel","daniel","emiliano","adrian","hugo","ramiro","bruno","ignacio","santiago","enzo",
"thiago","valentin","axel","joaquin","julian","bautista","damian","cristian","alberto","fernando",
"hector","luis","manuel","carlos","juan","pedro","diego","lucas","martin","pablo",
"nicolas","franco","tomas","agustin","mateo","benjamin","facundo","lautaro","maximiliano","gonzalo",
"ezequiel","leandro","federico","rodrigo","andres","mariano","sebastian","alejandro","jorge","ricardo",
"oscar","raul","sergio","gabriel","daniel","emiliano","adrian","hugo","ramiro","bruno"];

let fem = [
"ana","maria","lucia","sofia","martina","valentina","camila","julieta","carla","paula",
"florencia","daniela","laura","romina","cecilia","veronica","silvia","patricia","gabriela","andrea",
"natalia","carolina","alejandra","lorena","marina","noelia","yesica","melina","tamara","daiana",
"brenda","milagros","rocio","micaela","agustina","candela","abril","lourdes","bianca","malena",
"jazmin","victoria","eliana","soledad","karina","susana","monica","adriana","claudia","beatriz",
"ana","maria","lucia","sofia","martina","valentina","camila","julieta","carla","paula",
"florencia","daniela","laura","romina","cecilia","veronica","silvia","patricia","gabriela","andrea",
"natalia","carolina","alejandra","lorena","marina","noelia","yesica","melina","tamara","daiana",
"brenda","milagros","rocio","micaela","agustina","candela","abril","lourdes","bianca","malena"];

let uni = ["alex","quimey","dani","toni","cris","nico","lu","fran","robin","andy"];


// a) corregir nombre
function corregir(n) {

    // recorro nombres masculinos
    for (let i = 0; i < masc.length; i++) {
        if (masc[i] == n) {
            return masc[i]; // si lo encuentra lo devuelve
        }
    }

    // recorro nombres femeninos
    for (let i = 0; i < fem.length; i++) {
        if (fem[i] == n) {
            return fem[i];
        }
    }

    return n; // si no encuentra devuelve lo mismo
}


// b) articulo usando corregir
function articulo(n) {

    let nombre = corregir(n); // primero corrige

    // busca si esta en masculinos
    for (let i = 0; i < masc.length; i++) {
        if (masc[i] == nombre) {
            return "El " + nombre;
        }
    }

    // si no esta en masculinos es femenino
    return "La " + nombre;
}


// c) unisex
function esUni(n) {

    // recorre lista unisex
    for (let i = 0; i < uni.length; i++) {
        if (uni[i] == n) {
            return true;
        }
    }

    return false;
}


// random impar
function impar(min, max) {

    let num = 0;

    // repite hasta que sea impar
    while (num % 2 == 0) {
        num = Math.floor(Math.random() * (max - min) + min);
    }

    return num;
}


// vector sin repetir
function sinRepetir(cant) {

    let arr = [];

    // sigue hasta tener la cantidad
    while (arr.length < cant) {

        let num = Math.floor(Math.random() * 20);

        let repite = false;

        // recorre el array para ver si se repite
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] == num) {
                repite = true;
            }
        }

        // si no se repite lo agrega
        if (repite == false) {
            arr[arr.length] = num;
        }
    }

    return arr;
}




//        parte dossss2




// numero random del 1 a 12
function numMes() {
    return Math.floor(Math.random() * 12) + 1;
}


// redondear numero
function redondear(n) {
    return Math.round(n);
}


// devuelve mes
function mes(n) {

    if (n == 1) return "enero";
    if (n == 2) return "febrero";
    if (n == 3) return "marzo";
    if (n == 4) return "abril";
    if (n == 5) return "mayo";
    if (n == 6) return "junio";
    if (n == 7) return "julio";
    if (n == 8) return "agosto";
    if (n == 9) return "septiembre";
    if (n == 10) return "octubre";
    if (n == 11) return "noviembre";
    if (n == 12) return "diciembre";
}


// frases de suerte tipo galletita china
function suerte(n) {

    if (n == 1) return "Vas a tener suerte";
    if (n == 2) return "Algo bueno pasa";
    if (n == 3) return "Cuidado";
    if (n == 4) return "Conoces a alguien";
    if (n == 5) return "Buenas noticias";
    if (n == 6) return "Cambio";
    if (n == 7) return "Dia complicado";
    if (n == 8) return "Todo mejora";
    if (n == 9) return "Viaje";
    if (n == 10) return "Exito";
    if (n == 11) return "Algo raro";
    if (n == 12) return "Dia normal";
}


// los signos
function signo(n) {

    if (n == 1) return "capricornio";
    if (n == 2) return "acuario";
    if (n == 3) return "piscis";
    if (n == 4) return "aries";
    if (n == 5) return "tauro";
    if (n == 6) return "geminis";
    if (n == 7) return "cancer";
    if (n == 8) return "leo";
    if (n == 9) return "virgo";
    if (n == 10) return "libra";
    if (n == 11) return "escorpio";
    if (n == 12) return "sagitario";
}


// juego final
function juego() {

    let n = numMes(); // numero random

    let m = mes(n); // mes
    let s = suerte(n); // frase
    let z = signo(n); // signo

    return "Hola " + z + ", tu horoscopo para " + m + " es " + s;
}