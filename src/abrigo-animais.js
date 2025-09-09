class AbrigoAnimais {
  animais = {
    Rex: { tipo: "cão", favoritos: ["RATO", "BOLA"] },
    Mimi: { tipo: "gato", favoritos: ["BOLA", "LASER"] },
    Fofo: { tipo: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
    Zero: { tipo: "gato", favoritos: ["RATO", "BOLA"] },
    Bola: { tipo: "cão", favoritos: ["CAIXA", "NOVELO"] },
    Bebe: { tipo: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
    Loco: { tipo: "jabuti", favoritos: ["SKATE", "RATO"] }
  };

  brinquedos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const resultado = [];
    const adotados = { pessoaAdotados1: [], pessoaAdotados2: [] };

    if (ordemAnimais) {
      const arr = ordemAnimais.split(",").map(a => a.trim());
      let dupli = arr.filter((value, index) => arr.indexOf(value) !== index && arr.lastIndexOf(value) === index);
      if (dupli.length > 0) {
        return { erro: "Animal Duplicado" };
      }
    }

    if (brinquedosPessoa1) {
      const arr = brinquedosPessoa1.split(",").map(a => a.trim());
      let dupli = arr.filter((value, index) => arr.indexOf(value) !== index && arr.lastIndexOf(value) === index);
      if (dupli.length > 0) {
        return { erro: "Brinquedo Duplicado" };
      }
    }

    if (brinquedosPessoa2) {
      const arr = brinquedosPessoa2.split(",").map(a => a.trim());
      let dupli = arr.filter((value, index) => arr.indexOf(value) !== index && arr.lastIndexOf(value) === index);
      if (dupli.length > 0) {
        return { erro: "Brinquedo Duplicado" };
      }
    }
    
    try {
      const pessoa1 = brinquedosPessoa1.split(",").map(brinquedo => brinquedo.trim()); 
      const pessoa2 = brinquedosPessoa2.split(",").map(brinquedo => brinquedo.trim()); 
      const ordem = ordemAnimais.split(",").map(animal => animal.trim()); 

      if (!ordem.every(a => this.animais[a])) // CASO: O ANIMAL NÃO FAZ PARTE DA VARIAVEL BRINQUEDOS
        return { erro: "Animal inválido" };

      for (let animal of ordem) {
        const animalSelecionado = this.animais[animal];
        const verifica1 = this.verificaOrdem(animalSelecionado.favoritos, pessoa1, animal);
        const verifica2 = this.verificaOrdem(animalSelecionado.favoritos, pessoa2, animal);

        let destino = "abrigo";

        if (animalSelecionado.tipo === "gato") {
          const brinquedosUsados = []
            .concat(...adotados.pessoaAdotados1.map(a => this.animais[a].favoritos))
            .concat(...adotados.pessoaAdotados2.map(a => this.animais[a].favoritos));

          const conflito = animalSelecionado.favoritos.find(fav => brinquedosUsados.includes(fav)); //VER SE JÁ FOI USADO UM BRINQUEDO QUE O ANIMAL SELECIONADO DESEJA

          if (conflito) {
            resultado.push(`${animal} - abrigo`);
            break;
          }
        }

        if (animal === "Loco") {
          //REGRA: LOCO pode com qualquer ordem mas precisa de companhia
          if ((verifica1 && adotados.pessoaAdotados1.length > 0) && adotados.pessoaAdotados1.length < 3) {
            destino = "pessoa 1";
            adotados.pessoaAdotados1.push(animal);
          } 
          
          else if ((verifica2 && adotados.pessoaAdotados2.length > 0) && adotados.pessoaAdotados2.length < 3) {
            destino = "pessoa 2";
            adotados.pessoaAdotados2.push(animal);
          }
          
        } 
          
        else if (verifica1 && !verifica2 && adotados.pessoaAdotados1.length < 3) {
            destino = "pessoa 1";
            adotados.pessoaAdotados1.push(animal);
        } 
        
        else if (verifica2 && !verifica1 && adotados.pessoaAdotados2.length < 3) {
            destino = "pessoa 2";
            adotados.pessoaAdotados2.push(animal);
        } 
        
        else if (verifica1 && verifica2) {
            destino = "abrigo"; // CASO: AS DUAS PESSOAS PEGAREM O MESMO ANIMAL
        }

        resultado.push(`${animal} - ${destino}`);
      }

      return { 
        lista: resultado.sort() 
      };

    } catch (e) {
      return { erro: "Erro inesperado" };
    }
  }

  verificaOrdem(favoritos, pessoa, nomeAnimal) {
    let i = 0;

    if (nomeAnimal !== "Loco") {
      for (let brinquedo of pessoa) {
        if (brinquedo === favoritos[i]) {
          i++;
        }
        if (i === favoritos.length) {return true;}
      }
      return false;
    }

    // CASO: Loco
    return favoritos.every(fav => pessoa.includes(fav));
  }
}

export { AbrigoAnimais as AbrigoAnimais };
