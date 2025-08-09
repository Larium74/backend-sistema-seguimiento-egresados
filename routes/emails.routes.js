import {Router} from "express"
import { registrar_email, mostrar_correos_recientes, mostrar_todos_correos, mostrar_correos_recientes_user_simple, mostrar_correos_recientes_user_simple_count } from "../controllers/emails.controllers.js";

let emailsROuter = Router ()

emailsROuter.post ("/registro-email", registrar_email)
emailsROuter.get ("/emails-recientes/:emailU", mostrar_correos_recientes)
emailsROuter.get ("/emails/:emailU", mostrar_todos_correos)
emailsROuter.get ("/emails-recientes-simple/:emailU", mostrar_correos_recientes_user_simple)
emailsROuter.get ("/emails-recientes-simple_count/:emailU", mostrar_correos_recientes_user_simple_count)


export default emailsROuter;