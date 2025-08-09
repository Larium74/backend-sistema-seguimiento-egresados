import {connectiondb} from "../database/connection.js"
import {query_actuailzar_programa_academico, query_crear_programa_academico, query_eliminar_programa_academico, query_mostrar_egresados_pa, query_mostrar_programa_academico, query_mostrar_programas_academicos, query_mostrar_tecnicos_activos, query_mostrar_tecnologo_activos, query_mostrarPA_recientes} from "../utils/queries/programas_academicos.js"


export let registrar_programa_academico = async (req, res) => {
    console.log("Accediendo a la ruta /registrar-programa-academico");

    const { Ficha_caracterizacion_PA, Nombre_PA, Descripcion_PA, Duracion_meses_PA, ID_Nivel_academico_PA, Modalidad_PA, Fecha_creacion_PA, ID_Estado_PA, ID_Area_conocimiento_PA } = req.body;
    const campos_tabla_programas_academicos = [Ficha_caracterizacion_PA, Nombre_PA, Descripcion_PA, Duracion_meses_PA, ID_Nivel_academico_PA, Modalidad_PA, Fecha_creacion_PA, ID_Estado_PA, ID_Area_conocimiento_PA];



    try {
        let estado = await connectiondb.query(query_crear_programa_academico, campos_tabla_programas_academicos)

        console.log("Se ha creado el programa académico exitosamente", estado);
        res.json({ mensaje: "Programa académico creado exitosamente" });
    } catch (error) {
        console.error("No se pudo registrar el programa académico con id " + Ficha_caracterizacion_PA + " error: " + error);
        res.status(500).json({ mensaje: "Error al crear el programa académico", error });
    }
}

export let mostrar_programas_academicos = async (req, res) => {
    // console.log ("Accediendo a laruta /programas-academicos")

    try {

        let [data] = await connectiondb.query(query_mostrar_programas_academicos);

        // console.log ("Estos son los programas académcios "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido los programas académicos exitosamente",
            programas_academicos: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener los programas académicos "+error)
        res.status (404).json ({
            mensaje: "No se pudieron obtener los programas académicos",
            error: error
        })
    }
}



export let mostrar_programa_academico = async (req, res) => {
    console.log ("Accediendo a la ruta /programa-academico/:id")
    const {id} = req.params
    const capmos_tabla_programa_academico = [id]

    try {

        let [data] = await connectiondb.query(query_mostrar_programa_academico, capmos_tabla_programa_academico);

            console.log ("Se pudo obtener al programa académico con id "+id+" y es: "+JSON.stringify (data))

            res.status (200).json ({
                mensaje: "Se pudo obtener el programa académico exitosamente",
                programa_academico: data
            })
        

    }
    catch (error) {
        console.error ("No se pudo buscar al programa académico con id "+id+" error: "+error)
        res.status (404).json ({
            mensaje: "No se pudo obtener el programa académico",
            error: error
        })

    }
}



export let actualizar_programa_academico = (req, res) => {
    console.log ("Accediendo a la rua /actualizar-programa-academico")
    const {id} = req.params
    const { Ficha_caracterizacion_PA, Nombre_PA, Descripcion_PA, Duracion_meses_PA, ID_Nivel_academico_PA, Modalidad_PA, Fecha_creacion_PA, ID_Estado_PA, ID_Area_conocimiento_PA } = req.body 
    const campos_tabla_programas_academicos = [Ficha_caracterizacion_PA, Nombre_PA, Descripcion_PA, Duracion_meses_PA, ID_Nivel_academico_PA, Modalidad_PA, Fecha_creacion_PA, ID_Estado_PA, ID_Area_conocimiento_PA, IDBKeyRange];

    try {
        let estado = connectiondb.query (query_actuailzar_programa_academico, campos_tabla_programas_academicos)

        console.log ("Se ha actualizado el programa académico exitosamente "+estado)


    }
    catch (error) {
        console.error ("No se ha podido actualizar el programa académico "+error)
    }

}


