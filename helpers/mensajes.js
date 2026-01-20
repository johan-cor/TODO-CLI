const { resolve } = require("path");

colors = require("colors");


const mostrarMenu = () => {


    return new Promise((resolve, reject)=>{

        console.clear();
        console.log("========================".green);
        console.log("Seleccione una opción".green);
        console.log("========================\n".green);
        
        console.log(`${'1.'.green} Crear tarea`);
        console.log(`${'2.'.green} Listar tareas`);
        console.log(`${'3.'.green} Listar tareas completadas`);
        console.log(`${'4.'.green} Listar tareas pendientes`);
        console.log(`${'5.'.green} Completar tarea`);
        console.log(`${'6.'.green} Borrar tarea`);
        console.log(`${'0.'.green} Salir\n`);
    
    
        const readline = require("readline");
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    
        rl.question("Seleccione una opción: ", (opt) => {
            // console.log({opt});
            rl.close();
            resolve(opt);
        })
    })
}


const pausa = () => {

    return new Promise((resolve, reject)=>{

        const readline = require("readline");
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    
        rl.question("\nPresione Enter para continuar\n", (opt) => {
            // console.log({opt});
            rl.close();
            resolve(opt);
        })
    })
}




module.exports = {
    mostrarMenu,
    pausa
}
