export const query_crear_usuario = `INSERT INTO usuarios (ID_Tipo_Documento, Numero_Documento_Identidad_Usuario, Nombres_Usuario, Apellidos_Usuario, Fecha_nacimiento_usuario, Email_Usuario, Numero_telefonico_Usuario, Sexo_Usuario, Codigo_Programa_Academico_Usuario, Estado_laboral_Usuario, ID_Tipo_empleo_Usuario, Empresa_actual_Usuario, Fecha_registro_sistema_Usuario, Fecha_actualizacion_perfil_Usuario, Codigo_Centro_Formacion_Usuario, Ubicacion_geografica_actual_Usuario, ID_Ciudad_residencia_Usuario, ID_Rol) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
export const query_crear_cuenta = `INSERT INTO cuentas (ID_Usuario_asociado, Email_Usuario, Contrasenia_Usuario, Fecha_creacion_Cuenta, Fecha_ult_inicioSesion_Cuenta, ID_Estado_Cuenta, Rol_Cuenta) VALUES (?, ?, ?, ?, ?, ?, ?)`
// export const query_verificar_existencia_usuario = `SELECT * FROM cuentas WHERE Email_Usuario = ? AND Contrasenia_Usuario = ?`
export const query_verificar_recuperar_contrasenia = "SELECT c.ID_Usuario_asociado FROM cuentas c INNER JOIN usuarios u ON c.ID_Usuario_asociado = u.Numero_Documento_Identidad_Usuario WHERE c.ID_Usuario_asociado = ? AND c.Email_Usuario = ? AND u.ID_Tipo_Documento = ?"
export const query_mostrar_usuarios = "SELECT td.Tipo_Documento AS Tipo_documento, u.Numero_Documento_Identidad_Usuario, u.Nombres_Usuario, u.Apellidos_Usuario, u.Fecha_nacimiento_usuario, u.Email_Usuario, u.Numero_telefonico_Usuario, u.Sexo_Usuario, u.Codigo_Programa_Academico_Usuario, pa.Nombre_PA, el.Estado_Laboral, te.Nombre_Tipo_Empleo, u.Empresa_actual_Usuario, u.Fecha_registro_sistema_Usuario, u.Fecha_actualizacion_perfil_Usuario, u.Codigo_Centro_Formacion_Usuario, cf.Nombre_CF, cc.Nombre_Ciudad, u.Ubicacion_geografica_actual_Usuario FROM usuarios u INNER JOIN tipos_documento td ON u.ID_Tipo_Documento = td.ID_Tipo_Documento INNER JOIN programas_academicos pa ON u.Codigo_Programa_Academico_Usuario = pa.Ficha_caracterizacion_PA INNER JOIN estado_laboral el ON u.Estado_laboral_Usuario = el.ID_Estado_Laboral INNER JOIN tipos_empleo te ON u.ID_Tipo_empleo_Usuario = te.ID_Tipo_Empleo INNER JOIN centros_formacion cf ON u.Codigo_Centro_Formacion_Usuario = cf.Codigo_CF INNER JOIN ciudades_colombia cc ON u.ID_Ciudad_residencia_Usuario = cc.ID_Ciudad_Colombia;";
export const query_mostrar_usuario = "SELECT td.Tipo_Documento, c.ID_Usuario_asociado, u.Nombres_Usuario, u.Apellidos_Usuario, u.Sexo_Usuario, u.Numero_telefonico_Usuario, u.Fecha_nacimiento_usuario, c.Email_Usuario, u.Ubicacion_geografica_actual_Usuario, cc.Nombre_Ciudad, dc.Nombre_Departamento_Colombia from cuentas c inner join usuarios u on c.ID_Usuario_asociado = u.Numero_Documento_Identidad_Usuario inner join tipos_documento td on u.ID_Tipo_Documento = td.ID_Tipo_Documento inner join ciudades_colombia cc on u.ID_Ciudad_residencia_Usuario = cc.ID_Ciudad_Colombia inner join departamentos_colombia dc on cc.ID_Departamento = dc.ID_Departamento_Colombia where c.Email_Usuario = ?"
export const query_mostrar_datos_perfil_usuario = "SELECT td.Tipo_Documento AS Tipo_documento, u.Numero_Documento_Identidad_Usuario, u.Nombres_Usuario, u.Apellidos_Usuario, u.Fecha_nacimiento_usuario, u.Email_Usuario, u.Numero_telefonico_Usuario, u.Sexo_Usuario, u.Codigo_Programa_Academico_Usuario, pa.Nombre_PA, el.Estado_Laboral, te.Nombre_Tipo_Empleo, u.Empresa_actual_Usuario, u.Fecha_registro_sistema_Usuario, u.Fecha_actualizacion_perfil_Usuario, u.Codigo_Centro_Formacion_Usuario, cf.Nombre_CF, cc.Nombre_Ciudad, u.Ubicacion_geografica_actual_Usuario FROM usuarios u INNER JOIN tipos_documento td ON u.ID_Tipo_Documento = td.ID_Tipo_Documento INNER JOIN programas_academicos pa ON u.Codigo_Programa_Academico_Usuario = pa.Ficha_caracterizacion_PA INNER JOIN estado_laboral el ON u.Estado_laboral_Usuario = el.ID_Estado_Laboral INNER JOIN tipos_empleo te ON u.ID_Tipo_empleo_Usuario = te.ID_Tipo_Empleo INNER JOIN centros_formacion cf ON u.Codigo_Centro_Formacion_Usuario = cf.Codigo_CF INNER JOIN ciudades_colombia cc ON u.ID_Ciudad_residencia_Usuario = cc.ID_Ciudad_Colombia WHERE u.Email_Usuario = ?";

export const query_verificar_existencia_usuario = `
  SELECT 
    cuentas.*, 
    usuarios.Codigo_Programa_Academico_Usuario, 
    usuarios.Codigo_Centro_Formacion_Usuario
  FROM 
    cuentas 
  INNER JOIN 
    usuarios 
  ON 
    cuentas.Email_Usuario = usuarios.Email_Usuario 
  WHERE 
    cuentas.Email_Usuario = ? AND 
    cuentas.Contrasenia_Usuario = ?`;

