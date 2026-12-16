// Exercício 3 — Padrão Observer: um canal de eventos simples.
// Quem quer ouvir usa subscribe; quem quer avisar usa emit.
// Os componentes não precisam se conhecer nem compartilhar props.
const ouvintes = new Map()

export function subscribe(evento, callback) {
  if (!ouvintes.has(evento)) {
    ouvintes.set(evento, new Set())
  }
  ouvintes.get(evento).add(callback)

  // Devolve a função de cancelar a assinatura, para usar
  // na limpeza do useEffect.
  return function unsubscribe() {
    ouvintes.get(evento)?.delete(callback)
  }
}

export function emit(evento, dados) {
  ouvintes.get(evento)?.forEach((callback) => callback(dados))
}