export let eliminar_programa_academico = async (req, res) => {
    console.log ("Accediendo a la ruta /eliminar-programa-academico")

    const {id} = req.params
    const campos_tabla_programa_academico = [id]

    try {
        let estado = await connectiondb.query (query_eliminar_programa_academico, campos_tabla_programa_academico)
        console.log ("El programa académico ha sido eliminado exitosamente"+ estado)

    }
    catch (error) {
        console.error ("No se pudo eliminar el programa académico con id "+id+" error: "+error)
    }
}


export let mostrar_tecnicos_activos = async (req, res) => {
    console.log ("Entro acaaaaaaaa")

    try {
        let [data] = await connectiondb.query (query_mostrar_tecnicos_activos)
        console.log ("Estos son los técnicos activos "+JSON.stringify (data))

        res.status (200).json ({
            mensaje: "Se han obtenido los técnicos activos exitosmaente",
            tecnicos_activos: data
        })

    }
    catch (error) {
        console.error ("No se pudieorn obtener los ténciso activos")
    }
}

// export let mostrar_tecnicos_inactivos = async (req, res) => {
//     console.log ("Accediendo a la ruta /tecnios-inactivos")

//     try {
//         let [data] = await connectiondb.query (query_mostrar_tecnicos_inactivos)

//         console.log ("Estos son los técnicos inactivos "+JSON.stringify (data))

//         res.status (200).json ({
//             mensaje: "Se han obtenido los técnios inactivos exitosmaente",
//             tecnicos_inactivos: data
//         })

//     }
//     catch (error) {
//         console.error ("No se pudieron obtener los técnicos inactivos. Error: "+error)
//     }
// }

export let mostrar_tecnologos_activos = async (req, res) => {
    console.log("Accediendo a la ruta /tecnologos-activos");

    try {
        let [data] = await connectiondb.query(query_mostrar_tecnologo_activos);

        console.log("Estos son los tecnólogos activos: " + JSON.stringify(data));

        res.status(200).json({
            mensaje: "Se han obtenido los tecnólogos de manera exitosa",
            tecnologos_activos: data
        });
    } catch (error) {
        console.error("No se pudieron obtener los tecnólogos activos: " + error);
        res.status(500).json({
            mensaje: "Hubo un error al obtener los tecnólogos activos",
            error: error.message
        });
    }
};

// export let mostrar_tecnologos_inactivos = async (req, res) => {
//     console.log("Accediendo a la ruta /tecnologos-inactivos");

//     try {
//         let [data] = await connectiondb.query(query_mostrar_tecnologo_inactivos);

//         console.log("Estos son los tecnólogos inactivos: " + JSON.stringify(data));
//         res.status(200).json({
//             mensaje: "Se han obtenido los tecnólogos de manera exitosa",
//             tecnologos_inactivos: data
//         });
//     } catch (error) {
//         console.error("No se pudieron obtener los tecnólogos inactivos: " + error);
//         res.status(500).json({
//             mensaje: "Hubo un error al obtener los tecnólogos inactivos",
//             error: error.message
//         });
//     }
// };


export let mostrar_programas_academicos_recientes = async (req, res) => {
    // console.log ("Accediendo a la ruta /pa-recientes")

    try {
        let [data] = await connectiondb.query (query_mostrarPA_recientes)
        
        console.log ("Estos son los programas académicos recientes "+JSON.stringify (data))

        res.status (200).json ({
            mensaje: "Se han obtenido lso programas académicos exitosmaente",
            pa_recientes: data
        })

    }
    catch (error) {
        console.error ("No se pudieorn obtener los programas académicos "+error)
    }
}


export let mostrar_egresados_programa_academico = async (req, res) => {
    console.log ("Accediendo a la ruta /egresados-pa")
    const {id_programa_academico} = req.params
    

    try {
        let [data] = await connectiondb.query (query_mostrar_egresados_pa, [id_programa_academico])

        console.log ("Estos son los egresados del programa académico N. "+id_programa_academico+": "+JSON.stringify (data))

        res.status (200).json ({
            mensaje: "Se han obtenido los egresados de manera exitosa",
            egresados_programa_academico: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener los egresados "+error)

        res.status (404).json ({
            mensaje: "Erro al obtener los egresados del programa académico",
            error: error
        })
    }
}