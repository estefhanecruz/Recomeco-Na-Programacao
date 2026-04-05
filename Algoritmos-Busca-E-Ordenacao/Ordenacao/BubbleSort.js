/*Funcionamento e Lógica:
O nome Bubble Sort (ordenação por bolha) deriva da maneira como os valores "borbulham" até o topo da lista.
Mecânica: O algoritmo percorre a lista repetidamente, comparando valores adjacentes e trocando-os de lugar caso não estejam na ordem correta.
Conclusão da tarefa: O processo exige múltiplas passagens pela lista. O algoritmo só identifica que a lista está totalmente ordenada quando completa uma passagem inteira sem realizar nenhuma troca */

const lista = [3, 1, 7, 9, 4];
let trocou;
let aux;

do {
    trocou = false
    for (let i = 0; i < lista.length - 1; i++) {
        if (lista[i] > lista[i + 1]) {
            aux = lista[i];
            lista[i] = lista[i + 1];
            lista[i + 1] = aux
            trocou = true
        }
    }
}
while (trocou);
console.log(lista)


