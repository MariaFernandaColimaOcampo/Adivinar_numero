import app from "./app.js";
import "dotenv/config.js";

app.listen (process.env.PORT,() => {  //iniciamos el servidor en el puerto configurado
    console.log("Servidor corriendo en el puerto ");
});