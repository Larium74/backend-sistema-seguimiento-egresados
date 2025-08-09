import { connectiondb } from "../database/connection.js";
import {
    query_obtenerId_cuenta,
    query_registro_formularioGoogle,
    query_obtenerId_formulario_google,
    query_obtenerId_cuenta_destinataria,
    query_registro_formulario_google_enviado,
    query_mostrar_formulariosG_recientes
} from "../utils/queries/formulariosGoogle.js";

export let registrar_googleForms = async (req, res) => {
    console.log("Accediendo a la ruta /registro-googleforms");
    const {emailU} = req.params
    const { emailTo, tituloGF, asuntoGF } = req.body;

    try {
        // Obtener el ID de la cuenta remitente
        let [results] = await connectiondb.query(query_obtenerId_cuenta, [emailU]);
        if (results.length === 0) {
            return res.status(404).json({ mensaje: "Cuenta no encontrada" });
        }
        let idCuenta = results[0].ID_Cuenta;
        console.log("El ID de la cuenta " + emailU + " es " + idCuenta);

        // Formatear la fecha y hora en formato YYYY-MM-DD HH:MM:SS
        const formattedDateTime = new Date().toISOString().slice(0, 19).replace('T', ' ');

        // Registrar el formulario de Google
        await connectiondb.query(query_registro_formularioGoogle, [tituloGF, asuntoGF, formattedDateTime, 1, idCuenta]);
        console.log("Formulario de Google registrado exitosamente");

        // Obtener el ID del formulario de Google registrado
        let [row] = await connectiondb.query(query_obtenerId_formulario_google);
        if (row.length === 0) {
            return res.status(500).json({ mensaje: "No se pudo obtener el ID del formulario de Google" });
        }
        let idGF = row[0].ID_Formulario_Google;

        // Obtener el ID de la cuenta destinataria
        let [data] = await connectiondb.query(query_obtenerId_cuenta_destinataria, [emailTo]);
        if (data.length === 0) {
            return res.status(404).json({ mensaje: "Cuenta destinataria no encontrada" });
        }
        let idCuenta_destinataria = data[0].ID_Cuenta;

        // Registrar el formulario de Google enviado
        await connectiondb.query(query_registro_formulario_google_enviado, [idGF, idCuenta_destinataria, formattedDateTime]);

        console.log("Todo ha sido registrado exitosamente");
        res.status(200).json({ mensaje: "Formulario de Google registrado y enviado exitosamente" });

    } catch (error) {
        console.error("Error durante el registro del formulario de Google: ", error);
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
};



export let mostrar_formulariosGoogle_recientes = async (req, res) => {
    console.log ("Accediendo a la ruta /formsg-recientes")

    const {emailU} = req.params

    try {
        let [data] = await connectiondb.query (query_mostrar_formulariosG_recientes, [emailU])

        console.log ("Estos son lso formularios recientes de la cuenta "+emailU+": "+JSON.stringify (data))

        res.status (200).json ({
            mensaje: "Se han obtenido los formularios de Google recientes de manera exitosa",
            formularios_google_recientes: data
        })
    }
    catch (error) {
        console.error ("No se pudieorn obtener los forularios de Google recientes de la cuenta:"+ emailU+". Error: "+error)

    }
}