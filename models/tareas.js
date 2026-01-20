const Tarea = require("./tarea");


class Tareas {

    _listado = {};

    get listadoArr() {
        const listado = [];
        Object.keys(this._listado).forEach(key => {
            listado.push(this._listado[key]);
        });
        return listado;
    }

    constructor() {
        this._listado = {};
    }

    borrarTarea(id = "") {

        if (this._listado[id]) {
            delete this._listado[id];
        }
    }
    cargarTareasFromArray(tareas = []) {
        tareas.forEach(tarea => {
            this._listado[tarea.id] = tarea;
        });
    }

    crearTarea(des = "") {
        const tarea = new Tarea(des);
        this._listado[tarea.id] = tarea;
    }


    ListadoCompleto() {
        console.log("\n");
        console.log("====== LISTADO DE TAREAS ======");
        console.log("\n");
        this.listadoArr.map((tarea, i) => {
            let idx = "";
            let estado = "";
            if (tarea.completadoEn) {
                idx = `${i + 1}`.green;
                estado = "Completada".green;
            } else {
                idx = `${i + 1}`.red;
                estado = "Pendiente".red;
            }
            console.log(`${idx}. ${tarea.desc} :: ${estado}`);
        });

    }

    ListarTareasCompletadas(completadas = true) {

        if (completadas) {

            const tareasCompletadas = this.listadoArr.find(tarea => tarea.completadoEn !== null);
            if (!tareasCompletadas) {
                return console.log("\n No hay tareas completadas \n");
            }

            console.log("\n");
            console.log("====== LISTADO DE TAREAS COMPLETADAS ======");
            console.log("\n");
            this.listadoArr.map((tarea, i) => {
                let idx = "";
                let estado = "";
                if (tarea.completadoEn) {
                    idx = `${i + 1}`.green;
                    estado = `${tarea.completadoEn}`.green;
                    console.log(`${idx}. ${tarea.desc} :: ${estado}`);
                }
            });
        } else {
            const tareasPendientes = this.listadoArr.find(tarea => tarea.completadoEn === null);
            if (!tareasPendientes) {
                return console.log("\n No hay tareas pendientes \n");
            }
            console.log("\n");
            console.log("====== LISTADO DE TAREAS PENDIENTES ======");
            console.log("\n");
            this.listadoArr.map((tarea, i) => {
                let idx = "";
                let estado = "";
                if (!tarea.completadoEn) {
                    idx = `${i + 1}`.green;
                    estado = "Pendiente".red;
                    console.log(`${idx}. ${tarea.desc} :: ${estado}`);
                }
            });
        }
    }


    toggleCompletadas(ids = []) {
        ids.forEach(id => {
            const tarea = this._listado[id];
            if (!tarea.completadoEn) {
                tarea.completadoEn = new Date().toISOString();
            }
        });

        this.listadoArr.forEach(tarea => {
            if (!ids.includes(tarea.id)) {
                tarea.completadoEn = null;
            }
        });
    }

}


module.exports = Tareas;
