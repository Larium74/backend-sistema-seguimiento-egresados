import {Router} from "express"
import { actulizar_usuario, eliminar_usuario, login_usuario, mostrar_datos_perfil_usuario, mostrar_nombre, mostrar_usuario, mostrar_usuarios, recuperar_contrasenia, registrar_clientes} from "../controllers/cuentas.controllers.js"
import {verificarToken} from "../utils/jwt.js"
import {forget_password, verify_email, reset_password} from "../controllers/forget_password.js"
let usuariosRouter = Router ()

usuariosRouter.post ("/registro", registrar_clientes)
usuariosRouter.post ("/login", login_usuario)
usuariosRouter.post ("/recuperar-contrasenia", recuperar_contrasenia)
usuariosRouter.get ("/usuarios", mostrar_usuarios)
usuariosRouter.get ("/usuarios/:email", mostrar_usuario)
usuariosRouter.put ("/actualizar-usuario/:id", actulizar_usuario)
usuariosRouter.delete ("/eliminar-usuario/:id", eliminar_usuario)
usuariosRouter.get("/nombre/:emailU", mostrar_nombre);
usuariosRouter.get ("/datos-usuario/:email", mostrar_datos_perfil_usuario)
usuariosRouter.post ("/forget_password", forget_password)
usuariosRouter.post ("/verify_email", verify_email)
usuariosRouter.post ("/reset_password", reset_password)




export default usuariosRouter;