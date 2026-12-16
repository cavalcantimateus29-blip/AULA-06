# PTAC2 — Aula 06: useEffect e Padrão Observer

Trabalho da Aula 06 de PTAC2 (Programação e Tecnologias para Aplicações Cliente 2), feito com React + Vite. Cada exercício fica no seu arquivo em `src/aula06/`.

## Como rodar

```bash
npm install
npm run dev
```

Depois abra o endereço que o Vite mostrar no terminal (normalmente http://localhost:5173).

## Exercícios

1. **Carregamento** (`Carregamento.jsx`) — `useEffect` com array de dependências vazio simulando o carregamento de um dado (a hora atual, depois de um delay, com `clearTimeout` na limpeza). O botão "Re-renderizar" prova que o efeito roda uma única vez: a hora não muda.
2. **ObservadorProp** (`ObservadorProp.jsx`) — recebe a prop `valor` e usa `useEffect` com ela nas dependências para logar no console na primeira renderização e sempre que ela mudar. O log também aparece na tela.
3. **eventBus** (`eventBus.js`, `Emissor.jsx`, `Ouvinte.jsx`) — módulo com `subscribe` e `emit`. O `Emissor` emite um evento ao clicar e o `Ouvinte`, sem relação de pai/filho e sem props compartilhadas, assina o evento e atualiza o próprio estado. A assinatura é cancelada na limpeza do `useEffect`.
