export const query_obtenerid_emailcuenta = "select ID_Cuenta from cuentas where Email_Usuario = ?";

export const query_crear_campania = "INSERT INTO campanias (ID_Autor_Campania, Titulo_Campania, Descripcion_Campania, Fecha_publicacion_Campania, Fecha_actualizaciom_Campania, Estado_Campania, Programa_formacion_dirigido, Centro_formacion_dirigido, Area_conocimiento) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);";

export const query_mostrar_campanias_usuario = "SELECT cp.ID_Campania, u.Nombres_Usuario, u.Apellidos_Usuario, cp.Titulo_Campania, pa.Nombre_PA, cf.Nombre_CF, cp.Fecha_publicacion_Campania, ee.Nombre_Estado_Entidad, cp.Descripcion_Campania, ac.Nombre_Area_Conocimiento, cp.Fecha_actualizaciom_Campania FROM campanias cp INNER JOIN cuentas c ON cp.ID_Autor_Campania = c.ID_Cuenta INNER JOIN usuarios u ON c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario INNER JOIN programas_academicos pa ON cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA INNER JOIN centros_formacion cf ON cp.Centro_formacion_dirigido = cf.Codigo_CF INNER JOIN estados_entidad ee ON cp.Estado_Campania = ee.ID_Estado_Entidad INNER JOIN areas_conocimiento ac ON ac.ID_Area_Conocimiento = cp.Area_Conocimiento WHERE pa.Ficha_caracterizacion_PA = ? AND ac.ID_Area_Conocimiento = ?;";

export const query_mostrar_campanias_recientes = "SELECT cp.Titulo_Campania, ac.Nombre_Area_Conocimiento, cp.Fecha_publicacion_Campania, ee.Nombre_Estado_Entidad FROM campanias cp INNER JOIN areas_conocimiento ac ON ac.ID_Area_Conocimiento = cp.Area_Conocimiento INNER JOIN estados_entidad ee ON cp.Estado_Campania = ee.ID_Estado_Entidad INNER JOIN cuentas c ON cp.ID_Autor_Campania = c.ID_Cuenta INNER JOIN usuarios u ON c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario WHERE u.Email_Usuario = ? ORDER BY cp.Fecha_publicacion_Campania DESC LIMIT 3;";

export const query_eliminar_campania = "DELETE FROM campanias WHERE ID_Campania = ?";

export const query_mostrar_todas_campanias = "SELECT cp.ID_Campania, u.Nombres_Usuario, u.Apellidos_Usuario, cp.Titulo_Campania, pa.Nombre_PA, cf.Nombre_CF, cp.Fecha_publicacion_Campania, ee.Nombre_Estado_Entidad, cp.Descripcion_Campania, ac.Nombre_Area_Conocimiento, cp.Fecha_actualizaciom_Campania FROM campanias cp INNER JOIN cuentas c ON cp.ID_Autor_Campania = c.ID_Cuenta INNER JOIN usuarios u ON c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario INNER JOIN programas_academicos pa ON cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA INNER JOIN centros_formacion cf ON cp.Centro_formacion_dirigido = cf.Codigo_CF INNER JOIN estados_entidad ee ON cp.Estado_Campania = ee.ID_Estado_Entidad INNER JOIN areas_conocimiento ac ON ac.ID_Area_Conocimiento = cp.Area_Conocimiento;";

export const query_obtenerEmails_usuarios = "select Email_Usuario from usuarios where Codigo_Programa_Academico_Usuario = ?";

export const query_mostrar_todas_campanias_cliente = "SELECT cp.ID_Campania, u.Nombres_Usuario, u.Apellidos_Usuario, cp.Titulo_Campania, pa.Nombre_PA, cf.Nombre_CF, cp.Fecha_publicacion_Campania, ee.Nombre_Estado_Entidad, cp.Descripcion_Campania, ac.Nombre_Area_Conocimiento, cp.Fecha_actualizaciom_Campania, cp.Programa_formacion_dirigido FROM campanias cp INNER JOIN cuentas c ON cp.ID_Autor_Campania = c.ID_Cuenta INNER JOIN usuarios u ON c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario INNER JOIN programas_academicos pa ON cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA INNER JOIN centros_formacion cf ON cp.Centro_formacion_dirigido = cf.Codigo_CF INNER JOIN estados_entidad ee ON cp.Estado_Campania = ee.ID_Estado_Entidad INNER JOIN areas_conocimiento ac ON ac.ID_Area_Conocimiento = cp.Area_Conocimiento WHERE cp.Programa_formacion_dirigido = ?;";

