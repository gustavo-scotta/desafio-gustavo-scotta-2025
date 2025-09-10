// Função para verificar se os brinquedos estão em subsequência exceto o jabuti
function isSubsequence(animalBrinquedos, pessoaBrinquedos, tipoAnimal) {
  if (tipoAnimal === 'jabuti') {
    return animalBrinquedos.every(b => pessoaBrinquedos.includes(b));
  }

  let i = 0;
  for (const brinquedo of pessoaBrinquedos) {
    if (brinquedo === animalBrinquedos[i]) {
      i++;
      if (i === animalBrinquedos.length) break;
    }
  }

  return i === animalBrinquedos.length;
}

export { isSubsequence };