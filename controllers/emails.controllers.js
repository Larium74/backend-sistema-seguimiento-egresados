import { json } from "express"
import {connectiondb} from "../database/connection.js"
import {enviar_correo} from "../utils/email.js"
import {query_obtenerId_cuenta, query_registro_email, query_obtenerid_email, query_registro_email_enviado, query_obtenerId_cuenta_destinatario, query_mostrar_CORREOS_recientes, query_mostrar_todos_correos, query_mostrar_CORREOS_recientes_USER_SIMPLE, query_mostrar_count_user_simple } from "../utils/queries/emails.js"

 

export let registrar_email = async (req, res) => {
    // console.log("Accediendo a la ruta /registrar-email");

    const { emailU, emailTo, asunto, cuerpo } = req.body;

    // console.log("CORREOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO" + emailU)

    try {
        // Obtener el ID del usuario
        let [results] = await connectiondb.query(query_obtenerId_cuenta, [emailU]);
        if (results.length === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
            console.log ("Usuario no encontrado")
        }

        // console.log("El ID del usuario " + emailU + " es: " + JSON.stringify(results[0].ID_Cuenta));
        const idCuenta = results[0].ID_Cuenta;

        // Formatear la fecha y hora en formato YYYY-MM-DD HH:MM:SS
        const formattedDateTime = new Date().toISOString().slice(0, 19).replace('T', ' ');

        // Registrar el correo
        await connectiondb.query(query_registro_email, [idCuenta, asunto, cuerpo, formattedDateTime, 1]);

        // Obtener el ID del correo electrónico registrado
        let [data] = await connectiondb.query(query_obtenerid_email);
        if (data.length === 0) {
            return res.status(500).json({ mensaje: "No se pudo obtener el ID del correo electrónico registrado" });
        }
        const idEmail = data[0].ID_Correo_Electronico;

        // Obtener el ID de la cuenta del destinatario
        const [row] = await connectiondb.query(query_obtenerId_cuenta_destinatario, [emailTo]);
        if (row.length === 0) {
            return res.status(404).json({ mensaje: "Destinatario no encontrado" });
        }
        const idCuentaDestinatario = row[0].ID_Cuenta;

        // Registrar el correo electrónico enviado
        await connectiondb.query(query_registro_email_enviado, [idEmail, idCuentaDestinatario, formattedDateTime]);

        // console.log("Todo se ha registrado en la base de datos exitosamente");

        // Enviar correo
        enviar_correo(emailTo, asunto, cuerpo, "El correo ha sido enviado exitosamente");

        res.status(200).json({ mensaje: "Correo registrado y enviado exitosamente" });

    } catch (error) {
        console.error("Error en el registro del email: ", error);
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
};


export let mostrar_correos_recientes = async (req, res) => {
    // console.log("Accediendo a la ruta /emails-recientes");

    const { emailU } = req.params;

    try {
        let [data] = await connectiondb.query(query_mostrar_CORREOS_recientes, [emailU]);

        // console.log("Estos son los emails recientes enviados por " + emailU + ": " + JSON.stringify(data));

        res.status(200).json({
            mensaje: "Se han obtenido los emails recientes de manera exitosa",
            emails_recientes: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los emails recientes de la cuenta " + emailU + ". Error: " + error);

        res.status(404).json({
            mensaje: "No se pudieron obtener los emails recientes",
            error: error
        });
    }
};


export let  mostrar_todos_correos= async (req, res) => {
    // console.log("Accediendo a la ruta /emails");
mostrar_todos_correos
    const { emailU } = req.params;

    try {
        let [data] = await connectiondb.query(query_mostrar_todos_correos, [emailU]);

        // console.log("Estos son los emails recientes enviados por " + emailU + ": " + JSON.stringify(data));

        res.status(200).json({
            mensaje: "Se han obtenido los emails recientes de manera exitosa",
            todos_emails: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los emails recientes de la cuenta " + emailU + ". Error: " + error);

        res.status(404).json({
            mensaje: "No se pudieron obtener los emails recientes",
            error: error
        });
    }
};


export let mostrar_correos_recientes_user_simple = async (req, res) => {
    // console.log("Accediendo a la ruta /emails-recientes");

    const { emailU } = req.params;

    try {
        let [data] = await connectiondb.query(query_mostrar_CORREOS_recientes_USER_SIMPLE, [emailU]);

        // console.log("Estos son los emails recientes enviados por " + emailU + ": " + JSON.stringify(data));

        res.status(200).json({
            mensaje: "Se han obtenido los emails recientes de manera exitosa",
            emails_recientes: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los emails recientes de la cuenta " + emailU + ". Error: " + error);

        res.status(404).json({
            mensaje: "No se pudieron obtener los emails recientes",
            error: error
        });
    }
};


export let mostrar_correos_recientes_user_simple_count = async (req, res) => {
    // console.log("Accediendo a la ruta /emails-recientes");

    const { emailU } = req.params;

    // console.log("+++++++++++++++++++++++++++++++++" + emailU)

    try {
        let [data] = await connectiondb.query(query_mostrar_count_user_simple, [emailU]);

        res.status(200).json({
            mensaje: "Se han obtenido los emails recientes de manera exitosa",
            emails_recientes_count: data
        });

    } catch (error) {
        console.error("No se pudieron obtener los emails recientes de la cuenta " + emailU + ". Error: " + error);

        res.status(404).json({
            mensaje: "No se pudieron obtener los emails recientes",
            error: error
        });
    }
};

