export let mensaje_aviso_nueva_campania = {
    asunto: (titulocamp)=>  `¡Una nueva Campaña para ti! ${titulocamp}`,
    contenido: (titulocamp) => `Ingresa al aplicativo SSE y descubre sobre: ${titulocamp}`,
    mensaje_backend: "Los emails de aviso se han enviado exitosamente"
}