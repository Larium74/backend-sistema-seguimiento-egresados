import { json } from "express";
import { connectiondb } from "../database/connection.js";
import { query_verificar_usuario, query_actualizar_clave } from "../utils/queries/forget_password.js";
import { generarToken } from "../utils/jwt.js";
import { enviar_correo2 } from "../utils/email-password-recovery.js";
import jwt from "jsonwebtoken";
import { ACCOUNT_SECRET } from "../config.js";



export let forget_password = async (req, res) => {
    const { email } = req.body;
    const campos_verificar_usuario = [email];
        
    try {
        const data = await connectiondb.query(query_verificar_usuario, campos_verificar_usuario);
        console.log("---------------------------", data);

        if (data.length === 0) {
            console.log("La cuenta no se encuentra registrada. Email: " + email);
            return res.status(404).json({ 
                success: false,
                mensaje: "La cuenta no se encuentra registrada" ,
                error: "La cuenta no se encuentra registrada"
            });
        } else {
            // Generar token
            let objUsuario = { email: email };
            let tokenAcceso = generarToken(objUsuario);

            // Guardar el token en la base de datos
            const queryGuardarToken = `INSERT INTO password_resets (email, token, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 1 HOUR))`;
            await connectiondb.query(queryGuardarToken, [email, tokenAcceso]);

            // Enviar correo con el token
            let enlaceRestablecer = `http://localhost:3000/#/reset-password?token=${tokenAcceso}`;
            let asunto = "Restablecimiento de contraseña";
            let contenido = `Haz clic en el siguiente enlace para restablecer tu contraseña. Si no solicitaste este cambio, ignora este mensaje.`;
            let mensajeExito = "Correo de restablecimiento enviado exitosamente";

            enviar_correo2(email, asunto, contenido, mensajeExito, enlaceRestablecer);

            return res.status(201).json({ 
                success: true,
                mensaje: "Token generado exitosamente", 
                token_acceso: tokenAcceso 
            });
        }
    } catch (error) {
        console.error("El proceso de restablecimiento de contraseña ha fallado: " + error);
        return res.status(201).json({ 
            success: false,
            mensaje: "Error en el servidor",
            error: error.message 
        });
    }
};





export let verify_email = async (req, res) => {
    const { token } = req.body; 
    const SECRET_KEY = ACCOUNT_SECRET;             

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        const email = decoded.email;                 
        
        const campos_verificar_usuario = [email];     
        const data = await connectiondb.query(query_verificar_usuario, campos_verificar_usuario);        

        if (data.length === 0) {
            console.log("La cuenta no se encuentra registrada. Email: " + email);
            return res.status(404).json({ 
                success: false,
                mensaje: "La cuenta no se encuentra registrada" ,
                error: "La cuenta no se encuentra registrada"
            });
        } else {                 

            return res.status(201).json({ 
                success: true,
                mensaje: "Ok"                
            });
        }
    } catch (error) {
        console.error("El proceso de restablecimiento de contraseña ha fallado: " + error);
        return res.status(201).json({ 
            success: false,
            mensaje: "Error en el servidor",
            error: error.message 
        });
    }
};



export let reset_password = async (req, res) => {
    const { contrasenia, token } = req.body;
    const SECRET_KEY = ACCOUNT_SECRET;  

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        const email = decoded.email;
        console.log("email " + email + "clave " + contrasenia);

        const campos_verificar_usuario = [contrasenia, email];
        
        const data = await connectiondb.query(query_actualizar_clave, campos_verificar_usuario);
        console.log("---------------------------", data);

        if (data.affectedRows === 0) {
            console.log("No se pudo actualizar la contraseña para el email: " + email);
            return res.status(404).json({ 
                success: false,
                mensaje: "La cuenta no se encuentra registrada o no se pudo actualizar la contraseña"
            });
        } else {
            return res.status(201).json({ 
                success: true,
                mensaje: "Contraseña actualizada exitosamente"            
            });
        }
    } catch (error) {
        console.error("El proceso de restablecimiento de contraseña ha fallado: " + error);
        return res.status(500).json({ 
            success: false,
            mensaje: "Error en el servidor",
            error: error.message 
        });
    }
};

