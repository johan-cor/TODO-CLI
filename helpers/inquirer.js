const inquirer = require("inquirer");
const colors = require("colors");



const menuOpt = [
    {
        type: "list",
        name: "opt",
        message: "Seleccione una opción: ",
        choices: [
            { name: `${"1".green}. Crear tarea`, value: "1" },
            { name: `${"2".green}. Listar tareas`, value: "2" },
            { name: `${"3".green}. Listar tareas completadas`, value: "3" },
            { name: `${"4".green}. Listar tareas pendientes`, value: "4" },
            { name: `${"5".green}. Completar tarea`, value: "5" },
            { name: `${"6".green}. Borrar tarea`, value: "6" },
            { name: `${"0".green}. Salir`, value: "0" },
        ]
    }
]


const inquirerMenu = async () => {


    console.clear();
    console.log("========================".green);
    console.log("Seleccione una opción".white);
    console.log("========================\n".green);

    const opt = await inquirer.prompt(menuOpt);
    return opt;

}


const pausa = async () => {
    const pausaOpt = [
        {
            type: "input",
            name: "pausa",
            message: `Presione ${"enter".green} para continuar`
        }
    ]

    console.log("\n");
    await inquirer.prompt(pausaOpt);

}


const leerInput = async (message) => {
    const inputOpt = [
        {
            type: "input",
            name: "desc",
            message,
            validate(value) {
                if (value.length === 0) {
                    return "Por favor ingrese un valor";
                }
                return true;
            }
        }
    ]

    console.log("\n");
    const { desc } = await inquirer.prompt(inputOpt);
    return desc;

}


const ListadoTareasBorrar = async (tareas = []) => {
    const choices = tareas.map((tarea, i) => {
        const idx = `${i + 1}`.green;
        return {
            value: tarea.id,
            name: `${idx}. ${tarea.desc}`
        }
    })

    choices.unshift({
        value: "0",
        name: "0. Cancelar"
    })

    const opt = await inquirer.prompt([
        {
            type: "list",
            name: "id",
            message: "Borrar tarea: ",
            choices
        }
    ])
    return opt.id;
}


const confirmar  =  async (message) => {
    const confirmarOpt = [
        {
            type: "confirm",
            name: "confirmar",
            message
        }
    ]
    console.log("\n");
    const { confirmar } = await inquirer.prompt(confirmarOpt);
    return confirmar;
}


const nostrasListadoChecklist = async (tareas = []) => {
    const choices = tareas.map((tarea, i) => {
        const idx = `${i + 1}`.green;
        return {
            value: tarea.id,
            name: `${idx}. ${tarea.desc}`,
            checked: (tarea.completadoEn) ? true : false
        }
    })

    choices.unshift({
        value: "0",
        name: "0. Cancelar"
    })

    const opt = await inquirer.prompt([
        {
            type: "checkbox",
            name: "ids",
            message: "Seleccione las tareas: ",
            choices
        }
    ])
    return opt.ids;
}


module.exports = {
    inquirerMenu,
    pausa,
    leerInput,
    ListadoTareasBorrar,
    confirmar,
    nostrasListadoChecklist
}