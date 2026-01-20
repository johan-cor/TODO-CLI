const colors = require("colors");
const { inquirerMenu, pausa, leerInput, ListadoTareasBorrar, confirmar, nostrasListadoChecklist } = require("./helpers/inquirer");
const Tareas = require("./models/tareas");
const { guardarDB, leerDB } = require("./helpers/guardarArchivo");

const main = async () => {
    console.clear();

    let opt = "";
    const tareas = new Tareas();

    const tareasDB = leerDB();
    if (tareasDB) {
        tareas.cargarTareasFromArray(tareasDB);
    }

    do {
        //Imprimir menu
        opt = await inquirerMenu();

        switch (opt.opt) {
            case "1":
                //crear tarea
                const desc = await leerInput("Descripción: ");
                tareas.crearTarea(desc);
                break;

            case "2":
                //listar tareas
                tareas.ListadoCompleto();
                break;

            case "3":
                //listar tareas completadas
                tareas.ListarTareasCompletadas(true);
                break;

            case "4":
                //listar tareas pendientes
                tareas.ListarTareasCompletadas(false);
                break;

            case "5":
                //completar tarea
                const ids = await nostrasListadoChecklist(tareas.listadoArr);
                const confir = await confirmar("¿Está seguro?");
                if (confir) {
                    tareas.toggleCompletadas(ids);
                    console.log("Tarea completada correctamente\n");
                }
                break;

            case "6":
                //borrar tarea
                const id = await ListadoTareasBorrar(tareas.listadoArr);
                const ok = await confirmar("¿Está seguro?");
                if (ok) {
                    tareas.borrarTarea(id);
                    console.log("Tarea borrada correctamente\n");
                }
                break;
        }

        guardarDB(tareas.listadoArr);
        await pausa();

    } while (opt.opt !== "0");

}

main();
