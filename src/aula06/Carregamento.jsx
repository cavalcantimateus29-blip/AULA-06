import { useEffect, useState } from "react"

// Exercício 1 — useEffect com array de dependências vazio.
// Simula o carregamento de um dado: depois de um tempinho,
// guarda a hora atual no estado. Como o array é vazio, o
// efeito roda só uma vez, mesmo se o componente
// re-renderizar por outro motivo (o botão prova isso).
export default function Carregamento() {
  const [hora, setHora] = useState(null)
  const [cliques, setCliques] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHora(new Date().toLocaleTimeString("pt-BR"))
    }, 1200)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div>
      {hora ? (
        <p>Dado carregado às {hora}.</p>
      ) : (
        <p>Carregando...</p>
      )}
      <p>Re-renderizações pelo botão: {cliques}. A hora não muda, porque o efeito não roda de novo.</p>
      <button type="button" onClick={() => setCliques(cliques + 1)}>
        Re-renderizar
      </button>
    </div>
  )
}