export const query_mostrar_total_campanias_cliente = `
SELECT 
COUNT(*) AS total_campanias
FROM 
campanias cp
INNER JOIN 
cuentas c ON cp.ID_Autor_Campania = c.ID_Cuenta
INNER JOIN 
usuarios u ON c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario
INNER JOIN 
programas_academicos pa ON cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA
INNER JOIN 
centros_formacion cf ON cp.Centro_formacion_dirigido = cf.Codigo_CF
INNER JOIN 
estados_entidad ee ON cp.Estado_Campania = ee.ID_Estado_Entidad
INNER JOIN 
areas_conocimiento ac ON ac.ID_Area_Conocimiento = cp.Area_Conocimiento
WHERE 
cp.Programa_formacion_dirigido = ?;`;


export const query_mostrar_campanias_centro = `
SELECT
    cp.ID_Campania,
    u.Nombres_Usuario,
    u.Apellidos_Usuario,
    cp.Titulo_Campania,
    pa.Nombre_PA,
    cf.Nombre_CF,
    cp.Fecha_publicacion_Campania,
    ee.Nombre_Estado_Entidad,
    cp.Descripcion_Campania,
    ac.Nombre_Area_Conocimiento,
    cp.Fecha_actualizaciom_Campania,
    cp.Programa_formacion_dirigido 
FROM
    campanias cp
INNER JOIN cuentas c ON
    cp.ID_Autor_Campania = c.ID_Cuenta
INNER JOIN usuarios u ON
    c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario
INNER JOIN programas_academicos pa ON
    cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA
INNER JOIN centros_formacion cf ON
    cp.Centro_formacion_dirigido = cf.Codigo_CF
INNER JOIN estados_entidad ee ON
    cp.Estado_Campania = ee.ID_Estado_Entidad
INNER JOIN areas_conocimiento ac ON
    ac.ID_Area_Conocimiento = cp.Area_Conocimiento
    WHERE u.Codigo_Centro_Formacion_Usuario = ?;`;


export const query_get_campania = `
    SELECT
    r.ID_Tipo_Reaccion,
	cp.ID_Campania,
	u.Nombres_Usuario,
	u.Apellidos_Usuario,
	cp.Titulo_Campania,
	pa.Nombre_PA,
	cf.Nombre_CF,
	cp.Fecha_publicacion_Campania,
	ee.Nombre_Estado_Entidad,
	cp.Descripcion_Campania,
	ac.Nombre_Area_Conocimiento,
	cp.Fecha_actualizaciom_Campania
FROM
	campanias cp
INNER JOIN cuentas c ON
	cp.ID_Autor_Campania = c.ID_Cuenta
INNER JOIN usuarios u ON
	c.ID_Usuario_Asociado = u.Numero_Documento_Identidad_Usuario
INNER JOIN programas_academicos pa ON
	cp.Programa_formacion_dirigido = pa.Ficha_caracterizacion_PA
INNER JOIN centros_formacion cf ON
	cp.Centro_formacion_dirigido = cf.Codigo_CF
INNER JOIN estados_entidad ee ON
	cp.Estado_Campania = ee.ID_Estado_Entidad
INNER JOIN areas_conocimiento ac ON
	ac.ID_Area_Conocimiento = cp.Area_Conocimiento
INNER JOIN Reacciones r ON
	cp.ID_Campania = r.ID_Campanias
WHERE
	(r.ID_Tipo_Reaccion = 1 OR r.ID_Tipo_Reaccion = 2)
	AND r.ID_Cuenta_Usuario = ?
;`;