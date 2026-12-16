import { useEffect, useState } from "react"

// Exercício 2 — useEffect com a prop no array de dependências.
// Loga no console na primeira renderização e toda vez que
// a prop muda. Nem mais, nem menos. O log também aparece
// na tela, para conferir sem abrir o console.
export default function ObservadorProp({ valor }) {
  const [logs, setLogs] = useState([])

  useEffect(() => {
    console.log("prop mudou para:", valor)
    setLogs((anteriores) => [...anteriores, `prop mudou para: ${valor}`])
  }, [valor])

  return (
    <div>
      <p>Valor atual da prop: {valor}</p>
      <ol className="saida">
        {logs.map((linha, indice) => (
          <li key={indice}>{linha}</li>
        ))}
      </ol>
    </div>
  )
}
