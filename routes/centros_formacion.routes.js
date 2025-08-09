import {Router} from "express"
import { actualizar_centro_formacion, eliminar_centro_formacion, mostrar_centro_formacion, mostrar_centros_formacion, registrar_centro_formacion } from "../controllers/centros_formacion.controllers.js"

let centros_formacionRouter = Router ()


centros_formacionRouter.post ("/crear-centro-formacion", registrar_centro_formacion)
centros_formacionRouter.get ("/centros-formacion", mostrar_centros_formacion)
centros_formacionRouter.get ("/centros-formacion/:id", mostrar_centro_formacion)
centros_formacionRouter.put ("/actualizar-centro-formacion", actualizar_centro_formacion)
centros_formacionRouter.delete ("/eliminar-centro-formacion/:id", eliminar_centro_formacion)

export default centros_formacionRouter;