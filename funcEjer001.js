/*1. Dado un array de temperaturas registradas durante una semana, 
encuentra la temperatura máxima y mínima.*/

function promCalif(calificaciones) //Se crea la función
{
    let suma = 0; //Se inicializa la variable suma
    for(let i = 0; i<calificaciones.length; i++)//se hace el ciclo for, donde recorre el arreglo(calificaciones)
    {
        suma += calificaciones[i];   //se hace la sumatoria de cada calificación     
    }
    let prom = suma/calificaciones.length; //se calcula el promedio
    return prom.toFixed(2); //retorna el promedio redondeado a dos cifras.
}

let calificaciones = [3.4, 4.2, 3.8, 3.6, 5, 4.2, 2.4, 3.1, 4.2,3.8] //se ingresa los parámetros a la variable calificaciones
console.log("El promedio de las calificaciones es: "+ promCalif(calificaciones)) //Se imprime el resultado

/*2. Dado un array de temperaturas registradas durante una semana, 
encuentra la temperatura máxima y mínima.*/

function tempReg(temperatura)
{
    // Inicializamos las variables con el primer elemento del array
    let max = temperatura[0];
    let min = temperatura[0];

    for (let i = 1; i < temperatura.length; i++)
    {
        let temp = temperatura[i];
    
        // Buscamos la temperatura máxima
        if (temp > max) 
        {
            max = temp;
        }
    
        // Buscamos la temperatura mínima
        if (temp < min) 
        {
            min = temp;
        }
    }
    console.log("La máxima temperatura registrada es: " + max + " grados.")
    console.log("La mínima temperatura registrada es: " + min + " grados.")
}
let temperatura = [3.3, 4.3, 8.3, 2.4, 3.7, 2.3, 5.3];
(tempReg(temperatura))

//3. Tienes un array con los colores favoritos de estudiantes.
// Cuenta cuántas veces aparece cada color.

function favColor(colors)
{
    let verde = 0;
    let azul = 0;
    let rojo = 0;
    for (let i = 0; i<colors.length; i++)
    {
        if(colors[i]==="verde")
        {
            verde++;
        }
        else 
            if(colors[i]==="rojo")
            {   
                rojo++;
            }
            else
            {
                azul++;5
            }
    }
    console.log("El número favorito de colores es: " + verde + " verde, " + azul + " azul " + rojo + " rojo.")
}

let colors = ["verde", "azul", "rojo","verde", "azul", "verde","azul", "azul", "verde","verde", "azul", "rojo"]
favColor(colors)

//4. Dado un array de ventas mensuales de una tienda, encuentra cuántas 
// ventas están por encima del promedio.

function ventaMensual(ventas)
{
    let sumaVentas = 0;
    cont = 0;

    for(let i=0; i<ventas.length; i++)
    {
        sumaVentas += ventas[i];          
    }
    let promedio = sumaVentas/ventas.length
    console.log("El promedio de ventas fue de: " + promedio)

    for (let i=0; i<ventas.length; i++)
    {
        if(ventas[i]>promedio)
        {
            cont++;
        }
    }
    console.log("El número de ventas por encima del promedio fueron: " + cont)
}

let ventas = [12500, 16000, 13500, 14500, 17000, 11000, 15000, 16500, 13000, 14000]
ventaMensual(ventas)

//5 Tienes un array con las edades de un grupo de personas.
// Calcula la mediana (valor central cuando los datos están ordenados).

function edadPersonas(edades)
{
    let edadesNew = edades.sort();
    if(edadesNew.length % 2 == 0)
    {
        for(let i = 0; i<edadesNew.length/2; i++)
        {
            mediana = (edadesNew[i]+edadesNew[i+1])/2
        }                    
    }
    else
    {
        for(let i = 0; i<(edadesNew.length+1)/2; i++)
        {
            mediana = (edadesNew[i])
        } 
    }
    console.log(mediana)
}

let edades=[35, 25, 28, 18, 17, 38, 42, 25, 23,30]
edadPersonas(edades)

console.log("Gracias por su atención.")