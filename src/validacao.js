function validarLista(lista, validos, tipo) {
  if (!lista) return { erro: `${tipo} inválido` };

  const itens = lista.split(',').map(i => i.trim());
  const setItens = new Set(itens);

  // Se tiver duplicados
  if (itens.length !== setItens.size) {
    return { erro: `${tipo} inválido` };
  }

  // Se algum item não for válido
  for (const item of itens) {
    if (!validos.has(item)) {
      return { erro: `${tipo} inválido` };
    }
  }

  return { itens };
}

export { validarLista };