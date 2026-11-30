// 5. Consumo de batería de una computadora portátil
// Una persona desea conocer cuánto tiempo puede utilizar su computadora portátil según el porcentaje de batería 
// disponible y el consumo que realiza por cada hora de uso.
// Desarrolle un programa en JavaScript que solicite al usuario el porcentaje de batería inicial y el porcentaje de
//  batería que consume la computadora por cada hora.
// Utilizando una función y la estructura while, el programa deberá:
// Solicitar el porcentaje de batería disponible.
// Solicitar el porcentaje de batería consumido por cada hora de uso.
// Mostrar la hora de uso y el porcentaje de batería restante después de cada hora.
// Repetir el proceso mientras exista batería suficiente para completar otra hora.
// Mostrar el total de horas que la computadora pudo funcionar.
// Indicar el porcentaje de batería restante al finalizar.

import readline from "node:readline"

const ola=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})


const calculo=(inicial,xhora)=>{
    let horas=0
    let bateriaSobra=inicial

    while(bateriaSobra >= xhora){

    horas++
    bateriaSobra -=xhora

    console.log(`Hora de uso ${horas}, bateria restante : ${bateriaSobra}%`)
    }

    console.log(`Total de horas utizadas : ${horas}`)
    console.log(`Bateria restante : ${bateriaSobra}`)
    ola.close()
    return;

}



ola.question("Ingrese el porcentaje de bateria inicial : ",(inicial)=>{

    inicial=Number(inicial)

    ola.question("Ingrese el porcentaje que gasta su computadora por hora : ",(xhora)=>{

        xhora=Number(xhora)
        calculo(inicial,xhora)

    })
})