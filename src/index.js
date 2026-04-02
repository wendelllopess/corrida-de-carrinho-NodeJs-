//Objetos dos jogodadores
const jogador1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};

const jogador2 = {
  NOME: "Yoshi",
  VELOCIDADE: 2,
  MANOBRABILIDADE: 4,
  PODER: 3,
  PONTOS: 0,
};

//Função para rolar o dado de 6 lados
async function rolarDado() {
  return Math.floor(Math.random() * 6) + 1;
}

//sortear o modo de pista aleatorio
async function blocoAleatorio() {
  //Match.random() so gera numero entre 0 e 1, por isso a quebra de numeros no switch case
  let pistaAleatoria = Math.random();
  let resultadoPista;

  switch (true) {
    case pistaAleatoria < 0.33:
      resultadoPista = "Reta";
      break;

    case pistaAleatoria < 0.66:
      resultadoPista = "Curva";
      break;

    default:
      resultadoPista = "Confronto";
  }

  return resultadoPista;
}

async function logRollResult(characterName, Block, diceResult, atribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de: ${Block} ${diceResult} + ${atribute} = ${diceResult + atribute}`,
  );
}

//Iniciar o motor de corrida
async function playRaceEngine(personagem1, personagem2) {
  for (let rodada = 1; rodada <= 5; rodada++) {
    console.log(`\n🏁 Rodada${rodada}`);

    //sorteador de bloco
    let bloco = await blocoAleatorio();
    console.log(`Bloco sortado: ${bloco}`);

    //rolar os dados
    let resultadoDado1 = await rolarDado();
    let resultadoDado2 = await rolarDado();

    //teste de habilidade
    let totalTesteHabilidade1 = 0;
    let totalTesteHabilidade2 = 0;

    if (bloco == "Reta") {
      totalTesteHabilidade1 = resultadoDado1 + personagem1.VELOCIDADE;
      totalTesteHabilidade2 = resultadoDado2 + personagem2.VELOCIDADE;

      await logRollResult(
        personagem1.NOME,
        "Velocidade",
        resultadoDado1,
        personagem2.VELOCIDADE,
      );
      await logRollResult(
        personagem2.NOME,
        "Velocidade",
        resultadoDado2,
        personagem2.VELOCIDADE,
      );

      //regra que eu acho que vai da certo e foi a mesma que o professor ensinou uhuul so faltou incrementar o ++
      if (totalTesteHabilidade1 > totalTesteHabilidade2) {
        console.log(`${personagem1.NOME} venceu e ganhou um ponto`);
        personagem1.PONTOS++;
      } else if (totalTesteHabilidade2 > totalTesteHabilidade1) {
        console.log(`${personagem2.NOME} venceu e ganhou um ponto`);
        personagem2.PONTOS++;
      } else {
        console.log("Empate dos jogadores");
      }

      console.log("-------------------------");
    }
    if (bloco == "Curva") {
      totalTesteHabilidade1 = resultadoDado1 + personagem1.MANOBRABILIDADE;
      totalTesteHabilidade2 = resultadoDado2 + personagem2.MANOBRABILIDADE;

      await logRollResult(
        personagem1.NOME,
        "Manobrabilidade",
        resultadoDado1,
        personagem1.MANOBRABILIDADE,
      );
      await logRollResult(
        personagem2.NOME,
        "Manobrabilidade",
        resultadoDado2,
        personagem2.MANOBRABILIDADE,
      );
    }
    if (bloco == "Confronto") {
      let powerResult1 = resultadoDado1 + personagem1.PODER;
      let powerResult2 = resultadoDado2 + personagem2.PODER;

      console.log(`${personagem1.NOME} confronto com ${personagem2.NOME}!🥊 `);

      await logRollResult(
        personagem1.NOME,
        "Poder",
        resultadoDado1,
        personagem1.PODER,
      );
      await logRollResult(
        personagem2.NOME,
        "Poder",
        resultadoDado2,
        personagem2.PODER,
      );

      
      if (powerResult1 > powerResult2 && personagem2.PONTOS > 0) {
        if (personagem2.PONTOS > 0) {
          console.log(
            `${personagem1.NOME} Venceu o confronto! ${personagem2.NOME} Voce perdeu um ponto hahaha`,
          );
          personagem2.PONTOS--;
        }
      }
      if (powerResult2 > powerResult1) {
        if (personagem1.PONTOS > 0) {
          console.log(
            `${personagem2.NOME} Venceu o confronto! ${personagem1.NOME} Voce perdeu um ponto hahaha`,
          );

          personagem1.PONTOS--;
        }
      }
      if (powerResult1 === powerResult2) {
        console.log("O confronto foi empatado! Ninguem perdeu ponto");
      }
    }
  }
}

//Colocar os () em volta da funcao para ser uma funcao auto invocalvel
(async function main() {
  console.log(
    `\n🏁 Corrida entre ${jogador1.NOME} e ${jogador2.NOME} começando... \n`,
  );

  await playRaceEngine(jogador1, jogador2);
})();
