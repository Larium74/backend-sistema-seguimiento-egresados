import {connectiondb} from "../database/connection.js"
import { respuestas } from "../config.js";
import { enviar_correo } from "../utils/email.js";
import { enviar_correo2 } from "../utils/email-password-recovery.js";
import { generarToken } from "../utils/jwt.js";
import {query_crear_usuario, query_crear_cuenta, query_verificar_existencia_usuario, query_mostrar_usuarios, query_verificar_recuperar_contrasenia, query_mostrar_usuario, query_mostrar_datos_perfil_usuario} from "../utils/queries/usuarios.js"
import { json } from "express";
 

export let registrar_clientes = async (req, res) => {
    console.log("Accediendo a la ruta /registro");

    //enviar_correo2 ("yanfranblancosalas@gmail.com", "Correo de bienveinda al SSE", "Qué tengas un gran día.", "El correo de bienvenida ha sido enviado exitosamente");


    let { ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Nombres_Usuario, Apellidos_Usuario, Fecha_nacimiento_usuario, Email_Usuario, Numero_telefonico_Usuario, Sexo_Usuario, Programa_Academico_Usuario, Estado_laboral_Usuario, ID_Tipo_empleo_Usuario, Empresa_actual_Usuario, Codigo_Centro_Formacion_Usuario, Ubicacion_geografica_actual_Usuario, ID_Ciudad_residencia_Usuario, ID_Rol } = req.body;

    ID_Tipo_empleo_Usuario = ID_Tipo_empleo_Usuario || 31;
    Estado_laboral_Usuario = Estado_laboral_Usuario || "No tiene";
    // Obtener la fecha y hora actual
    let fechaActual = new Date();

    // Formatear la fecha y hora actual en el formato MySQL DATETIME (YYYY-MM-DD HH:MM:SS)
    let Fecha_registro_sistema_Usuario = fechaActual.toISOString().slice(0, 19).replace('T', ' ');
    let Fecha_actualizacion_perfil_Usuario = Fecha_registro_sistema_Usuario;

    let campos_tabla_usuarios = [ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Nombres_Usuario, Apellidos_Usuario, Fecha_nacimiento_usuario, Email_Usuario, Numero_telefonico_Usuario, Sexo_Usuario, Programa_Academico_Usuario, Estado_laboral_Usuario, ID_Tipo_empleo_Usuario, Empresa_actual_Usuario, Fecha_registro_sistema_Usuario, Fecha_actualizacion_perfil_Usuario, Codigo_Centro_Formacion_Usuario, Ubicacion_geografica_actual_Usuario, ID_Ciudad_residencia_Usuario, ID_Rol];

    if (Estado_laboral_Usuario == "Desempleado") {
        console.log ("El usuario se encuentra desempleado")
        ID_Tipo_empleo_Usuario = 31
        Empresa_actual_Usuario = "No tiene"

    }else {
        console.log ("El usuario se encuentra empleado")

    }
    
    try {
        let estado = await connectiondb.query(query_crear_usuario, campos_tabla_usuarios);
        console.log("El usuario ha sido creado exitosamente " + estado);

        let Contrasenia_Usuario = "egresadoSena";
        let Estado_Cuenta = 1;
        let Rol_Cuenta = 2;

        // Envío del correo de nodemailer
        enviar_correo (Email_Usuario, "Correo de bienveinda al SSE", "Qué tengas un gran día.", "El correo de bienvenida ha sido enviado exitosamente");
        

        try {
            const campos_tbla_cuenta = [Numero_Documento_Identidad_Usuario, Email_Usuario, Contrasenia_Usuario, Fecha_registro_sistema_Usuario, Fecha_registro_sistema_Usuario, Estado_Cuenta, ID_Rol];

            

            let creacion_cuenta = await connectiondb.query(query_crear_cuenta, campos_tbla_cuenta);
            console.log("La cuenta del usuario " + Numero_Documento_Identidad_Usuario + " ha sido creada exitosamente");

            return res.status(201).json({
                success: true,
                message: "Usuario y cuenta creados exitosamente",
                usuario: {
                  Numero_Documento_Identidad_Usuario,
                  Email_Usuario,
                  ID_Rol,
                }
            });

        } catch (error) {
            console.error("La cuenta del usuario " + Numero_Documento_Identidad_Usuario + " no se ha podido crear " + error);
            return res.status(201).json({
                success: false,
                message: "Error al crear la cuenta del usuario",
                error: error.message
            });
        }
    } catch (error) {
        console.error("Error al crear al usuario " + error);

        return res.status(201).json({
            success: false,
            message: "Error al crear el usuario",
            error: error.message
        });
    }
}





