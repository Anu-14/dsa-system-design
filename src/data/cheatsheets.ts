/**
 * Last-minute revision sheets — dense, scannable references to skim right before an
 * interview. Deliberately terser than the Learn lessons: facts, tables, and triggers,
 * not explanations.
 */
export type Block =
  | { kind: 'table'; title: string; cols: string[]; rows: string[][] }
  | { kind: 'kv'; title: string; pairs: [string, string][] }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'code'; title: string; code: string }

// ============================== DSA ==============================
export const DSA_SHEET: Block[] = [
  {
    kind: 'table',
    title: 'Pick your target from the input size',
    cols: ['n up to', 'Aim for', 'Likely approach'],
    rows: [
      ['~10', 'O(n!) / O(2ⁿ·n)', 'backtracking, permutations'],
      ['~20', 'O(2ⁿ)', 'subsets, bitmask DP'],
      ['~100', 'O(n³)', 'DP, triple loop'],
      ['~1,000', 'O(n²)', 'DP, nested loops'],
      ['~100,000', 'O(n log n)', 'sort, heap, binary search'],
      ['~1,000,000', 'O(n)', 'hashing, two pointers, prefix'],
      ['≥10⁹', 'O(log n) / O(1)', 'binary search, math'],
    ],
  },
  {
    kind: 'kv',
    title: 'Recognize the pattern (keyword → technique)',
    pairs: [
      ['Sorted array, pair/triplet, "closest"', 'Two pointers / binary search'],
      ['Contiguous subarray/substring', 'Sliding window / prefix sums'],
      ['"Kth largest/smallest", top-K', 'Heap (or quickselect)'],
      ['"Number of ways", "min/max cost", "can reach"', 'Dynamic programming'],
      ['All subsets / permutations / combinations', 'Backtracking'],
      ['Next greater/smaller, spans, histogram', 'Monotonic stack'],
      ['Tree by level, shortest unweighted path', 'BFS'],
      ['Connectivity / components / cycle (undirected)', 'Union-Find / DFS'],
      ['Prerequisites / ordering / cycle (directed)', 'Topological sort'],
      ['Weighted shortest path', 'Dijkstra / Bellman-Ford'],
      ['Prefix / autocomplete / dictionary', 'Trie'],
      ['Overlaps / meetings / merge ranges', 'Intervals (sort first)'],
      ['"Min speed/capacity that works", find boundary', 'Binary search on the answer'],
    ],
  },
  {
    kind: 'table',
    title: 'Data-structure operations',
    cols: ['Structure', 'Search', 'Insert', 'Delete', 'Note'],
    rows: [
      ['Array', 'O(1) idx / O(n)', 'O(n)', 'O(n)', 'contiguous'],
      ['Hash map/set', 'O(1) avg', 'O(1) avg', 'O(1) avg', 'O(n) worst'],
      ['Balanced BST', 'O(log n)', 'O(log n)', 'O(log n)', 'sorted order'],
      ['Heap', 'O(1) peek', 'O(log n)', 'O(log n)', 'min OR max'],
      ['Stack / Queue', 'O(n)', 'O(1)', 'O(1)', 'LIFO / FIFO'],
      ['Trie', 'O(L)', 'O(L)', 'O(L)', 'L = key length'],
      ['Union-Find', '~O(1)', '~O(1)', '—', 'amortized α(n)'],
    ],
  },
  {
    kind: 'table',
    title: 'Algorithm complexities',
    cols: ['Algorithm', 'Time', 'Precondition'],
    rows: [
      ['Binary search', 'O(log n)', 'sorted / monotonic'],
      ['Merge / heap sort', 'O(n log n)', '—'],
      ['BFS / DFS', 'O(V + E)', 'graph'],
      ['Dijkstra (heap)', 'O((V+E) log V)', 'no negative edges'],
      ['Bellman-Ford', 'O(V·E)', 'negatives / K stops'],
      ['Topological sort', 'O(V + E)', 'DAG'],
      ['MST (Kruskal/Prim)', 'O(E log V)', 'weighted graph'],
    ],
  },
  {
    kind: 'code',
    title: 'Templates worth having in muscle memory',
    code: `# binary search — leftmost feasible
lo, hi = 0, n
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid): hi = mid
    else: lo = mid + 1
return lo

# sliding window (variable)
l = 0
for r in range(n):
    add(a[r])
    while invalid(): remove(a[l]); l += 1
    best = max(best, r - l + 1)

# union-find
par = list(range(n))
def find(x):
    while par[x] != x: par[x] = par[par[x]]; x = par[x]
    return x
def union(a, b): par[find(a)] = find(b)

# topological sort (Kahn) — [] result => cycle
q = deque(u for u in range(n) if indeg[u] == 0); order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)`,
  },
  {
    kind: 'list',
    title: 'Gotchas — check before you say "done"',
    items: [
      'Empty input, single element, all-equal elements',
      'Integer overflow → mid = lo + (hi - lo) // 2 in other languages',
      'Off-by-one: loop bounds, while (l < r) vs (l <= r)',
      'Duplicates: sort + skip, or use a set',
      'Negatives / zero / very large values',
      'Is your complexity within the input-size target above?',
      'Return index vs value, 0- vs 1-indexed',
      'Mutating the input vs returning something new',
    ],
  },
  {
    kind: 'list',
    title: 'Say this out loud (interview flow)',
    items: [
      '1. Clarify: constraints, ranges, edge cases, expected output',
      '2. Brute force first — and state its time/space',
      '3. Name the bottleneck (what is slow / repeated?)',
      '4. Optimize: which structure/technique removes it',
      '5. Walk a concrete example, THEN code',
      '6. Test: edge cases + a dry run',
      '7. State final time & space complexity',
    ],
  },
]

