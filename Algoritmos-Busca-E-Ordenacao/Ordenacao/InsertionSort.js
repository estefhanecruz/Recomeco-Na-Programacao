/*Insertion Sort:
Organiza um array comparando cada elemento com os anteriores, movendo os maiores para a direita e inserindo o elemento atual na posição correta.
*/
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {

        let atual = arr[i];   //O elemento a ser inserido na parte ordenada
        let j = i - 1;

        /*Move elementos da sublista ordenada que são maiores que o "atual" para uma posição à frente da sua posição atual */
        while (j >= 0 && arr[j] > atual) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = atual; //Insere o "atual" na posição correta
    }
    return arr;
}
lista = [6, 3, 5, 8, 6, 4, 8, 1, 4, 5];
console.log(insertionSort(lista));