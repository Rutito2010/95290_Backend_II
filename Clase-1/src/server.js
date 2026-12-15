import 'dotenv/config'
import app from './app.js'
import { connectDB } from './config.js/db.js'

const port = Number(process.env.PORT) || 8080

// Coneccion a la base de datos
connectDB().then(() => {
  console.log('DB connected')
  //inicio del app
  app.listen(port, () => {
    console.log(`Servidor en puerto ${port}`)
  })
}).catch((error) => {
  console.error('Error al conectar MongoDB', error.message)
})

//app de mensajeria o sistema no critico

//separar responsabilidades entre app y server / sistemas criticos y no criticos