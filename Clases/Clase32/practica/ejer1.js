let entradasUnit = 0;
let costo = 5;
let total = 0; 

while (entradasUnit <= 20) {
    total += costo; 
    
    console.log(`Entrada ${entradasUnit} vendida, total acumulado: $${total}`);
    
    entradasUnit++; 
}


console.log(`Total recaudado al finalizar las ventas: $${total}`);

if (total >= 100) {
    console.log("Meta de recaudación alcanzada");
}