// ============================== ML / AI ==============================
export const ML_SHEET: Block[] = [
  {
    kind: 'kv',
    title: 'Core ML — be ready to explain',
    pairs: [
      ['Bias vs variance', 'underfit vs overfit; err = bias² + variance + noise'],
      ['Overfitting fixes', 'more data, regularization (L1/L2, dropout), early stop, simpler model'],
      ['L1 vs L2', 'L1 → sparse / feature selection; L2 → smooth shrink'],
      ['Precision / Recall / F1', 'TP/(TP+FP) · TP/(TP+FN) · 2PR/(P+R)'],
      ['ROC-AUC', 'ranks a random + above a random −; use PR-AUC if imbalanced'],
      ['Loss', 'cross-entropy (classification), MSE/MAE (regression)'],
      ['Gradient descent', 'w −= lr·∇; lr too high diverges, too low is slow'],
      ['Cross-validation', 'k-fold = low-variance estimate; never tune on test'],
      ['Class imbalance', 'resample, class weights, PR-AUC, SMOTE, threshold tuning'],
      ['Bagging vs boosting', 'parallel/↓variance (RF) vs sequential/↓bias (XGBoost)'],
    ],
  },
  {
    kind: 'kv',
    title: 'LLMs & transformers',
    pairs: [
      ['Self-attention', 'softmax(Q·Kᵀ / √dₖ)·V — each token attends to all tokens'],
      ['Transformer block', 'multi-head attention + FFN, each with residual + LayerNorm'],
      ['Tokenization', 'BPE subwords (balances vocab size vs rare words)'],
      ['Embedding', 'dense vector; semantic similarity ≈ cosine distance'],
      ['Temperature / top-p', 'randomness scale / nucleus sampling'],
      ['Prompt vs RAG vs fine-tune', 'general · add FACTS · change STYLE/behavior'],
      ['LoRA / PEFT', 'freeze base, train small adapters — cheap fine-tune'],
      ['Hallucination', 'predicts plausible tokens; reduce via RAG, citations, low temp'],
      ['Training stages', 'pretrain → instruction-tune → RLHF / preference'],
    ],
  },
  {
    kind: 'kv',
    title: 'RAG — the interview favorite',
    pairs: [
      ['Pipeline', 'chunk → embed → vector DB → retrieve top-k → (rerank) → prompt → generate'],
      ['Vector DB', 'approximate nearest-neighbor (HNSW) over embeddings'],
      ['Chunking', 'small = precise, big = context; use overlap so facts stay intact'],
      ['Hybrid search', 'vector (semantic) + BM25 (exact keywords) → better recall'],
      ['Reranker', 'cross-encoder re-scores the top-k → precision'],
      ['Evaluation', 'retrieval: recall@k / MRR · generation: faithfulness + answer relevance'],
      ['Failure modes', 'bad chunking, wrong embed model, low recall, lost-in-the-middle, no citations'],
    ],
  },
  {
    kind: 'list',
    title: 'ML system design — walk these phases',
    items: [
      'Frame the ML task + success metrics (offline & online) + latency/scale',
      'Data & labels: sources, volume, drift, how it is labeled',
      'Features: engineering + feature store (train/serve parity)',
      'Model: baseline → candidate; justify the choice',
      'Training: pipeline, retrain cadence, experiment tracking, model registry',
      'Serving: batch vs online, latency budget, batching/GPU, autoscaling',
      'Eval & monitoring: A/B tests, drift, feedback loop, safe rollback',
      'LLM/RAG extras: retrieval quality, eval harness, guardrails, cost/latency',
    ],
  },
  {
    kind: 'kv',
    title: 'Quick-fire answers',
    pairs: [
      ['Reduce hallucination?', 'grounding (RAG) + citations + lower temperature + eval/guardrails'],
      ['RAG vs fine-tune for changing company docs?', 'RAG — facts change, no retrain needed'],
      ['Metric for imbalanced fraud detection?', 'PR-AUC / recall at fixed precision — not accuracy'],
      ['Great offline, bad in prod — why?', 'train/serve skew, data drift, or label leakage'],
      ['Cut LLM cost/latency?', 'smaller model, caching, shorter context, batching, distillation'],
    ],
  },
  {
    kind: 'list',
    title: "Don't-say traps",
    items: [
      'Don\'t say "fine-tune it" when the real need is fresh facts — that\'s RAG',
      'Don\'t report training accuracy — report held-out performance',
      'Don\'t use plain accuracy on imbalanced data',
      'Don\'t claim your RAG "works" without evaluation numbers',
    ],
  },
]
