import { useState } from "react"
import Carregamento from "./Carregamento.jsx"
import ObservadorProp from "./ObservadorProp.jsx"
import Emissor from "./Emissor.jsx"
import Ouvinte from "./Ouvinte.jsx"

// Página da Aula 06: cada exercício no seu cartão,
// na ordem da apostila.
export default function Aula06() {
  const [valor, setValor] = useState(0)

  return (
    <section id="aula06">
      <h2>useEffect e Padrão Observer</h2>

      <div className="exercicio">
        <h3>Exercício 1 — Carregamento com useEffect</h3>
        <Carregamento />
      </div>

      <div className="exercicio">
        <h3>Exercício 2 — Log quando a prop muda</h3>
        <ObservadorProp valor={valor} />
        <button type="button" onClick={() => setValor(valor + 1)}>
          Mudar a prop
        </button>
      </div>

      <div className="exercicio">
        <h3>Exercício 3 — Eventos com eventBus</h3>
        <Emissor />
        <Ouvinte />
      </div>
    </section>
  )
}
