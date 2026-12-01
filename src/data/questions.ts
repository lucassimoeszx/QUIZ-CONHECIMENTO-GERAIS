import { Difficulty, Question } from '../types/quiz';

export const QUESTIONS: Question[] = [
  // =========================================================
  // 1. DESENVOLVIMENTO WEB & REACT
  // =========================================================
  {
    id: 'web-f-1',
    categoryId: 'web-react',
    difficulty: 'facil',
    prompt: 'Qual hook do React é utilizado para gerenciar estado local em um componente funcional?',
    options: ['useEffect', 'useState', 'useMemo', 'useRef'],
    correctIndex: 1,
    explanation:
      'O hook useState retorna um par contendo o valor atual do estado e uma função para atualizá-lo, disparando uma nova renderização.',
  },
  {
    id: 'web-f-2',
    categoryId: 'web-react',
    difficulty: 'facil',
    prompt: 'Em HTML5, qual tag semântica representa o conteúdo principal e único de uma página?',
    options: ['<section>', '<article>', '<main>', '<div role="body">'],
    correctIndex: 2,
    explanation:
      'A tag <main> delimita o conteúdo principal do documento, auxiliando leitores de tela e mecanismos de busca.',
  },
  {
    id: 'web-f-3',
    categoryId: 'web-react',
    difficulty: 'facil',
    prompt: 'Em CSS, qual propriedade controla o espaçamento interno entre o conteúdo e a borda de um elemento?',
    options: ['margin', 'gap', 'padding', 'border-spacing'],
    correctIndex: 2,
    explanation:
      'padding define o preenchimento interno do elemento, enquanto margin define o espaçamento externo.',
  },
  {
    id: 'web-f-4',
    categoryId: 'web-react',
    difficulty: 'facil',
    prompt: 'Qual atributo é obrigatório ao renderizar listas de elementos no React para otimizar a reconciliação?',
    options: ['id', 'index', 'key', 'ref'],
    correctIndex: 2,
    explanation:
      'A prop key ajuda o React a identificar quais itens foram alterados, adicionados ou removidos entre renderizações.',
  },
  {
    id: 'web-m-1',
    categoryId: 'web-react',
    difficulty: 'medio',
    prompt: 'Qual é o comportamento do hook useEffect quando passamos um array de dependências vazio []?',
    options: [
      'Executa a cada renderização do componente.',
      'Executa apenas uma vez após a montagem inicial do componente.',
      'Nunca é executado.',
      'Executa apenas quando o componente é desmontado.',
    ],
    correctIndex: 1,
    explanation:
      'Com um array de dependências vazio [], o efeito roda uma única vez após a primeira renderização (montagem), e sua função de limpeza roda na desmontagem.',
  },
  {
    id: 'web-m-2',
    categoryId: 'web-react',
    difficulty: 'medio',
    prompt: 'Em TypeScript, qual utilitário transforma todas as propriedades de um tipo T em opcionais?',
    options: ['Required<T>', 'Readonly<T>', 'Partial<T>', 'Pick<T, K>'],
    correctIndex: 2,
    explanation:
      'Partial<T> cria um novo tipo onde todas as propriedades de T recebem o modificador opcional (?).',
  },
  {
    id: 'web-m-3',
    categoryId: 'web-react',
    difficulty: 'medio',
    prompt: 'Qual código de status HTTP indica que uma requisição foi bem-sucedida e um novo recurso foi criado?',
    options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
    correctIndex: 1,
    explanation:
      'O status 201 Created confirma que a requisição teve sucesso e resultou na criação de um ou mais novos recursos.',
  },
  {
    id: 'web-m-4',
    categoryId: 'web-react',
    difficulty: 'medio',
    prompt: 'Para que serve o hook useRef no React sem causar novas renderizações?',
    options: [
      'Substituir o useState em formulários controlados.',
      'Armazenar uma referência mutável que persiste durante todo o ciclo de vida do componente.',
      'Memorizar cálculos pesados automaticamente.',
      'Compartilhar estado global entre rotas.',
    ],
    correctIndex: 1,
    explanation:
      'useRef mantém um objeto { current } mutável entre renderizações. Alterar .current não dispara re-renderização, sendo ideal para referenciar nós do DOM ou timers.',
  },
  {
    id: 'web-d-1',
    categoryId: 'web-react',
    difficulty: 'dificil',
    prompt: 'Qual é a principal função do algoritmo React Fiber introduzido no React 16?',
    options: [
      'Compilar JSX diretamente para WebAssembly.',
      'Permitir renderização incremental, dividindo o trabalho em unidades pausáveis e priorizáveis.',
      'Substituir o Virtual DOM por manipulação direta de Shadow DOM.',
      'Eliminar a necessidade de bundlers como Vite ou Webpack.',
    ],
    correctIndex: 1,
    explanation:
      'O React Fiber reescreveu o reconciliador para permitir renderização assíncrona/incremental, pausando e retomando tarefas para manter a UI responsiva.',
  },
  {
    id: 'web-d-2',
    categoryId: 'web-react',
    difficulty: 'dificil',
    prompt: 'Em TypeScript, o que caracteriza um "Discriminated Union" (União Discriminada)?',
    options: [
      'Um tipo que herda de múltiplas classes abstratas.',
      'Uma união de tipos de objetos que compartilham uma propriedade literal comum usada para estreitamento de tipo.',
      'Qualquer tipo genérico com restrição extends keyof.',
      'Um enum numérico convertido em string em tempo de execução.',
    ],
    correctIndex: 1,
    explanation:
      'Discriminated Unions usam uma propriedade discriminante (ex: status: "loading" | "success") para que o TypeScript faça narrowing seguro em blocos switch/if.',
  },
  {
    id: 'web-d-3',
    categoryId: 'web-react',
    difficulty: 'dificil',
    prompt: 'Qual cabeçalho HTTP de resposta é essencial para que um navegador permita requisições CORS com credenciais (cookies)?',
    options: [
      'Access-Control-Allow-Origin: *',
      'Access-Control-Allow-Credentials: true com origem explícita',
      'X-Frame-Options: SAMEORIGIN',
      'Content-Security-Policy: default-src *',
    ],
    correctIndex: 1,
    explanation:
      'Quando credentials estão incluídas, o servidor deve responder com Access-Control-Allow-Credentials: true e especificar a origem exata (não pode usar *).',
  },
  {
    id: 'web-d-4',
    categoryId: 'web-react',
    difficulty: 'dificil',
    prompt: 'O que acontece no Event Loop do JavaScript quando uma Promise é resolvida durante a execução de um callback de setTimeout?',
    options: [
      'A microtask da Promise executa antes da próxima macrotask na fila.',
      'A macrotask seguinte sempre executa antes da microtask.',
      'Promises são executadas em uma thread separada via Web Workers.',
      'O setTimeout é cancelado automaticamente.',
    ],
    correctIndex: 0,
    explanation:
      'Após cada macrotask (como um callback de setTimeout), o Event Loop esvazia completamente a fila de microtasks (como callbacks .then de Promises) antes de iniciar a próxima macrotask.',
  },

  // =========================================================
  // 2. ALGORITMOS & ESTRUTURAS DE DADOS
  // =========================================================
  {
    id: 'alg-f-1',
    categoryId: 'algoritmos',
    difficulty: 'facil',
    prompt: 'Qual estrutura de dados segue o princípio LIFO (Last In, First Out)?',
    options: ['Fila (Queue)', 'Pilha (Stack)', 'Lista Ligada', 'Tabela Hash'],
    correctIndex: 1,
    explanation:
      'Em uma Pilha (Stack), o último elemento inserido (push) é sempre o primeiro a ser removido (pop).',
  },
  {
    id: 'alg-f-2',
    categoryId: 'algoritmos',
    difficulty: 'facil',
    prompt: 'Qual é a complexidade de tempo da busca binária em um array ordenado de N elementos?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 1,
    explanation:
      'A busca binária divide o espaço de busca pela metade a cada comparação, resultando em complexidade logarítmica O(log N).',
  },
  {
    id: 'alg-f-3',
    categoryId: 'algoritmos',
    difficulty: 'facil',
    prompt: 'Qual estrutura é mais adequada para implementar uma fila de impressão (quem chega primeiro é atendido primeiro)?',
    options: ['Pilha', 'Fila (Queue)', 'Árvore Binária', 'Grafo Não Direcionado'],
    correctIndex: 1,
    explanation:
      'A Fila (Queue) segue o princípio FIFO (First In, First Out), garantindo atendimento na ordem de chegada.',
  },
  {
    id: 'alg-f-4',
    categoryId: 'algoritmos',
    difficulty: 'facil',
    prompt: 'Qual é a complexidade de acesso a um elemento pelo índice em um array contíguo?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N²)'],
    correctIndex: 0,
    explanation:
      'O endereço de memória é calculado diretamente a partir do índice e do endereço base, tornando o acesso constante O(1).',
  },
  {
    id: 'alg-m-1',
    categoryId: 'algoritmos',
    difficulty: 'medio',
    prompt: 'Qual algoritmo de ordenação possui complexidade O(N log N) garantida mesmo no pior caso?',
    options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'],
    correctIndex: 2,
    explanation:
      'O Merge Sort sempre divide o vetor ao meio e intercala ordenadamente, garantindo O(N log N) no melhor, médio e pior caso.',
  },
  {
    id: 'alg-m-2',
    categoryId: 'algoritmos',
    difficulty: 'medio',
    prompt: 'Qual algoritmo é classicamente usado para encontrar o menor caminho em um grafo sem pesos (arestas unitárias)?',
    options: [
      'Busca em Largura (BFS)',
      'Busca em Profundidade (DFS)',
      'Algoritmo de Kruskal',
      'Ordenação Topológica',
    ],
    correctIndex: 0,
    explanation:
      'A Busca em Largura (BFS) explora os vértices por camadas de distância a partir da origem, encontrando o caminho mínimo em grafos não ponderados.',
  },
  {
    id: 'alg-m-3',
    categoryId: 'algoritmos',
    difficulty: 'medio',
    prompt: 'Em uma Árvore Binária de Busca (BST), qual percurso visita os nós em ordem crescente?',
    options: ['Pré-ordem (Pre-order)', 'Em-ordem (In-order)', 'Pós-ordem (Post-order)', 'Em nível (Level-order)'],
    correctIndex: 1,
    explanation:
      'O percurso Em-ordem visita subárvore esquerda, raiz e subárvore direita, produzindo os valores em ordem crescente em uma BST.',
  },
  {
    id: 'alg-m-4',
    categoryId: 'algoritmos',
    difficulty: 'medio',
    prompt: 'Qual é a complexidade média de inserção e busca em uma Tabela Hash bem dimensionada?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 0,
    explanation:
      'Com uma boa função hash e fator de carga controlado, inserções e buscas ocorrem em tempo médio constante O(1).',
  },
  {
    id: 'alg-d-1',
    categoryId: 'algoritmos',
    difficulty: 'dificil',
    prompt: 'Por que o algoritmo de Dijkstra não garante o caminho mínimo quando há arestas com pesos negativos?',
    options: [
      'Porque ele entra em loop infinito em grafos direcionados.',
      'Porque assume que adicionar arestas nunca reduz o custo acumulado do caminho.',
      'Porque exige uma matriz de adjacência simétrica.',
      'Porque utiliza uma pilha em vez de fila de prioridade.',
    ],
    correctIndex: 1,
    explanation:
      'Dijkstra faz uma escolha gulosa fechando o vértice de menor distância atual. Pesos negativos podem tornar um caminho futuro mais barato que um vértice já fechado.',
  },
  {
    id: 'alg-d-2',
    categoryId: 'algoritmos',
    difficulty: 'dificil',
    prompt: 'Quais duas propriedades fundamentais um problema deve ter para ser resolvido com Programação Dinâmica?',
    options: [
      'Divisão e conquista com subproblemas independentes.',
      'Subestrutura ótima e sobreposição de subproblemas.',
      'Escolha gulosa local e ordenação prévia.',
      'Grafo acíclico e pesos positivos.',
    ],
    correctIndex: 1,
    explanation:
      'Programação Dinâmica aplica-se quando a solução ótima global deriva de soluções ótimas de subproblemas (subestrutura ótima) que se repetem (sobreposição).',
  },
  {
    id: 'alg-d-3',
    categoryId: 'algoritmos',
    difficulty: 'dificil',
    prompt: 'Qual estrutura de dados permite consultar e atualizar somas de prefixo em um array de tamanho N em tempo O(log N)?',
    options: ['Lista Duplamente Ligada', 'Fenwick Tree (Binary Indexed Tree)', 'Heap Binário Máximo', 'Trie'],
    correctIndex: 1,
    explanation:
      'A Fenwick Tree (ou Segment Tree) permite consultas de intervalo/prefixo e atualizações pontuais em O(log N).',
  },
  {
    id: 'alg-d-4',
    categoryId: 'algoritmos',
    difficulty: 'dificil',
    prompt: 'Qual é a complexidade amortizada das operações Find e Union em um Union-Find com compressão de caminho e união por rank?',
    options: ['O(log N)', 'O(α(N)) — inversa de Ackermann', 'O(√N)', 'O(1) estrito sem amortização'],
    correctIndex: 1,
    explanation:
      'Combinando path compression e union by rank, o tempo amortizado é O(α(N)), onde α é a função inversa de Ackermann (praticamente constante para qualquer N realista).',
  },

  // =========================================================
  // 3. BANCO DE DADOS & SQL
  // =========================================================
  {
    id: 'db-f-1',
    categoryId: 'banco-dados',
    difficulty: 'facil',
    prompt: 'Qual comando SQL é usado para recuperar dados de uma tabela?',
    options: ['GET', 'SELECT', 'FETCH', 'EXTRACT'],
    correctIndex: 1,
    explanation:
      'SELECT é a instrução padrão da linguagem SQL (DQL) para consultar e retornar registros de tabelas.',
  },
  {
    id: 'db-f-2',
    categoryId: 'banco-dados',
    difficulty: 'facil',
    prompt: 'Qual restrição garante que uma coluna identifique unicamente cada linha de uma tabela e não aceite valores nulos?',
    options: ['FOREIGN KEY', 'INDEX', 'PRIMARY KEY', 'CHECK'],
    correctIndex: 2,
    explanation:
      'A PRIMARY KEY (chave primária) impõe unicidade e obrigatoriedade (NOT NULL) para identificar cada registro.',
  },
  {
    id: 'db-f-3',
    categoryId: 'banco-dados',
    difficulty: 'facil',
    prompt: 'Qual cláusula SQL é utilizada para filtrar registros antes de qualquer agrupamento?',
    options: ['HAVING', 'WHERE', 'GROUP BY', 'ORDER BY'],
    correctIndex: 1,
    explanation:
      'WHERE filtra linhas individuais antes da agregação, enquanto HAVING filtra grupos criados pelo GROUP BY.',
  },
  {
    id: 'db-f-4',
    categoryId: 'banco-dados',
    difficulty: 'facil',
    prompt: 'Qual tipo de JOIN retorna apenas os registros que possuem correspondência em ambas as tabelas?',
    options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'],
    correctIndex: 2,
    explanation:
      'O INNER JOIN retorna somente as linhas em que a condição de junção é satisfeita nas duas tabelas.',
  },
  {
    id: 'db-m-1',
    categoryId: 'banco-dados',
    difficulty: 'medio',
    prompt: 'No acrônimo ACID para transações em bancos relacionais, o que significa a letra "I"?',
    options: ['Integridade', 'Indexação', 'Isolamento', 'Imutabilidade'],
    correctIndex: 2,
    explanation:
      'ACID significa Atomicidade, Consistência, Isolamento e Durabilidade. O Isolamento garante que transações concorrentes não interfiram entre si.',
  },
  {
    id: 'db-m-2',
    categoryId: 'banco-dados',
    difficulty: 'medio',
    prompt: 'Qual é o principal objetivo da Terceira Forma Normal (3FN) na modelagem relacional?',
    options: [
      'Eliminar chaves primárias compostas.',
      'Remover dependências transitivas entre atributos não-chave.',
      'Duplicar colunas para acelerar consultas analíticas.',
      'Converter todas as tabelas em documentos JSON.',
    ],
    correctIndex: 1,
    explanation:
      'Uma tabela está na 3FN quando está na 2FN e nenhum atributo não-chave depende transitivamente de outro atributo não-chave.',
  },
  {
    id: 'db-m-3',
    categoryId: 'banco-dados',
    difficulty: 'medio',
    prompt: 'Qual é a principal desvantagem de criar índices em excesso em uma tabela muito movimentada?',
    options: [
      'As consultas SELECT ficam mais lentas.',
      'Operações de INSERT, UPDATE e DELETE ficam mais lentas e consomem mais armazenamento.',
      'A chave primária deixa de funcionar.',
      'O banco perde a conformidade com SQL padrão.',
    ],
    correctIndex: 1,
    explanation:
      'Índices aceleram leituras (SELECT), mas cada escrita precisa atualizar as estruturas dos índices, aumentando o custo de gravação e espaço em disco.',
  },
  {
    id: 'db-m-4',
    categoryId: 'banco-dados',
    difficulty: 'medio',
    prompt: 'Qual comando SQL remove todos os registros de uma tabela rapidamente, sem registrar cada linha individualmente no log de desfazer na maioria dos SGBDs?',
    options: ['DELETE FROM tabela', 'DROP TABLE tabela', 'TRUNCATE TABLE tabela', 'REMOVE ALL'],
    correctIndex: 2,
    explanation:
      'TRUNCATE desaloca as páginas de dados da tabela mantendo sua estrutura, sendo muito mais rápido que DELETE sem WHERE.',
  },
  {
    id: 'db-d-1',
    categoryId: 'banco-dados',
    difficulty: 'dificil',
    prompt: 'O que caracteriza o fenômeno de "Leitura Fantasma" (Phantom Read) em controle de concorrência?',
    options: [
      'Uma transação lê dados não confirmados de outra transação.',
      'Uma transação executa a mesma consulta de intervalo duas vezes e obtém novas linhas inseridas por outra transação confirmada.',
      'Duas transações entram em deadlock por bloqueio exclusivo.',
      'Um índice B-Tree fica corrompido após falha de energia.',
    ],
    correctIndex: 1,
    explanation:
      'Phantom Read ocorre quando uma transação reexecuta uma consulta com condição WHERE e vê linhas novas inseridas/removidas por outra transação já confirmada.',
  },
  {
    id: 'db-d-2',
    categoryId: 'banco-dados',
    difficulty: 'dificil',
    prompt: 'Segundo o Teorema CAP, em um sistema distribuído diante de uma partição de rede (P), o que o sistema precisa escolher?',
    options: [
      'Entre Latência (L) e Durabilidade (D).',
      'Entre Consistência (C) e Disponibilidade (A).',
      'Entre SQL e NoSQL.',
      'Entre Escalabilidade Vertical e Horizontal.',
    ],
    correctIndex: 1,
    explanation:
      'Quando ocorre uma partição de rede (P), um sistema distribuído deve optar por garantir Consistência (CP) ou Disponibilidade (AP).',
  },
  {
    id: 'db-d-3',
    categoryId: 'banco-dados',
    difficulty: 'dificil',
    prompt: 'Qual é o papel do Write-Ahead Logging (WAL) em SGBDs modernos como PostgreSQL?',
    options: [
      'Compactar backups antigos na nuvem.',
      'Gravar alterações em um log sequencial antes de aplicá-las às páginas de dados, garantindo durabilidade e recuperação.',
      'Balancear consultas de leitura entre réplicas.',
      'Substituir a memória RAM por cache em disco.',
    ],
    correctIndex: 1,
    explanation:
      'O WAL assegura atomicidade e durabilidade: todas as modificações são registradas no log antes de serem confirmadas nos arquivos principais de dados.',
  },
  {
    id: 'db-d-4',
    categoryId: 'banco-dados',
    difficulty: 'dificil',
    prompt: 'Em SQL, qual é a diferença prática entre uma Window Function (ex: ROW_NUMBER() OVER(...)) e um GROUP BY?',
    options: [
      'Window Functions só funcionam em chaves primárias.',
      'Window Functions calculam valores sobre um conjunto de linhas sem colapsar as linhas individuais no resultado.',
      'GROUP BY sempre retorna mais linhas que Window Functions.',
      'Window Functions não podem usar ORDER BY.',
    ],
    correctIndex: 1,
    explanation:
      'Ao contrário do GROUP BY, que agrega e reduz múltiplas linhas em uma só, as Window Functions preservam cada linha original enquanto calculam métricas sobre a janela definida.',
  },

  // =========================================================
  // 4. MATEMÁTICA & LÓGICA
  // =========================================================
  {
    id: 'mat-f-1',
    categoryId: 'matematica',
    difficulty: 'facil',
    prompt: 'Se um produto custa R$ 200,00 e recebe um desconto de 15%, qual será o valor final?',
    options: ['R$ 165,00', 'R$ 170,00', 'R$ 175,00', 'R$ 185,00'],
    correctIndex: 1,
    explanation: '15% de 200 é 30. Subtraindo 30 de 200, o valor final é R$ 170,00.',
  },
  {
    id: 'mat-f-2',
    categoryId: 'matematica',
    difficulty: 'facil',
    prompt: 'Qual é o próximo número na sequência: 2, 6, 12, 20, 30, ...?',
    options: ['38', '40', '42', '44'],
    correctIndex: 2,
    explanation:
      'As diferenças entre termos consecutivos aumentam de 2 em 2: +4, +6, +8, +10, portanto o próximo incremento é +12 (30 + 12 = 42).',
  },
  {
    id: 'mat-f-3',
    categoryId: 'matematica',
    difficulty: 'facil',
    prompt: 'Qual é a soma dos ângulos internos de qualquer triângulo na geometria euclidiana?',
    options: ['90°', '180°', '270°', '360°'],
    correctIndex: 1,
    explanation:
      'Na geometria plana euclidiana, a soma dos três ângulos internos de um triângulo é sempre 180°.',
  },
  {
    id: 'mat-f-4',
    categoryId: 'matematica',
    difficulty: 'facil',
    prompt: 'Ao lançar um dado honesto de 6 faces, qual é a probabilidade de obter um número par?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correctIndex: 2,
    explanation:
      'Existem 3 números pares (2, 4, 6) entre 6 possibilidades, logo 3/6 = 1/2 (50%).',
  },
  {
    id: 'mat-m-1',
    categoryId: 'matematica',
    difficulty: 'medio',
    prompt: 'De quantas maneiras distintas podemos escolher 3 pessoas de um grupo de 5 para formar uma comissão sem cargos definidos?',
    options: ['10', '15', '20', '60'],
    correctIndex: 0,
    explanation:
      'Como a ordem não importa, usamos combinação C(5,3) = 5! / (3! × 2!) = (5 × 4) / 2 = 10.',
  },
  {
    id: 'mat-m-2',
    categoryId: 'matematica',
    difficulty: 'medio',
    prompt: 'Na lógica proposicional, qual é a negação equivalente da afirmação "Se chove, então fico em casa" (P → Q)?',
    options: [
      'Se não chove, então não fico em casa.',
      'Chove e não fico em casa.',
      'Não chove ou fico em casa.',
      'Se fico em casa, então chove.',
    ],
    correctIndex: 1,
    explanation:
      'A negação de uma condicional ¬(P → Q) é equivalente a P ∧ ¬Q ("Chove e não fico em casa").',
  },
  {
    id: 'mat-m-3',
    categoryId: 'matematica',
    difficulty: 'medio',
    prompt: 'Qual é o valor de log₂(64)?',
    options: ['4', '5', '6', '8'],
    correctIndex: 2,
    explanation: 'Como 2⁶ = 64, o logaritmo de 64 na base 2 é igual a 6.',
  },
  {
    id: 'mat-m-4',
    categoryId: 'matematica',
    difficulty: 'medio',
    prompt: 'Qual é o determinante da matriz 2×2 [[4, 2], [3, 5]]?',
    options: ['14', '26', '8', '20'],
    correctIndex: 0,
    explanation: 'O determinante é (4 × 5) − (2 × 3) = 20 − 6 = 14.',
  },
  {
    id: 'mat-d-1',
    categoryId: 'matematica',
    difficulty: 'dificil',
    prompt: 'Qual é a derivada da função f(x) = x³ · ln(x) para x > 0?',
    options: [
      '3x² · ln(x)',
      'x² · (3·ln(x) + 1)',
      '3x² / x',
      'x³ · (1/x)',
    ],
    correctIndex: 1,
    explanation:
      'Pela regra do produto: f\'(x) = 3x²·ln(x) + x³·(1/x) = 3x²·ln(x) + x² = x²·(3·ln(x) + 1).',
  },
  {
    id: 'mat-d-2',
    categoryId: 'matematica',
    difficulty: 'dificil',
    prompt: 'Em probabilidade, dois eventos A e B com P(A) > 0 e P(B) > 0 são independentes se e somente se:',
    options: [
      'P(A ∩ B) = 0',
      'P(A ∩ B) = P(A) · P(B)',
      'P(A ∪ B) = P(A) + P(B)',
      'P(A | B) = 0',
    ],
    correctIndex: 1,
    explanation:
      'Eventos independentes não alteram a probabilidade um do outro, logo P(A|B) = P(A), o que equivale a P(A ∩ B) = P(A) · P(B).',
  },
  {
    id: 'mat-d-3',
    categoryId: 'matematica',
    difficulty: 'dificil',
    prompt: 'Qual é a soma da série geométrica infinita 1 + 1/2 + 1/4 + 1/8 + ...?',
    options: ['1,5', '2', '4', 'Diverge para o infinito'],
    correctIndex: 1,
    explanation:
      'Para |r| < 1, a soma é S = a₁ / (1 − r) = 1 / (1 − 1/2) = 2.',
  },
  {
    id: 'mat-d-4',
    categoryId: 'matematica',
    difficulty: 'dificil',
    prompt: 'Em Álgebra Linear, se uma matriz quadrada A possui determinante igual a zero, o que podemos afirmar?',
    options: [
      'A matriz é obrigatoriamente simétrica.',
      'A matriz é singular (não possui inversa) e suas colunas são linearmente dependentes.',
      'Todos os seus autovalores são positivos.',
      'O sistema Ax = b sempre possui solução única.',
    ],
    correctIndex: 1,
    explanation:
      'Determinante nulo indica que a transformação linear colapsa o espaço (não é bijetora), logo a matriz não é invertível e suas linhas/colunas são LD.',
  },

  // =========================================================
  // 5. CIÊNCIAS & FÍSICA
  // =========================================================
  {
    id: 'cie-f-1',
    categoryId: 'ciencias',
    difficulty: 'facil',
    prompt: 'Qual organela celular é responsável pela produção da maior parte do ATP (energia) nas células eucariontes?',
    options: ['Ribossomo', 'Mitocôndria', 'Complexo de Golgi', 'Lisossomo'],
    correctIndex: 1,
    explanation:
      'A mitocôndria realiza a respiração celular aeróbica, gerando a maior parte das moléculas de ATP da célula.',
  },
  {
    id: 'cie-f-2',
    categoryId: 'ciencias',
    difficulty: 'facil',
    prompt: 'Na tabela periódica, qual é o símbolo químico do elemento Ferro?',
    options: ['Fr', 'Fe', 'Ir', 'F'],
    correctIndex: 1,
    explanation: 'Fe vem do latim "ferrum" e representa o elemento químico Ferro (número atômico 26).',
  },
  {
    id: 'cie-f-3',
    categoryId: 'ciencias',
    difficulty: 'facil',
    prompt: 'Segundo a Primeira Lei de Newton (Inércia), o que ocorre com um corpo sem força resultante atuando sobre ele?',
    options: [
      'Ele acelera continuamente.',
      'Ele permanece em repouso ou em movimento retilíneo uniforme.',
      'Ele sempre para imediatamente.',
      'Sua massa diminui com o tempo.',
    ],
    correctIndex: 1,
    explanation:
      'A Lei da Inércia afirma que um corpo mantém seu estado de repouso ou MRU a menos que uma força resultante não nula atue sobre ele.',
  },
  {
    id: 'cie-f-4',
    categoryId: 'ciencias',
    difficulty: 'facil',
    prompt: 'Qual é a unidade padrão de potência elétrica no Sistema Internacional (SI)?',
    options: ['Joule (J)', 'Volt (V)', 'Watt (W)', 'Ampère (A)'],
    correctIndex: 2,
    explanation:
      'A potência é medida em Watts (W), equivalente a 1 Joule por segundo.',
  },
  {
    id: 'cie-m-1',
    categoryId: 'ciencias',
    difficulty: 'medio',
    prompt: 'Um objeto de 4 kg move-se com velocidade constante de 5 m/s. Qual é sua energia cinética?',
    options: ['20 J', '40 J', '50 J', '100 J'],
    correctIndex: 2,
    explanation: 'Ec = (m · v²) / 2 = (4 · 25) / 2 = 50 Joules.',
  },
  {
    id: 'cie-m-2',
    categoryId: 'ciencias',
    difficulty: 'medio',
    prompt: 'Qual processo biológico converte energia luminosa em energia química na forma de glicose?',
    options: ['Fermentação láctica', 'Fotossíntese', 'Hidrólise ácida', 'Mitose'],
    correctIndex: 1,
    explanation:
      'Na fotossíntese, organismos clorofilados usam luz solar, água e CO₂ para sintetizar glicose e liberar oxigênio.',
  },
  {
    id: 'cie-m-3',
    categoryId: 'ciencias',
    difficulty: 'medio',
    prompt: 'Em uma solução aquosa a 25°C, um pH igual a 3 indica um meio:',
    options: ['Fortemente básico', 'Neutro', 'Ácido', 'Anfótero'],
    correctIndex: 2,
    explanation:
      'Na escala de pH (0 a 14 a 25°C), valores abaixo de 7 indicam soluções ácidas, 7 é neutro e acima de 7 é básico/alcalino.',
  },
  {
    id: 'cie-m-4',
    categoryId: 'ciencias',
    difficulty: 'medio',
    prompt: 'Qual lei física relaciona tensão (V), corrente (I) e resistência (R) em um resistor ôhmico?',
    options: ['Lei de Faraday', 'Lei de Ohm', 'Lei de Coulomb', 'Lei de Boyle'],
    correctIndex: 1,
    explanation: 'A Lei de Ohm estabelece que V = R · I para condutores ôhmicos.',
  },
  {
    id: 'cie-d-1',
    categoryId: 'ciencias',
    difficulty: 'dificil',
    prompt: 'O que estabelece a Segunda Lei da Termodinâmica em termos de entropia?',
    options: [
      'A energia total do universo aumenta continuamente.',
      'Em um sistema isolado, a entropia nunca diminui espontaneamente.',
      'É possível converter 100% do calor em trabalho em um ciclo térmico.',
      'A temperatura absoluta pode atingir o zero absoluto em finitos passos.',
    ],
    correctIndex: 1,
    explanation:
      'A Segunda Lei da Termodinâmica determina que processos espontâneos em sistemas isolados aumentam ou mantêm a entropia total, impedindo máquinas térmicas de rendimento 100%.',
  },
  {
    id: 'cie-d-2',
    categoryId: 'ciencias',
    difficulty: 'dificil',
    prompt: 'Na mecânica quântica, o que afirma o Princípio da Incerteza de Heisenberg?',
    options: [
      'Elétrons não possuem carga elétrica definida.',
      'Não é possível determinar simultaneamente e com precisão arbitrária a posição e o momento linear de uma partícula.',
      'A velocidade da luz varia conforme o observador.',
      'Átomos são indivisíveis em reações nucleares.',
    ],
    correctIndex: 1,
    explanation:
      'O princípio estabelece um limite fundamental Δx · Δp ≥ ħ/2: quanto maior a precisão na posição, menor a precisão no momento.',
  },
  {
    id: 'cie-d-3',
    categoryId: 'ciencias',
    difficulty: 'dificil',
    prompt: 'Durante a síntese proteica, qual molécula transporta os aminoácidos específicos até o ribossomo?',
    options: ['RNA mensageiro (RNAm)', 'RNA transportador (RNAt)', 'DNA polimerase', 'RNA ribossômico (RNAr)'],
    correctIndex: 1,
    explanation:
      'O RNAt possui um anticódon complementar ao códon do RNAm e carrega o aminoácido correspondente durante a tradução.',
  },
  {
    id: 'cie-d-4',
    categoryId: 'ciencias',
    difficulty: 'dificil',
    prompt: 'Qual fenômeno óptico comprova que a luz possui natureza transversal (e não longitudinal)?',
    options: ['Refração', 'Polarização', 'Reflexão especular', 'Efeito Doppler'],
    correctIndex: 1,
    explanation:
      'Apenas ondas transversais podem ser polarizadas, pois a oscilação ocorre perpendicularmente à direção de propagação.',
  },

  // =========================================================
  // 6. HISTÓRIA & GEOPOLÍTICA
  // =========================================================
  {
    id: 'his-f-1',
    categoryId: 'historia',
    difficulty: 'facil',
    prompt: 'Em que ano foi proclamada a República no Brasil?',
    options: ['1822', '1888', '1889', '1930'],
    correctIndex: 2,
    explanation:
      'A Proclamação da República ocorreu em 15 de novembro de 1889, liderada pelo Marechal Deodoro da Fonseca.',
  },
  {
    id: 'his-f-2',
    categoryId: 'historia',
    difficulty: 'facil',
    prompt: 'Em qual país iniciou-se a Primeira Revolução Industrial no século XVIII?',
    options: ['França', 'Alemanha', 'Inglaterra (Grã-Bretanha)', 'Estados Unidos'],
    correctIndex: 2,
    explanation:
      'A Inglaterra reuniu condições pioneiras como acúmulo de capital, reservas de carvão/ferro e mão de obra disponível.',
  },
  {
    id: 'his-f-3',
    categoryId: 'historia',
    difficulty: 'facil',
    prompt: 'Qual evento marcou simbolicamente o fim da Guerra Fria em 1989?',
    options: [
      'A queda do Muro de Berlim',
      'O Tratado de Versalhes',
      'A Crise dos Mísseis de Cuba',
      'A criação da ONU',
    ],
    correctIndex: 0,
    explanation:
      'A queda do Muro de Berlim em novembro de 1989 simbolizou o colapso do bloco soviético e o fim da divisão bipolar.',
  },
  {
    id: 'his-f-4',
    categoryId: 'historia',
    difficulty: 'facil',
    prompt: 'Qual civilização antiga ficou famosa pela construção das pirâmides de Gizé?',
    options: ['Mesopotâmica', 'Egípcia', 'Fenícia', 'Minoica'],
    correctIndex: 1,
    explanation:
      'As pirâmides de Gizé foram erguidas no Antigo Império do Egito como monumentos funerários para os faraós.',
  },
  {
    id: 'his-m-1',
    categoryId: 'historia',
    difficulty: 'medio',
    prompt: 'Qual foi o principal impacto do Tratado de Tordesilhas (1494)?',
    options: [
      'Encerrar a Guerra dos Cem Anos.',
      'Dividir as terras recém-descobertas fora da Europa entre Portugal e Espanha.',
      'Criar a União Europeia.',
      'Abolir o tráfico atlântico de escravizados.',
    ],
    correctIndex: 1,
    explanation:
      'O Tratado de Tordesilhas estabeleceu um meridiano a 370 léguas a oeste de Cabo Verde, repartindo as áreas de exploração entre Portugal e Espanha.',
  },
  {
    id: 'his-m-2',
    categoryId: 'historia',
    difficulty: 'medio',
    prompt: 'O que foi o Plano Marshall após a Segunda Guerra Mundial?',
    options: [
      'Um plano militar de invasão ao Japão.',
      'Um programa de ajuda econômica dos EUA para reconstruir a Europa Ocidental.',
      'Um acordo nuclear entre EUA e URSS.',
      'A criação da moeda única europeia.',
    ],
    correctIndex: 1,
    explanation:
      'Anunciado em 1947, o Plano Marshall injetou bilhões de dólares na reconstrução econômica da Europa Ocidental e conteve a influência soviética.',
  },
  {
    id: 'his-m-3',
    categoryId: 'historia',
    difficulty: 'medio',
    prompt: 'Qual documento constitucional brasileiro de 1988 ficou conhecido como "Constituição Cidadã"?',
    options: [
      'A Constituição do Império de 1824',
      'A Carta de 1937 (Estado Novo)',
      'A Constituição Federal de 1988',
      'O Ato Institucional nº 5',
    ],
    correctIndex: 2,
    explanation:
      'Promulgada em 5 de outubro de 1988, restaurou garantias democráticas, direitos sociais e o voto direto após o regime militar.',
  },
  {
    id: 'his-m-4',
    categoryId: 'historia',
    difficulty: 'medio',
    prompt: 'Qual bloco econômico sul-americano foi criado em 1991 pelo Tratado de Assunção?',
    options: ['NAFTA', 'Mercosul', 'ALCA', 'Unasul'],
    correctIndex: 1,
    explanation:
      'O Mercosul foi fundado originalmente por Brasil, Argentina, Paraguai e Uruguai por meio do Tratado de Assunção.',
  },
  {
    id: 'his-d-1',
    categoryId: 'historia',
    difficulty: 'dificil',
    prompt: 'Qual foi o principal objetivo dos Acordos de Bretton Woods em 1944?',
    options: [
      'Estabelecer a nova ordem financeira internacional com o dólar atrelado ao ouro e criar o FMI e o Banco Mundial.',
      'Dividir a Alemanha em quatro zonas de ocupação.',
      'Definir as fronteiras do Oriente Médio pós-guerra.',
      'Criar a Organização Mundial do Comércio (OMC).',
    ],
    correctIndex: 0,
    explanation:
      'Bretton Woods estruturou o sistema monetário pós-Segunda Guerra, fixando moedas ao dólar (lastreado em ouro) e fundando o FMI e o BIRD.',
  },
  {
    id: 'his-d-2',
    categoryId: 'historia',
    difficulty: 'dificil',
    prompt: 'Na historiografia brasileira, o que caracterizou a "Política dos Governadores" na Primeira República?',
    options: [
      'A eleição direta de prefeitos em todas as capitais.',
      'O pacto entre o governo federal e as oligarquias estaduais para garantir apoio mútuo e controle eleitoral.',
      'A nacionalização das ferrovias pelo Exército.',
      'O fim do voto de cabresto e a criação da Justiça Eleitoral.',
    ],
    correctIndex: 1,
    explanation:
      'Instituída por Campos Sales, trocava apoio político no Congresso pela não interferência federal nos estados, consolidando o poder das oligarquias.',
  },
  {
    id: 'his-d-3',
    categoryId: 'historia',
    difficulty: 'dificil',
    prompt: 'Qual crise geopolítica de 1973 provocou forte choque econômico global ao quadruplicar o preço de uma commodity estratégica?',
    options: [
      'A Crise da Dívida Latino-Americana',
      'O Primeiro Choque do Petróleo (embargo da OPEP)',
      'A Crise Financeira Asiática',
      'O Colapso da Bolsa de Tóquio',
    ],
    correctIndex: 1,
    explanation:
      'Durante a Guerra do Yom Kippur em 1973, países árabes da OPEP reduziram a produção e embargaram exportações de petróleo, gerando estagflação mundial.',
  },
  {
    id: 'his-d-4',
    categoryId: 'historia',
    difficulty: 'dificil',
    prompt: 'Qual foi o papel da Conferência de Bandung (1955) na geopolítica da Guerra Fria?',
    options: [
      'Formalizar a criação do Pacto de Varsóvia.',
      'Lançar as bases do Movimento dos Países Não Alinhados entre nações asiáticas e africanas.',
      'Aprovar a entrada da China no Conselho de Segurança da ONU.',
      'Dividir a Península da Coreia no paralelo 38.',
    ],
    correctIndex: 1,
    explanation:
      'A Conferência de Bandung reuniu 29 países da Ásia e África defendendo autodeterminação, anticolonialismo e neutralidade frente aos blocos EUA e URSS.',
  },
];

export function getQuestionsForQuiz(categoryId: string, difficulty: Difficulty): Question[] {
  return QUESTIONS.filter(
    (q) => q.categoryId === categoryId && q.difficulty === difficulty
  );
}

export function getQuestionById(id: string): Question | undefined {
  return QUESTIONS.find((q) => q.id === id);
}

export function getQuestionCountByCategory(categoryId: string): number {
  return QUESTIONS.filter((q) => q.categoryId === categoryId).length;
}
