const playero01 = {
    NOME: "PEACH",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 2,
    PONTOS: 0
};

const playero02 = {
    NOME: "YOSHI",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 4,
    PODER: 3,
    PONTOS: 0
};

// Função assincrona que retorna numeros aleatorios de 1 a 6
async function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

// Função para sortear o bloco da partida
async function getRandomBlock() {
    let random = await rollDice();
    let result = "";
    switch (true) {
        case random < 3:
            result = "RETA"
            break;
        case random < 6:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
            break;
    }
    return result;
}

// Função de log dos resultados das rodadas
async function logRollResult(characterName, block, diceResult, attribute) {
    console.log(`${characterName} rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`);
}

// Função para a criação do motor do nosso jogo
async function playRaceEngine(character01, character02) {
    for (let round = 1; round <= 5; ++round) {
        console.log(`Rodada ${round}`);

        // sortear bloco
        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`);

        // Rola dados
        let diceResult01 = await rollDice();
        let diceResult02 = await rollDice();

        // teste de habilidade
        let totalTestSkills01 = 0;
        let totalTestSkills02 = 0;

        if (block === "RETA") {
            totalTestSkills01 = diceResult01 + character01.VELOCIDADE;
            totalTestSkills02 = diceResult02 + character02.VELOCIDADE;
            await logRollResult(playero01.NOME, "velocidade", diceResult01, character01.VELOCIDADE);
            await logRollResult(playero02.NOME, "velocidade", diceResult02, character02.VELOCIDADE);
        }

        if (block === "CURVA") {
            totalTestSkills01 = diceResult01 + character01.MANOBRABILIDADE;
            totalTestSkills02 = diceResult02 + character02.MANOBRABILIDADE;
            await logRollResult(playero01.NOME, "manobrabilidade", diceResult01, character01.MANOBRABILIDADE);
            await logRollResult(playero02.NOME, "manobrabilidade", diceResult02, character02.MANOBRABILIDADE);
        }

        if (block === "CONFRONTO") {
            let powerResult01 = diceResult01 + character01.PODER;
            let powerResult02 = diceResult02 + character02.PODER;
            await logRollResult(playero01.NOME, "poder", diceResult01, character01.PODER);
            await logRollResult(playero02.NOME, "poder", diceResult02, character02.PODER);

            let hullOrPump = await rollDice();

            if (powerResult01 > powerResult02 && character02.PONTOS > 0) {
                if (character02.PONTOS <= 1 && hullOrPump > 4) {
                    console.log(`${character01.NOME} ganhou o confronto com ${hullOrPump > 4 ? "bomba" : "casco"}! Mas ${character02.NOME} tem ${character02.PONTOS} pontos, sendo assim permanecera com ${character02.PONTOS} ponto(s)!\n-------------------------------------------------------------`);
                } else {
                    console.log(`${character01.NOME} ganhou o confronto com ${hullOrPump > 4 ? "bomba" : "casco"}! ${character02.NOME} perdou ${hullOrPump > 4 ? 2 : 1} ponto(s)!\n-------------------------------------------------------------\n`);
                    character02.PONTOS -= hullOrPump > 4 ? 2 : 1;
                }
            } else if (powerResult01 > powerResult02 && character02.PONTOS === 0) {
                console.log(`${character01.NOME} ganhou o confronto! Mas ${character02.NOME} tem ${character02.PONTOS} pontos, sendo assim permanecera com ${character02.PONTOS} ponto(s)!\n-------------------------------------------------------------`);
            }

            if (powerResult02 > powerResult01 && character01.PONTOS > 0) {
                if (character01.PONTOS <= 1 && hullOrPump > 4) {
                    console.log(`${character02.NOME} ganhou o confronto com ${hullOrPump > 4 ? "bomba" : "casco"}! Mas ${character01.NOME} tem ${character01.PONTOS} ponto(s), sendo assim permanecera com ${character01.PONTOS} ponto(s)!\n-------------------------------------------------------------`);
                } else {
                    console.log(`${character02.NOME} ganhou o confronto com ${hullOrPump > 4 ? "bomba" : "casco"}! ${character01.NOME} perdou ${hullOrPump > 4 ? 2 : 1} ponto(s)!\n-------------------------------------------------------------\n`);
                    character01.PONTOS -= hullOrPump > 4 ? 2 : 1;
                }
            } else if (powerResult02 > powerResult01 && character01.PONTOS === 0) {
                console.log(`${character02.NOME} ganhou o confronto! Mas ${character01.NOME} tem ${character01.PONTOS} pontos, sendo assim permanecera com ${character01.PONTOS} ponto(s)!\n-------------------------------------------------------------`);
            }

            console.log(powerResult01 === powerResult02 ? "Confronto empatado! Nenhum ponto foi perdido\n-------------------------------------------------------------\n" : "");
        }

        if (totalTestSkills01 > totalTestSkills02) {
            console.log(`${character01.NOME} marcou um ponto!\n-------------------------------------------------------------\n`);
            ++playero01.PONTOS;
        } else if (totalTestSkills02 > totalTestSkills01) {
            console.log(`${character02.NOME} marcou um ponto!\n-------------------------------------------------------------\n`);
            ++playero02.PONTOS;
        } else if (totalTestSkills01 === totalTestSkills02 && (totalTestSkills01 > 0 || totalTestSkills02 > 0)) {
            console.log(`${character01.NOME} e ${character02.NOME} empataram! Nenhum perdou ou ganhou pontos!\n-------------------------------------------------------------\n`);
        }
    }
}

// Função que declarará o vencedor
async function declareWinner(character01, character02) {
    console.log(`Resultado Final: \n${character01.NOME}: ${character01.PONTOS} \n${character02.NOME}: ${character02.PONTOS}\n`);

    if (character01.PONTOS > character02.PONTOS) {
        console.log(`${character01.NOME} venceu a corrida! Parabéns!`);
    } else if (character02.PONTOS > character01.PONTOS) {
        console.log(`${character02.NOME} venceu a corrida! Parabéns!`);
    } else console.log("Jogadores empataram!")

}

// Função principal
(async function main() {
    console.log(`Começando a corrida entre ${playero01.NOME} e ${playero02.NOME}\n`);
    await playRaceEngine(playero01, playero02);
    await declareWinner(playero01, playero02);
})();