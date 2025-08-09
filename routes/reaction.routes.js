import {Router} from "express"
import { crear_reaction, getReactions, getTotalReactions } from "../controllers/reaction.controllers.js"

let reaction = Router ()

reaction.post ("/crear-reaction", crear_reaction)
reaction.post ("/get-reactions", getReactions)
reaction.get ("/get-total-reactions", getTotalReactions)

// routerr
export default reaction;