export const query_validar_reaccion = `SELECT * FROM Reacciones WHERE ID_Cuenta_Usuario = ? AND ID_Campanias = ?`;
export const query_crear_reaction = `INSERT INTO Reacciones (ID_Tipo_Reaccion, ID_Cuenta_Usuario, Fecha_reaccion, ID_Campanias) VALUES (?, ?, ?, ?)`;
export const query_eliminar_reaccion = `DELETE FROM Reacciones WHERE ID_Cuenta_Usuario = ? AND ID_Campanias = ? AND ID_Tipo_Reaccion = ?;`;
export const query_get_all_reaccion = `SELECT ID_Campanias, ID_Tipo_Reaccion FROM Reacciones WHERE ID_Cuenta_Usuario = ?;`;


export const query_get_all_reaccion_grafica = `
    SELECT 
    MONTH(Fecha_Reaccion) AS mes,
    ID_Tipo_Reaccion,
    COUNT(*) AS total
FROM 
    Reacciones
GROUP BY 
    MONTH(Fecha_Reaccion), ID_Tipo_Reaccion
ORDER BY 
    MONTH(Fecha_Reaccion);
;`;