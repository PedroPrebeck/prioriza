# Prioriza: fila de prioridade aplicada à recuperação de crédito

Pedro Azevedo | Engenharia da Computação | UniRuy Wyden | Estruturas de Dados | Prof. Heleno Cardoso

## Problema e proposta
Uma operação de cobrança precisa selecionar a próxima conta de uma carteira que recebe novos registros durante o atendimento. O protótipo simula esse fluxo com contas fictícias. A regra didática é `score = 10 * min(dias,180) + min(round(valor/10),1000)`; maior score vence e, em empate, menor ID (ordem de chegada). Não se trata de uma política real de cobrança nem de modelo preditivo.

## Como executar
Abra `index.html` em um navegador moderno. Não exige servidor, dependências ou credenciais. Insira contas, busque IDs, atenda a próxima, visualize o vetor e o heap ou execute o experimento. A carteira fica em memória e é reiniciada ao recarregar. `estruturas.js` contém as três implementações, também incorporadas ao HTML para execução independente. Com Node.js 18+ rode `node testes.js`.

## Alternativas
- Lista não ordenada: anexa ao final e percorre o vetor para encontrar o máximo; remove trocando pela última posição. Simples e eficiente na entrada, mas custosa no atendimento.
- Lista ordenada: mantém prioridade crescente e desempate no próprio comparador; busca binária identifica o ponto de inserção, seguida de deslocamentos. O máximo está no final. Boa para consultas frequentes em carteira estável, porém custosa para inserir.
- Heap binário máximo: vetor que representa uma árvore binária completa. Cada pai precede seus filhos; a inserção sobe o nó, a remoção do máximo move a última posição para a raiz e desce o nó. A ordem total não é garantida. Melhor equilíbrio para inserção e atendimento intercalados.

| Operação | Não ordenada | Ordenada | Heap |
|---|---|---|---|
| Inserir | O(1) amortizado | O(n) | O(log n)* |
| Consultar máximo | O(n) | O(1) | O(1) |
| Remover máximo | O(n) | O(1) | O(log n) |
| Buscar por ID | O(n) | O(n) | O(n) |
| Espaço | O(n) | O(n) | O(n) |

\* Considera expansão amortizada do vetor. Complexidades de pior caso para operações individuais, salvo as ressalvas de amortização. A busca binária da lista ordenada é por prioridade, não por ID.

## Experimento reproduzível
Semente 42, 1.000 registros iguais em cada estrutura. Primeiro inserção de todos, depois remoção de todos os máximos. Contamos chamadas ao comparador e escritas lógicas no vetor (inclusive deslocamentos; troca = duas escritas; pop sem escrita). Não medimos desempenho de produção.

| Estrutura | Comparações inserção | Comparações remoção | Movimentações inserção | Movimentações remoção |
|---|---:|---:|---:|---:|
| Não ordenada | 0 | 499.500 | 1.000 | 997 |
| Ordenada | 8.600 | 0 | 276.141 | 0 |
| Heap | 1.853 | 14.958 | 2.710 | 15.673 |

O heap evita o custo quadrático acumulado de varreduras ou deslocamentos quando a carteira cresce. Não é universalmente superior: se a carga for estática, uma lista ordenada previamente pode ser adequada. Para buscas frequentes por ID, pode-se adicionar um índice auxiliar, fora do escopo deste protótipo.

## Demonstração
1. Carregue 12 contas e mostre o armazenamento interno de cada ED.
2. Insira uma conta de R$ 10.000 com 180 dias de atraso; compare o topo e o rearranjo.
3. Atenda a próxima conta e confirme o mesmo ID nas três estruturas.
4. Busque um ID e rode o experimento com 1.000 contas. Compare as contagens com as complexidades teóricas.
5. Explique por que a fila de prioridade é adequada para uma carteira dinâmica.

## Validação e limites
23 cenários automatizados aprovados: vazios, tamanhos variados, ordenação de saída, desempate, operações intercaladas e entradas inválidas. A interface também foi testada em Chromium com inserção, busca, atendimento, limpeza e experimento. O sistema não possui persistência, integração externa nem dados pessoais. Os contadores de busca por ID não fazem parte do benchmark; as consultas de renderização são excluídas da contagem.

Material acadêmico: `apresentacao.pdf`. Referência conceitual: Cormen et al., Introduction to Algorithms, 4ª ed., MIT Press, 2022 (heaps e análise assintótica).
