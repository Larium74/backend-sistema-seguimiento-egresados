import {Router} from "express"
import { actualizar_programa_academico, eliminar_programa_academico, mostrar_egresados_programa_academico, mostrar_programa_academico, mostrar_programas_academicos, mostrar_programas_academicos_recientes, mostrar_tecnicos_activos, mostrar_tecnologos_activos, registrar_programa_academico } from "../controllers/programas_academicos.controllers.js"

let programas_academicosRouter = Router ()

programas_academicosRouter.post ("/crear-programa-academico", registrar_programa_academico)
programas_academicosRouter.get ("/programas-academicos", mostrar_programas_academicos)
programas_academicosRouter.get ("/programa-academico/:id", mostrar_programa_academico)
programas_academicosRouter.put ("/actualizar-programa_academico/:id", actualizar_programa_academico)
programas_academicosRouter.delete ("/eliminar-programa_academico/:id", eliminar_programa_academico)
programas_academicosRouter.get ("/tecnicos-activos", mostrar_tecnicos_activos)
// programas_academicosRouter.get ("/tecnicos-inactivos", mostrar_tecnicos_inactivos)
programas_academicosRouter.get ("/tecnologos-activos", mostrar_tecnologos_activos)
// programas_academicosRouter.get ("/tecnologos-inactivos", mostrar_tecnologos_inactivos)
programas_academicosRouter.get ("", mostrar_programas_academicos_recientes)
programas_academicosRouter.get ("/egresados-pa/:id_programa_academico", mostrar_egresados_programa_academico)


export default programas_academicosRouter;