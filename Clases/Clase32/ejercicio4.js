// 3- Una persona desea comprar una computadora. 
// El programa debe solicitar la meta de ahorro y el monto que ahorrará diariamente.
//  Mediante una función, calculará cuántos días necesita para alcanzar su objetivo.

import readline from "node:readline"

const compra=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})


const calculoAhorro=(ahorro,diario)=>{

    let dia=0
    let ahorrodiario=0

    while(ahorrodiario<ahorro){
        dia++
        ahorrodiario+=diario

    }
    
    console.log(`Dias necesarios para llegar a la meta de ahorro son : ${dia}`)

    compra.close()
    return;
    
}


compra.question("Ingrese la meta de ahorro  : ",(ahorro)=>{


    ahorro=Number(ahorro)

    compra.question("Ingrese la cantidad que ahorrara diariamente : ",(diario)=>{
        diario=Number(diario)
        calculoAhorro(ahorro,diario)
    })

    
})