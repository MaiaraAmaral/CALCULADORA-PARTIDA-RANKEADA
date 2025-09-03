function calcularRanking (vitorias, derrotas) {
    return vitorias - derrotas
}

function determinarNivel (nivel) {
    if (nivel <= 10) return "Ferro"
    else if (nivel <= 20) return "Bronze"
    else if (nivel <= 50) return "Prata"
    else if (nivel <= 80) return "Ouro"
    else if (nivel <= 90) return "Diamante"
    else if (nivel <= 100) return "Lendário"
    else return "Imortal"
}

let vitorias = 120
let derrotas = 10
let ranking = calcularRanking (vitorias, derrotas)
let nivel = determinarNivel (ranking)

console.log (`O herói tem de saldo ${ranking} vitórias, está no nível de ${nivel}`);