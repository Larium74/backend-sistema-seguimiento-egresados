export const query_obtenerId_cuenta = "SELECT ID_Cuenta FROM cuentas WHERE Email_Usuario = ?";
export const query_registro_formularioGoogle = "INSERT INTO formularios_google (Titulo_Formulario_Google, Descripcion_Formulario_Google, Fecha_creacion_FormularioG, ID_Estado_FormularioG, ID_Cuenta_remitente) VALUES (?, ?, ?, ?, ?);";
export const query_obtenerId_formulario_google = "SELECT ID_Formulario_Google FROM formularios_google ORDER BY Fecha_creacion_FormularioG DESC LIMIT 1;";
export const query_obtenerId_cuenta_destinataria = "SELECT ID_Cuenta FROM cuentas WHERE Email_Usuario = ?";
export const query_registro_formulario_google_enviado = "INSERT INTO formulario_google_enviados (ID_Formulario_Google, ID_Cuenta_destinada, Fecha_envio_Formulario_Google) VALUES (?, ?, ?);";
export const query_mostrar_formulariosG_recientes = "SELECT fg.Titulo_Formulario_Google, fg.Fecha_creacion_FormularioG, c.Email_Usuario FROM formularios_google fg INNER JOIN cuentas c ON fg.ID_Cuenta_remitente = c.ID_Cuenta WHERE c.Email_Usuario = ? LIMIT 6;";
