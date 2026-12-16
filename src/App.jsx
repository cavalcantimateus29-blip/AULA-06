import Aula06 from "./aula06/Aula06.jsx"

// App só monta a tela da Aula 06 de PTAC2.
export default function App() {
  return (
    <div className="pagina">
      <header className="topo">
        <h1>PTAC2 — Aula 06</h1>
        <p>useEffect e Padrão Observer</p>
      </header>
      <main>
        <Aula06 />
      </main>
      <footer className="rodape">
        <p>PTAC2 — Programação e Tecnologias para Aplicações Cliente 2</p>
      </footer>
    </div>
  )
}
