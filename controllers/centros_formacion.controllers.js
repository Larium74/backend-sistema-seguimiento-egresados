import {connectiondb} from "../database/connection.js"
import {query_crear_centro_formacion, query_mostrar_centros_formacion, query_mostrar_centro_formacion, query_actualizar_centro_formacion, query_eliminar_centro_formacion} from "../utils/queries/centros_formacion.js"


export let registrar_centro_formacion = async (req, res) => {
    console.log("Accediendo a la ruta /registrar-centro-formacion");

    const { Codigo_CF, Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF } = req.body;
    const campos_tabla_centros_formacion = [Codigo_CF, Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF];

    try {
        let estado = await connectiondb.query(query_crear_centro_formacion, campos_tabla_centros_formacion);

        console.log("Se ha creado el centro de formación exitosamente", estado);
        res.json({ mensaje: "Centro de formación creado exitosamente" });
    } catch (error) {
        console.error("No se pudo registrar el centro de formación con código " + Codigo_CF + " error: " + error);
        res.status(500).json({ mensaje: "Error al crear el centro de formación", error });
    }
};



export let mostrar_centros_formacion = async (req, res) => {
    // console.log("Accediendo a la ruta /centros-formacion");

    try {
        let [data] = await connectiondb.query(query_mostrar_centros_formacion);

        // console.log("Estos son los centros de formación: " + JSON.stringify(data));
        res.status(200).json({
            mensaje: "Se han obtenido los centros de formación exitosamente",
            centros_formacion: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los centros de formación: " + error);
        res.status(404).json({
            mensaje: "No se pudieron obtener los centros de formación",
            error: error
        });
    }
};



export let mostrar_centro_formacion = async (req, res) => {
    // console.log("Accediendo a la ruta /centros-formacion/:Id");

    try {
        const {id} = req.params
        const capmo_tabla_centro_formacion = [id]
        let [data] = await connectiondb.query(query_mostrar_centro_formacion, capmo_tabla_centro_formacion);

        console.log("Este es el centros de formación: " + JSON.stringify(data));
        res.status(200).json({
            mensaje: "Se ha obtenido el centro de formación exitosamente",
            centros_formacion: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los centros de formación: " + error);
        res.status(404).json({
            mensaje: "No se pudieron obtener los centros de formación",
            error: error
        });
    }
};





export let actualizar_centro_formacion = (req, res) => {
    console.log("Accediendo a la ruta /actualizar-centro-formacion");
    
    const { Codigo_CF } = req.params;
    const { Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF } = req.body;
    const campos_tabla_centros_formacion = [Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF, Codigo_CF];
    
    try {
        let estado = connectiondb.query(query_actualizar_centro_formacion, campos_tabla_centros_formacion);

        console.log("Se ha actualizado el centro de formación exitosamente", estado);
        res.json({ mensaje: "Centro de formación actualizado exitosamente" });
    } catch (error) {
        console.error("No se ha podido actualizar el centro de formación", error);
        res.status(500).json({ mensaje: "Error al actualizar el centro de formación", error });
    }
};





export let eliminar_centro_formacion = async (req, res) => {
    console.log("Accediendo a la ruta /eliminar-centro-formacion");

    const { id } = req.params;
    const campos_tabla_centros_formacion = [id];

    try {
        let estado = await connectiondb.query(query_eliminar_centro_formacion, campos_tabla_centros_formacion);
        console.log("El centro de formación ha sido eliminado exitosamente", estado);
        res.json({ mensaje: "Centro de formación eliminado exitosamente" });
    } catch (error) {
        console.error("No se pudo eliminar el centro de formación con código " + Codigo_CF + " error: " + error);
        res.status(500).json({ mensaje: "Error al eliminar el centro de formación", error });
    }
};