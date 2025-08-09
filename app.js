import express from "express"
import cors from "cors"
import morgan from "morgan"
import usuariosRouterRouter from "./routes/usuarios.routes.js"
import programas_academicosRouter from "./routes/programas_academicos.routes.js"
import centros_formacionRouter from "./routes/centros_formacion.routes.js"
import emailsROuter from "./routes/emails.routes.js"
import googleForms_Router from "./routes/googleforms.routes.js"
import campaniasRouter from "./routes/campanias.routes.js"
import areas_conocimiento from "./routes/areas.routes.js"
import reaction from "./routes/reaction.routes.js"

let app = express ()

app.use (express.json ())
app.use (express.urlencoded ({extended: false}))
app.use (cors ())

app.use (usuariosRouterRouter)
app.use (programas_academicosRouter)
app.use (centros_formacionRouter)
app.use (emailsROuter)
app.use (googleForms_Router)
app.use (campaniasRouter)
app.use (areas_conocimiento)
app.use (reaction)

export default app;