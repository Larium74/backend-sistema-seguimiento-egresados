import { connectiondb } from "../database/connection.js"
import { query_validar_reaccion, query_crear_reaction, query_eliminar_reaccion, query_get_all_reaccion, query_get_all_reaccion_grafica } from "../utils/queries/reaction.js"


export let crear_reaction = async (req, res) => {
  console.log("++++++++++++++++++++++++++++++++++++++++++++++++++++ Accediendo a la ruta crear_reaction");

  const { ID_Tipo_Reaccion, ID_Cuenta_Usuario, ID_Campanias } = req.body;

  try {
    // Validar reacciones existentes
    const validar = await connectiondb.query(query_validar_reaccion, [ID_Cuenta_Usuario, ID_Campanias]);

    console.log("Validar resultado:", validar[0]);

    // Si existe la misma reacción, eliminarla
    const existingReaction = validar[0].find(
      (reaction) => reaction.ID_Tipo_Reaccion === ID_Tipo_Reaccion
    );

    if (existingReaction) {
      console.log("Reacción existente encontrada, eliminando...");
      await connectiondb.query(
        query_eliminar_reaccion,
        [ID_Cuenta_Usuario, ID_Campanias, ID_Tipo_Reaccion]
      );

      return res.json({ mensaje: "Reacción eliminada exitosamente", data: true });
    }

    // Si no existe la reacción, crear una nueva
    console.log("No existe esta reacción, creando una nueva...");
    const currentDate = new Date();
    const estado = await connectiondb.query(
      query_crear_reaction,
      [ID_Tipo_Reaccion, ID_Cuenta_Usuario, currentDate, ID_Campanias]
    );

    console.log("Se ha creado la reacción exitosamente", estado);
    res.json({ mensaje: "Reacción creada exitosamente", data: true });
  } catch (error) {
    console.error("Error al procesar la reacción:", error);
    res.status(500).json({ mensaje: "Error al crear la reacción", data: false, error });
  }
};


export const getReactions = async (req, res) => {

  const { ID_Cuenta_Usuario } = req.body;
  try {
    const [rows] = await connectiondb.query(query_get_all_reaccion, [ID_Cuenta_Usuario]);

    // Realiza la consulta para obtener todas las reacciones
    // const [rows] = await connectiondb.query(query_get_all_reaccion);

    // Envía las reacciones al cliente
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener las reacciones:", error);
    res.status(500).json({ mensaje: "Error al obtener las reacciones", data: false });
  }
};


export const getTotalReactions = async (req, res) => {
  try {
   
    // Realiza la consulta para obtener todas las reacciones
    const [rows] = await connectiondb.query(query_get_all_reaccion_grafica);

    // Envía las reacciones al cliente
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener las reacciones:", error);
    res.status(500).json({ mensaje: "Error al obtener las reacciones", data: false });
  }
};


