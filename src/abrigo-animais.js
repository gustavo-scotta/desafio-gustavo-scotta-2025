import { animais, brinquedosValidos } from './animais.js';
import { validarLista } from './validacao.js';
import { isSubsequence } from './utils.js';

class AbrigoAnimais {
//Verifica quais pessoas podem adotar quais animais

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Validação dos brinquedos das pessoas
    const validacaoP1 = validarLista(brinquedosPessoa1, brinquedosValidos, 'Brinquedo');
    if (validacaoP1.erro) return { erro: validacaoP1.erro };

    const validacaoP2 = validarLista(brinquedosPessoa2, brinquedosValidos, 'Brinquedo');
    if (validacaoP2.erro) return { erro: validacaoP2.erro };

    // Validação da ordem dos animais
    if (!ordemAnimais) return { erro: 'Animal inválido' };
    const ordem = ordemAnimais.split(',').map(a => a.trim());
    const setAnimais = new Set(ordem);

    if (ordem.length !== setAnimais.size) return { erro: 'Animal inválido' };
    for (const animal of ordem) {
      if (!animais[animal]) return { erro: 'Animal inválido' };
    }

    const p1Brinquedos = validacaoP1.itens;
    const p2Brinquedos = validacaoP2.itens;

    const animaisPessoa1 = [];
    const animaisPessoa2 = [];

    // Regra: cada pessoa pode adotar no máximo 2 animais
    const podeAdotar = (pessoa) => pessoa.length < 3;
    const resultado = [];

    // Função para verificar se uma pessoa atende os requisitos do animal
    const atendePessoa = (pessoaBrinquedos, animal) => {
      const dadosAnimal = animais[animal];
      return isSubsequence(dadosAnimal.brinquedos, pessoaBrinquedos, dadosAnimal.tipo);
    };

    // Função para verificar se o jabuti tem companhia
    const temCompanhia = (animalAtual, listaAnimais) => {
      return listaAnimais.some(a => a !== animalAtual);
    };

    // Loop pelos animais da ordem
    for (const animal of ordem) {
      const dadosAnimal = animais[animal];
      const p1Atende = atendePessoa(p1Brinquedos, animal);
      const p2Atende = atendePessoa(p2Brinquedos, animal);

      let dono = 'abrigo';

      if (p1Atende && p2Atende) {
        dono = 'abrigo'; // Se as duas pessoas atendem, fica no abrigo
      } else if (p1Atende) {
        if (podeAdotar(animaisPessoa1)) {
          dono = 'pessoa 1';
          animaisPessoa1.push(animal);
        }
      } else if (p2Atende) {
        if (podeAdotar(animaisPessoa2)) {
          dono = 'pessoa 2';
          animaisPessoa2.push(animal);
        }
      }

      // Regra especial: jabuti precisa de companhia
      if (animal === 'Loco' && dono !== 'abrigo') {
        const companhia = dono === 'pessoa 1' ? animaisPessoa1 : animaisPessoa2;
        if (!temCompanhia(animal, companhia)) {
          dono = 'abrigo';
          if (dono === 'pessoa 1') {
            animaisPessoa1.pop();
          } else if (dono === 'pessoa 2') {
            animaisPessoa2.pop();
          }
        }
      }

      resultado.push(`${animal} - ${dono}`);
    }

    // Ordena resultado por nome do animal
    resultado.sort((a, b) => {
      const nomeA = a.split(' - ')[0];
      const nomeB = b.split(' - ')[0];
      return nomeA.localeCompare(nomeB);
    });

    return { lista: resultado };
  }
}

export { AbrigoAnimais };