/*SELECTION SORT

Ordena um array buscando repetidamente o menor elemento da parte não ordenada e movendo-o para o início. Ele utiliza dois loops: O externo para definir a posição atual e o interno para encontrar o menor valor restante, fazendo trocas (O(n²))
*/
function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        //Encontrar o menor elemento na parte não ordenada
        let min = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[min]) {
                min = j; //Atualiza o menor elemento
            }
        }
        if (min !== i) {
            let temp = arr[i];
            arr[i] = arr[min];
            arr[min] = temp;
        }
    }
    return arr;
}
lista = [9, 5, 7, 5, 9, 8, 5, 5, 7, 6, 1, 2, 5, 8, 6];
console.log(selectionSort(lista));