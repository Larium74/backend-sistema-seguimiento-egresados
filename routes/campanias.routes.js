import {Router} from "express"
import { crear_campania, eliminar_campania, mostrar_campania_usuario, mostrar_campanias_recientes, mostrar_todas_campanias, campanias_por_usuario, mostrar_campanias_usuario_simple, mostrar_campanias_usuario_simple_total, mostrar_campanias_usuario_simple_centro } from "../controllers/campanias.controllers.js"

let campaniasRouter = Router ()

campaniasRouter.post ("/crear-camp/:email_cuenta", crear_campania)
campaniasRouter.get ("/campanias-usuario/:id_pa/:id_areac", mostrar_campania_usuario)
campaniasRouter.get ("/campanias-recientes/:emailU", mostrar_campanias_recientes)
campaniasRouter.delete ("/eliminar-campania/:id_campania", eliminar_campania)
campaniasRouter.get ("/todas-campanias", mostrar_todas_campanias)
campaniasRouter.post ("/campanias_por_usuario", campanias_por_usuario)
campaniasRouter.post ("/campanias-usuario-simple", mostrar_campanias_usuario_simple)
campaniasRouter.post ("/campanias-usuario-simple-total", mostrar_campanias_usuario_simple_total)
campaniasRouter.post ("/campanias-usuario-simple_centro", mostrar_campanias_usuario_simple_centro)

export default campaniasRouter;