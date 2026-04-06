quando usar cada algoritmo
vantagens/desvantagens de cada um

Algoritmos de busca (linear, binária) encontram dados, enquanto os de ordenação (bubble, quick, merge) organizam elementos. 
A busca binária é superior para dados ordenados (O(log n)), e métodos como Merge/Quick Sort são mais rápidos (O(n log n)) que métodos simples (O(n²)) para grandes volumes de dados.


# Comparação Geral de Algoritmos:
## Algoritmos de Busca:
- Busca Linear (Linear Search): Verifica elemento por elemento. Eficiente para - listas pequenas ou não ordenadas. Complexidade (O(n)).

- Busca Binária (Binary Search): Divide o vetor ao meio repetidamente. Requer lista ordenada. Muito eficiente para grandes conjuntos de dados. Complexidade (O(log n)).

## Algoritmos de Ordenação:
- Bubble Sort: Simples, troca elementos adjacentes. Lento para grandes listas (O(n²)).

- Insertion Sort: Insere elementos no local correto. Bom para listas pequenas ou parcialmente ordenadas (O(n²)).

- Selection Sort: Seleciona o menor elemento e troca de posição. Simples, mas ineficiente (O(n²)).

- Quick Sort: Divide e conquista, eficiente em média (O(n log n)), mas pode piorar dependendo do pivô.

- Merge Sort: Divide e conquista, garante (O(nlogn))mesmo em piores casos, sendo estável e previsível.


# Diferenças Chave e Aplicações:

## Objetivo: 
- Busca localiza (ex: encontrar CPF), Ordenação reorganiza (ex: classificar lista por nome).

## Complexidade:
- Busca binária é geralmente a mais rápida para consulta. Para ordenação, Quick/Merge Sort superam os métodos simples (Bubble/Insertion) em alta escala.

## Contexto: 
- Se busca for rara, ordenar é desperdício. Se buscas forem frequentes, compensa ordenar uma vez e buscar várias vezes com busca binária.

Para comparações práticas de desempenho, algoritmos como QuickSort e MergeSort são amplamente utilizados em bibliotecas padrão de linguagens de programação devido à sua eficiência.

