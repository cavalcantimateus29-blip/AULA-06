import { emit } from "./eventBus.js"

// Exercício 3 — componente que emite o evento ao clicar.
// Ele não sabe quem está ouvindo, e nem precisa saber.
export default function Emissor() {
  function avisar() {
    emit("mensagem", `Mensagem enviada às ${new Date().toLocaleTimeString("pt-BR")}`)
  }

  return (
    <button type="button" onClick={avisar}>
      Emitir evento
    </button>
  )
}