export let login_usuario = async (req, res) => {
    console.log("Accediendo a la ruta /login");

    const { email, contrasenia } = req.body;
    const campos_verificar_usuario = [email, contrasenia]

    try {
        const [data] = await connectiondb.query(query_verificar_existencia_usuario, campos_verificar_usuario);

        if (data.length === 0) {
            console.log("La cuenta no se encuentra registrada. Email: "+email+" y Contraseña: "+contrasenia);
            res.status(404).json({ message: "La cuenta no se encuentra registrada" });
        } else {
            // console.log("Cuenta encontrada exitosamente");
            // console.log("El usuario es " + JSON.stringify (data));

            let objUsuario = {email: email}
            let tokenAcceso = generarToken (objUsuario)

            res.status (200).json ({
                mensaje: "Token generado exitosamente", 
                token_acceso: tokenAcceso,
                rol: data[0].Rol_Cuenta,
                id: data[0].ID_Cuenta,
                programa: data[0].Codigo_Programa_Academico_Usuario,
                centro_formacion: data[0].Codigo_Centro_Formacion_Usuario

            })                    

        }
    } catch (error) {
        console.error("El login ha fallado " + error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};





export let mostrar_usuarios = async (req, res) => {
    console.log("Accediendo a la ruta /usuarios");

    try {
        const [data] = await connectiondb.query(query_mostrar_usuarios);

        console.log("Estos son los usuarios: " + JSON.stringify(data));

        res.status(200).json(data);
    } catch (error) {
        console.error("No se pudieron obtener los usuarios: " + error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};


export let mostrar_usuario = async (req, res) => {
    console.log ("Accediendo a la ruta /mostrar-usuario")
    const {email} = req.params

    try {
        let [data] = await connectiondb.query (query_mostrar_usuario, [email])

        console.log ("Estos son los datos del usuario "+email+": "+JSON.stringify (data))

        res.status (200).json ({
            mensaje: "Se han obtenido los datos del usuario exitosamente.",
            datos_usuario: data
        })
    }
    catch (error) {
        console.error ("No se pudieron obtener los datos del usuario "+error)
    }
}




export let eliminar_usuario = async (req, res) => {
    console.log ("Accediendo a la ruta /eliminar-usuario")
    const {id} = req.params



    try {
        let [data] = connectiondb.query ("DELETE FROM usuarios WHERE Numero_Documento_Identidad_Usuario = ?", [id])
        console.log ("El usuario con id "+id+" ha sido eliminado exitosamente "+JSON.stringify (data))

        

    }
    catch (error){
        console.error ("Error al eliminar el usuario"+ error)
    }
}



// Controlador de actualizar usuario incompleo

export let actulizar_usuario = async (req, res) => {
    console.log ("Accediendo a la ruta /actualizar-usuario")

    const {id} = req.params

    const { ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Nombres_Usuario, Apellidos_Usuario, Fecha_nacimiento_usuario, Email_Usuario, Numero_telefonico_Usuario, Sexo_Usuario, Codigo_Programa_Academico_Usuario, Estado_laboral_Usuario, ID_Tipo_empleo_Usuario, Empresa_actual_Usuario, Fecha_registro_sistema_Usuario, Fecha_actualizacion_perfil_Usuario, Codigo_Centro_Formacion_Usuario, Ubicacion_geografica_actual_Usuario, ID_Ciudad_residencia_Usuario } = req.body;

    const query = `
    UPDATE usuarios 
    SET ID_Tipo_Documento = (?, ID_Tipo_Documento), Nombres_Usuario = (?, Nombres_Usuario), Apellidos_Usuario = (?, Apellidos_Usuario), Fecha_nacimiento_usuario = (?, Fecha_nacimiento_usuario), 
        Email_Usuario = (?, Email_Usuario), Numero_telefonico_Usuario = (?, Numero_telefonico_Usuario), Sexo_Usuario = (?, Sexo_Usuario, Codigo_Programa_Academico_Usuario = (?, Codigo_Programa_Academico_Usuario), 
        Estado_laboral_Usuario = ?, ID_Tipo_empleo_Usuario = ?, Empresa_actual_Usuario = ?, Fecha_registro_sistema_Usuario = ?, 
        Fecha_actualizacion_perfil_Usuario = ?, Codigo_Centro_Formacion_Usuario = ?, Ubicacion_geografica_actual_Usuario = ?, 
        ID_Ciudad_residencia_Usuario = ? 
    WHERE Numero_Documento_Identidad_Usuario = ?
`;

    try {
        let [data] = connectiondb.query (query, [ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Nombres_Usuario, Apellidos_Usuario, Fecha_nacimiento_usuario, Email_Usuario, Numero_telefonico_Usuario, Sexo_Usuario, Codigo_Programa_Academico_Usuario, Estado_laboral_Usuario, ID_Tipo_empleo_Usuario, Empresa_actual_Usuario, Fecha_registro_sistema_Usuario, Fecha_actualizacion_perfil_Usuario, Codigo_Centro_Formacion_Usuario, Ubicacion_geografica_actual_Usuario, ID_Ciudad_residencia_Usuario])

    }
    catch (error) {
        console.error ("Error al actualizar el usuario con id "+id+" error: "+error)
    }
}



export let recuperar_contrasenia = async (req, res) => {
    console.log("Accediendo a la ruta /recuperar-contraseña");

    const { ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Email_Usuario } = req.body;

    try {
        const [results] = await connectiondb.query(query_verificar_recuperar_contrasenia, [Numero_Documento_Identidad_Usuario, Email_Usuario, ID_Tipo_Documento]);

        if (results.length === 0) {
            console.log("Los datos no coinciden con los del usuario o cuenta."+ JSON.stringify (results));
        } else {
            console.log("De acuerdo, tu correo electrónico de recuperación se enviará en breves...");
            enviar_correo(Email_Usuario, "Correo de recuperación de la contraseña", "Por favor, ingrese al siguiente enlace si desea cambiar la contraseña de su cuenta:", "El correo de recuperación se ha enviado exitosamente");
        }

    } catch (error) {
        console.error("Lo sentimos, hubo un error al recuperar su contraseña. Error: " + error);
    }
};




export let mostrar_nombre = async (req, res) => {
    console.log("Accediendo a la ruta /nombreU/:emailU");

    const { emailU } = req.params;

    try {
        // Realiza la consulta
        let [results] = await connectiondb.query("SELECT Nombres_Usuario FROM usuarios WHERE Email_Usuario = ?", [emailU]);
        
        // Verifica si se encontraron resultados
        if (results.length > 0) {
            console.log("El nombre del usuario " + emailU + " es: " + JSON.stringify(results[0]));

            res.status(200).json({
                mensaje: "El nombre ha sido obtenido exitosamente",
                nombre_obtenido: results[0].Nombres_Usuario
            });
        } else {
            res.status(404).json({
                mensaje: "No se encontró ningún usuario con el email proporcionado"
            });
        }
    } catch (error) {
        console.error("No se pudo obtener el nombre del usuario " + emailU);
        res.status(500).json({
            mensaje: "Hubo un problema al obtener el nombre del usuario",
            error: error.message
        });
    }
};


export let mostrar_datos_perfil_usuario = async (req, res) => {
    console.log ("Accediendo a la ruta /datos-usuario")
    const {email} = req.params
    try {
        let [data] = await connectiondb.query (query_mostrar_datos_perfil_usuario, [email])
        console.log ("Estos son los datos del usuario "+email+": "+JSON.stringify (data[0]))

        res.status (200).json ({
            mensaje: "Los datos del usuario se han obtenido exitosamente",
            datos_usuario: data
        })

    }
    catch (error) {
        console.log ("No se pudieorn obtener los datos del usuario "+error)
    }
}