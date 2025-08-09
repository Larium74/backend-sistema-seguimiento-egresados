import e from "cors";
import { connectiondb } from "../database/connection.js";
import { query_obtenerid_emailcuenta, query_crear_campania, query_mostrar_campanias_usuario, query_mostrar_campanias_recientes, query_eliminar_campania, query_mostrar_todas_campanias, query_obtenerEmails_usuarios, query_get_campania, query_mostrar_todas_campanias_cliente, query_mostrar_total_campanias_cliente, query_mostrar_campanias_centro } from "../utils/queries/campanias.js";
import { enviar_correo } from "../utils/email.js";
import { mensaje_aviso_nueva_campania } from "../utils/mssg_emails.js";

export let crear_campania = async (req, res) => {
    // console.log("Accediendo a la ruta /crear-campaña");
    const { email_cuenta } = req.params;
    const {
        titulo_campania,
        descripcion_campania,
        estado_campania,
        programa_formacion_dirigido,
        centro_formacion_dirigido,
        area_conocimiento
    } = req.body;

    console.log("//////////////////////////////////////////", titulo_campania,
        descripcion_campania,
        estado_campania,
        programa_formacion_dirigido,
        centro_formacion_dirigido,
        area_conocimiento)
        

    try {
        const [data] = await connectiondb.query(query_obtenerid_emailcuenta, [email_cuenta]);

        if (data.length === 0) {
            return res.status(404).json({ message: "No se encontró una cuenta con el email proporcionado" });
        }

        const id_cuenta = data[0].ID_Cuenta;
        // console.log("Este es el id de la cuenta " + email_cuenta + ": " + id_cuenta);

        try {
            const fecha_creacion_campania = new Date().toISOString().slice(0, 19).replace('T', ' ');
            const fecha_actualizacion_campania = fecha_creacion_campania;

            const [result] = await connectiondb.query(query_crear_campania, [
                id_cuenta,
                titulo_campania,
                descripcion_campania,
                fecha_creacion_campania,
                fecha_actualizacion_campania,
                estado_campania,
                programa_formacion_dirigido,
                centro_formacion_dirigido,
                area_conocimiento
            ]);

            res.status(201).json({ message: "Campaña creada exitosamente", id_campania: result.insertId });
            const array_emails = []

            try {
                let [egresados] = await connectiondb.query ( query_obtenerEmails_usuarios ,[programa_formacion_dirigido])
                egresados.map ((email) => {
                    array_emails.push (email.Email_Usuario)

                })
                // console.log ("Este es el array de los emails "+array_emails)
                
                enviar_correo (array_emails, mensaje_aviso_nueva_campania.asunto (titulo_campania), mensaje_aviso_nueva_campania.contenido (titulo_campania), mensaje_aviso_nueva_campania.mensaje_backend)


            }
            catch (error) {
                console.error ("No se pudieron enviar los correos electrónicos "+error)
            }
        } catch (error) {
            console.error("No se pudo crear la campaña: " + error);
            res.status(500).json({ message: "Error al crear la campaña" });
        }

    } catch (error) {
        console.error("No se pudo obtener el id del email: " + error);
        res.status(500).json({ message: "Error al obtener el id de la cuenta" });
    }
};

export let mostrar_campania_usuario = async (req, res) => {
    // console.log ("Accediendo a la ruta /campanias-usuario")
    const {id_pa, id_areac} = req.params

    try {
        let [data] = await connectiondb.query (query_mostrar_campanias_usuario, [id_pa, id_areac])
        // console.log ("Estas son las campañas para el usuario "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido las campañas exitossamente",
            campanias_usuario: data
        })

    }
    catch (error) {
        console.log ("No se pudieorn obtener las campañas "+error)
    }
}


export let mostrar_campanias_recientes = async (req, res) => {
    // console.log ("Accediendo a la ruta /campanias-recientes")

    const {emailU} = req.params

    try {
        let [data] = await connectiondb.query (query_mostrar_campanias_recientes, [emailU])
        // console.log ("Estas son las campañaas recientes del email "+emailU+": "+JSON.stringify (data[0]))
        res.status (200).json ({
            mensaje: "Las campañas recientes se han obtenido exitosamente",
            campanias_recientes: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener las campañas recientes del email "+emailU)
    }
}


export let eliminar_campania = async (req, res) => {
    // console.log ("Accediendo a la ruta /eliminar-campania")
    const {id_campania} =req.params


    try {
        await connectiondb.query (query_eliminar_campania, [id_campania])
        // console.log ("La campaña cuyo id era "+id_campania+" ha sido eliminada exitosamente")

        try {
            let [result] = await connectiondb.query (query_mostrar_todas_campanias)
            res.status (200).json ({
                mensaje: "Lista de campañas actualizado",
                todas_campanias: result
            })

        }
        catch (error) {
            console.error ("No se pudieron obtener las campañas despues de la eliminación "+error)
        }

    }
    catch (error) {
        console.error ("No se pudo eliminar la campaña "+error)
    }
}

export let mostrar_todas_campanias = async (req, res) => {
    // console.log ("Accediendo a la ruta /todas-campanias")

    try {
        let [data] = await connectiondb.query (query_mostrar_todas_campanias)
        // console.log ("Se han obtenido todas las campañas "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido todas las campañas de manera exitosa",
            todas_campanias: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener todas las campañas "+error)
    }
}


export let campanias_por_usuario = async (req, res) => {
    const { ID_Cuenta_Usuario } = req.body;
    const campos_verificar_usuario = [ID_Cuenta_Usuario]

    try {
        const [data] = await connectiondb.query(query_get_campania, campos_verificar_usuario);
        // console.log ("Se han obtenido todas las campañas "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido todas las campañas de manera exitosa",
            todas_campanias: data
        })

    } catch (error) {
        console.error("El login ha fallado " + error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};

export let mostrar_campanias_usuario_simple = async (req, res) => {
    // console.log ("Accediendo a la ruta /todas-campanias")

    const { Programa_formacion_dirigido } = req.body;
    const campos_verificar_usuario = [Programa_formacion_dirigido]

    try {
        let [data] = await connectiondb.query (query_mostrar_todas_campanias_cliente, campos_verificar_usuario)
        // console.log ("Se han obtenido todas las campañas "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido todas las campañas de manera exitosa",
            todas_campanias: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener todas las campañas "+error)
    }
}


export let mostrar_campanias_usuario_simple_total = async (req, res) => {
    
    const { centro_formacion } = req.body;
    const Programa_formacion_dirigido = [Number(centro_formacion)]
    
    console.log ("Accediendo a la ruta /todas-campanias HOLA " + Programa_formacion_dirigido)
    try {
        let [data] = await connectiondb.query (query_mostrar_total_campanias_cliente, Programa_formacion_dirigido)
        console.log ("Se han obtenido todas las campañas por sedes "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido todas las campañas de manera exitosa",
            total_campanias: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener todas las campañas "+error)
    }
}


export let mostrar_campanias_usuario_simple_centro = async (req, res) => {
    // console.log ("Accediendo a la ruta /todas-campanias")

    const { Codigo_Centro_Formacion_Usuario } = req.body;
    const campos_verificar_usuario = [Codigo_Centro_Formacion_Usuario]

    try {
        let [data] = await connectiondb.query (query_mostrar_campanias_centro, campos_verificar_usuario)
        // console.log ("Se han obtenido todas las campañas "+JSON.stringify (data))
        res.status (200).json ({
            mensaje: "Se han obtenido todas las campañas de manera exitosa",
            todas_campanias: data
        })

    }
    catch (error) {
        console.error ("No se pudieron obtener todas las campañas "+error)
    }
}