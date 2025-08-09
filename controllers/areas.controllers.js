import {connectiondb} from "../database/connection.js"
import {query_mostrar_areas} from "../utils/queries/areas.js"





export let mostrar_areas = async (req, res) => {
    // console.log("Accediendo a la ruta /areas");

    try {
        let [data] = await connectiondb.query(query_mostrar_areas);

        // console.log("Estas son las areas: " + JSON.stringify(data));
        res.status(200).json({
            mensaje: "Se han obtenido las areas exitosamente",
            areas: data
        });

    } catch (error) {
        console.error("No se pudieron obtener las areas: " + error);
        res.status(404).json({
            mensaje: "No se pudieron obtener las areas",
            error: error
        });
    }
};


