import { useEffect, useState } from "react"
import { subscribe } from "./eventBus.js"

// Exercício 3 — componente que assina o evento e atualiza
// o próprio estado quando ele é emitido. Sem nenhuma prop
// compartilhada com o Emissor.
export default function Ouvinte() {
  const [mensagem, setMensagem] = useState("Nenhuma mensagem ainda. Clica no botão aí do lado.")

  useEffect(() => {
    const unsubscribe = subscribe("mensagem", (dados) => {
      setMensagem(dados)
    })

    return unsubscribe
  }, [])

  return <p>{mensagem}</p>
}
