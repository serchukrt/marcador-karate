import { io } from "socket.io-client"
import { useState, useEffect } from "react"


const socket = io("http://localhost:3000")

function App() {
  const [conectado, setConectado] = useState(false)
  useEffect(() => {
    function alConectar() {
      setConectado(true)
    }
    function alDesconectar() {
      setConectado(false)
    }

    socket.on("connect", alConectar)
    socket.on("disconnect", alDesconectar)

    return () => {
      socket.off("connect", alConectar)
      socket.off("disconnect", alDesconectar)
    }
  }, [])
  const texto = conectado ? "Conectado" : "Desconectado"


  return (
    <>
      <h1>Marcador de karate</h1>
      <p>{texto}</p>
    </>
  )
}
export default App