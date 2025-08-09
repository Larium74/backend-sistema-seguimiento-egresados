import {Router} from "express"
import {registrar_googleForms, mostrar_formulariosGoogle_recientes} from "../controllers/googleforms.controllers.js"


let googleForms_Router = Router ()

googleForms_Router.post ("/registro-googleform/:emailU", registrar_googleForms)
googleForms_Router.get("/formsg-recientes/:emailU", mostrar_formulariosGoogle_recientes);


export default googleForms_Router;