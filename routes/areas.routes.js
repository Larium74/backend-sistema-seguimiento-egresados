import {Router} from "express"
import { mostrar_areas } from "../controllers/areas.controllers.js"

let areas = Router ()

areas.get ("/areas_conocimiento", mostrar_areas)

export default areas;