// Una persona desea ahorrar dinero semanalmente para comprar un artículo y quiere saber cuántas semanas tardará en alcanzar o superar su meta de ahorro, además de cuánto dinero le sobrará al final.
// Desarrolle un programa en JavaScript (usando readline) que solicite al usuario el monto de la meta de ahorro y la cantidad fija de dinero que ahorrará cada semana.
// Utilizando una función y la estructura while, el programa deberá:
// Solicitar el monto total de la meta de ahorro (en dólares).
// Solicitar el monto que se ahorrará cada semana (en dólares).
// Mostrar el número de semana y el dinero total acumulado después de cada aporte semanal.
// Repetir el proceso mientras el dinero acumulado sea menor que la meta establecida.
// Mostrar el total de semanas que tardó en alcanzar la meta.
// Indicar el monto total ahorrado y cuánto dinero sobró por encima de la meta (si aplica).

import readline from "node:readline";

const ahorraras = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const Calcular_Ahorro = (total, semana) => {
    let CadaSemana = 0; 
    let totalmeta = total;
    let SumaTotal= 0; 

    while (SumaTotal < totalmeta) {

        CadaSemana ++;
        SumaTotal += semana
        console.log(`Semana: ${CadaSemana}, dinero acumulado despues de cada aporte semanal: ${SumaTotal}`);
    }
    console.log(`En alcanzar esa meta tardo: ${CadaSemana}`);
    console.log(`Este es el total ahorrado ${SumaTotal} y este el dinero que se paso ${SumaTotal - totalmeta}`);
    ahorraras.close();
}

ahorraras.question(`¿Cual es su meta total de ahorro?`, (total) =>{
    total = Number(total);

    ahorraras.question(`¿Cual es la meta que ahorrara cada semana`, (semana)=> {
        semana = Number(semana);
        Calcular_Ahorro(total,semana);
    });
});