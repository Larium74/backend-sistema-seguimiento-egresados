export const query_verificar_usuario = `
    SELECT *
    FROM cuentas c
    INNER JOIN usuarios u ON c.Email_Usuario = u.Email_Usuario
    WHERE c.Email_Usuario = ?
    AND c.ID_Usuario_asociado = Numero_Documento_Identidad_Usuario    
`;


export const query_actualizar_clave = `
    UPDATE cuentas c
    INNER JOIN usuarios u ON c.Email_Usuario = u.Email_Usuario
    SET c.Contrasenia_Usuario = ?
    WHERE c.Email_Usuario = ?
    AND c.ID_Usuario_asociado = u.Numero_Documento_Identidad_Usuario
`;