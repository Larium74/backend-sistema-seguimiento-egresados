import {createPool} from "mysql2/promise"
import { objectConnection } from "./objectConnection.js"

export let connectiondb = createPool (objectConnection)

export let comprobar_conexiondb = async () => {
    console.log ("Comprobando la conexión con la base de datos...")

    try {
        let estadodb = await connectiondb.getConnection ()
        console.log ("La conexión con la base de datos ha sido exitosa")
    }
    catch (error) {
        console.error ("Hubo un error durante la conexión con la base de datos "+error)
    }
}