export const query_crear_centro_formacion = `INSERT INTO centros_formacion (Codigo_CF, Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF) VALUES (?, ?, ?, ?, ?)`
export const query_mostrar_centros_formacion = `SELECT Codigo_CF, Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF FROM centros_formacion`;
export const query_mostrar_centro_formacion = `SELECT Codigo_CF, Nombre_CF, Descripcion_CF, ID_Ciudad_CF, Anio_creacion_CF FROM centros_formacion WHERE Codigo_CF = ?`;
export const query_actualizar_centro_formacion = `UPDATE centros_formacion SET Nombre_CF = ?, Descripcion_CF = ?, ID_Ciudad_CF = ?, Anio_creacion_CF = ? WHERE Codigo_CF = ?`;
export const query_eliminar_centro_formacion = `DELETE FROM centros_formacion WHERE Codigo_CF = ?`;
