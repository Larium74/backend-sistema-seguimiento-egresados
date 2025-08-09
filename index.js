import app from "./app.js";
import { PORT } from "./config.js";
import {comprobar_conexiondb} from "./database/connection.js"

console.log("hola");
comprobar_conexiondb ()

app.listen(PORT, () => {
    console.log(`Servidor inicializado en el puerto ${PORT}`);
});
//app.listen (4000, ()=> console.log ("Servidor inicializado en el uerto "+4000))