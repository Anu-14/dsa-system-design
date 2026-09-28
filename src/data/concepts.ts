import type { ConceptCard } from '../types'

/**
 * Concept flashcards for spaced repetition: the facts you want in muscle memory —
 * complexities, data-structure trade-offs, and system-design building blocks.
 */
export const CONCEPTS: ConceptCard[] = [
  // ---- Complexity ----
  { id: 'c-hashmap-ops', category: 'Complexity', front: 'Average time to insert / lookup / delete in a hash map?', back: 'O(1) average, O(n) worst case (collisions / resize). Space O(n).' },
  { id: 'c-bst-ops', category: 'Complexity', front: 'Search/insert/delete in a balanced BST?', back: 'O(log n). Unbalanced degrades to O(n).' },
  { id: 'c-heap-ops', category: 'Complexity', front: 'Push / pop on a binary heap? Peek?', back: 'Push and pop are O(log n); peek min/max is O(1). Build-heap is O(n).' },
  { id: 'c-sort', category: 'Complexity', front: 'Time complexity of comparison-based sorting lower bound?', back: 'Ω(n log n). Mergesort/heapsort hit it worst-case; quicksort averages it.' },
  { id: 'c-binary-search', category: 'Complexity', front: 'Binary search time and precondition?', back: 'O(log n); requires a sorted (or monotonic) search space.' },
  { id: 'c-dfs-bfs', category: 'Complexity', front: 'Time/space of BFS or DFS on a graph?', back: 'Time O(V + E). Space O(V) for the queue/stack + visited set.' },
  { id: 'c-dijkstra', category: 'Complexity', front: "Dijkstra's shortest path complexity with a binary heap?", back: 'O((V + E) log V). No negative edge weights allowed.' },

  // ---- Data structures ----
  { id: 'c-array-vs-list', category: 'Data Structures', front: 'Array vs linked list: random access & insertion?', back: 'Array: O(1) access, O(n) middle insert. List: O(n) access, O(1) insert given the node.' },
  { id: 'c-stack-queue', category: 'Data Structures', front: 'Stack vs queue order?', back: 'Stack = LIFO (push/pop one end). Queue = FIFO (enqueue back, dequeue front).' },
  { id: 'c-trie', category: 'Data Structures', front: 'What is a trie good for, and its lookup cost?', back: 'Prefix search / autocomplete. Lookup O(L) in the key length, independent of #keys.' },
  { id: 'c-union-find', category: 'Data Structures', front: 'Union-Find with path compression + union by rank?', back: 'Near-O(1) amortized (inverse Ackermann). Great for connectivity / cycle detection.' },

  // ---- System design fundamentals ----
  { id: 'sd-cap', category: 'System Design', front: 'CAP theorem — what must you trade during a partition?', back: 'During a network partition you pick Consistency OR Availability; you cannot have both.' },
  { id: 'sd-scaling', category: 'System Design', front: 'Vertical vs horizontal scaling?', back: 'Vertical = bigger machine (simple, capped, single point). Horizontal = more machines (scales out, needs LB + statelessness).' },
  { id: 'sd-load-balancer', category: 'System Design', front: 'What does a load balancer do and name two algorithms.', back: 'Distributes traffic across servers. Algorithms: round-robin, least-connections, consistent hashing, IP-hash.' },
  { id: 'sd-cache-strategies', category: 'System Design', front: 'Cache-aside vs write-through vs write-back?', back: 'Cache-aside: app loads on miss. Write-through: write cache+DB together. Write-back: write cache now, DB later (fast, risk of loss).' },
  { id: 'sd-sql-nosql', category: 'System Design', front: 'When pick NoSQL over SQL?', back: 'Huge scale, flexible/denormalized schema, high write throughput, simple access patterns. SQL for strong consistency + complex joins/transactions.' },
  { id: 'sd-sharding', category: 'System Design', front: 'What is database sharding and a common pitfall?', back: 'Partition data across DBs by a shard key. Pitfall: hot shards / uneven keys, and cross-shard joins/transactions.' },
  { id: 'sd-replication', category: 'System Design', front: 'Leader-follower replication: what does it buy and cost?', back: 'Read scaling + failover. Cost: replication lag → stale reads; failover complexity.' },
  { id: 'sd-message-queue', category: 'System Design', front: 'Why put a message queue (Kafka/SQS) between services?', back: 'Decouple producers/consumers, absorb spikes (buffering), enable async + retries, smooth load.' },
  { id: 'sd-idempotency', category: 'System Design', front: 'What is an idempotency key and why use one?', back: 'A client-supplied unique id so retrying a request (e.g. payment) does not double-apply the effect.' },
  { id: 'sd-cdn', category: 'System Design', front: 'What problem does a CDN solve?', back: 'Serves static/edge-cached content from POPs near users → lower latency, less origin load.' },
  { id: 'sd-rate-limiting', category: 'System Design', front: 'Name two rate-limiting algorithms.', back: 'Token bucket (allows bursts), leaky bucket (smooths), fixed/sliding window counters.' },
  { id: 'sd-consistent-hashing', category: 'System Design', front: 'Why consistent hashing for a distributed cache?', back: 'Adding/removing a node remaps only ~1/N of keys instead of nearly all of them.' },
  { id: 'sd-latency-numbers', category: 'System Design', front: 'Rough latency: memory read vs SSD vs cross-continent round trip?', back: '~100ns memory, ~100µs SSD read, ~150ms intercontinental round trip. (Orders of magnitude matter.)' },

  // ---- ML fundamentals ----
  { id: 'ml-bias-variance', category: 'ML Fundamentals', front: 'Bias–variance tradeoff?', back: 'High bias = underfit (too simple). High variance = overfit (memorizes noise). Total error balances both.' },
  { id: 'ml-overfitting', category: 'ML Fundamentals', front: 'Signs of overfitting and 3 fixes?', back: 'Train acc ≫ val acc. Fixes: more data, regularization (L1/L2, dropout), early stopping, simpler model.' },
  { id: 'ml-regularization', category: 'ML Fundamentals', front: 'L1 vs L2 regularization?', back: 'L1 (Lasso) drives weights to 0 → sparse/feature selection. L2 (Ridge) shrinks weights smoothly.' },
  { id: 'ml-precision-recall', category: 'ML Fundamentals', front: 'Precision vs recall, and when each matters?', back: 'Precision = TP/(TP+FP) — cost of false alarms. Recall = TP/(TP+FN) — cost of misses. F1 is their harmonic mean.' },
  { id: 'ml-roc-auc', category: 'ML Fundamentals', front: 'What does ROC-AUC measure?', back: 'Probability the model ranks a random positive above a random negative. 0.5 = random, 1.0 = perfect; threshold-independent.' },
  { id: 'ml-loss', category: 'ML Fundamentals', front: 'Loss for regression vs classification?', back: 'Regression: MSE / MAE. Classification: cross-entropy (log loss). Cross-entropy pairs with a softmax/sigmoid output.' },
  { id: 'ml-grad-descent', category: 'ML Fundamentals', front: 'What does the learning rate control, and failure modes?', back: 'Step size of gradient descent. Too high → diverges/oscillates; too low → slow, stuck in plateaus.' },
  { id: 'ml-cross-val', category: 'ML Fundamentals', front: 'Why k-fold cross-validation?', back: 'Uses all data for both train and validation across k splits → less variance in the performance estimate than one split.' },
  { id: 'ml-imbalance', category: 'ML Fundamentals', front: 'Handling class imbalance?', back: 'Resample (over/under), class weights, better metrics (PR-AUC not accuracy), synthetic data (SMOTE), threshold tuning.' },
  { id: 'ml-bagging-boosting', category: 'ML Fundamentals', front: 'Bagging vs boosting?', back: 'Bagging = parallel, independent models, reduces variance (Random Forest). Boosting = sequential, fixes prior errors, reduces bias (XGBoost).' },

  // ---- LLMs & GenAI ----
  { id: 'llm-attention', category: 'LLMs & GenAI', front: 'What does self-attention compute?', back: 'For each token, a weighted sum of all tokens’ values, weights = softmax(Q·Kᵀ/√d). Lets tokens attend to relevant context.' },
  { id: 'llm-transformer', category: 'LLMs & GenAI', front: 'Core blocks of a transformer layer?', back: 'Multi-head self-attention + feed-forward network, each wrapped with residual connection + layer norm. Positional info added to embeddings.' },
  { id: 'llm-tokenization', category: 'LLMs & GenAI', front: 'What is BPE tokenization?', back: 'Byte-Pair Encoding merges frequent character pairs into subword tokens — balances vocab size vs handling rare/unseen words.' },
  { id: 'llm-embeddings', category: 'LLMs & GenAI', front: 'What is an embedding?', back: 'A dense vector representing text so that semantic similarity ≈ vector proximity (cosine). Basis of search, RAG, clustering.' },
  { id: 'llm-sampling', category: 'LLMs & GenAI', front: 'Temperature vs top-p sampling?', back: 'Temperature scales logits (higher = more random). Top-p (nucleus) samples from the smallest set of tokens summing to prob p.' },
  { id: 'llm-adapt', category: 'LLMs & GenAI', front: 'Prompting vs RAG vs fine-tuning — when each?', back: 'Prompting: general/fast. RAG: inject fresh/proprietary facts. Fine-tuning: teach style/format/behavior, not new facts.' },
  { id: 'llm-context', category: 'LLMs & GenAI', front: 'What is the context window and why it matters?', back: 'Max tokens the model sees at once (prompt + output). Bounds how much you can feed; cost/latency grow with it.' },
  { id: 'llm-lora', category: 'LLMs & GenAI', front: 'What is LoRA / PEFT?', back: 'Parameter-efficient fine-tuning: freeze the base model, train small low-rank adapter matrices. Cheap, fast, swappable.' },
  { id: 'llm-hallucination', category: 'LLMs & GenAI', front: 'Why do LLMs hallucinate, and how to reduce it?', back: 'They predict plausible tokens, not truth. Reduce via grounding (RAG), citations, lower temperature, and eval/guardrails.' },
  { id: 'llm-training-stages', category: 'LLMs & GenAI', front: 'Pretraining vs instruction tuning vs RLHF?', back: 'Pretrain: next-token on web scale. Instruction-tune: follow tasks. RLHF/preference: align outputs to human preference.' },

  // ---- RAG & Retrieval ----
  { id: 'rag-what', category: 'RAG & Retrieval', front: 'What is RAG and the core pipeline?', back: 'Retrieval-Augmented Generation: embed query → retrieve top-k chunks from a vector store → stuff into the prompt → generate a grounded answer.' },
  { id: 'rag-vector-db', category: 'RAG & Retrieval', front: 'What does a vector database do?', back: 'Stores embeddings and does fast approximate-nearest-neighbor (ANN) search (e.g. HNSW) to find semantically similar chunks.' },
  { id: 'rag-chunking', category: 'RAG & Retrieval', front: 'Why chunking matters, and the overlap tradeoff?', back: 'Chunks must be small enough to be precise, big enough to hold context. Overlap avoids splitting facts across boundaries.' },
  { id: 'rag-hybrid', category: 'RAG & Retrieval', front: 'Why hybrid (BM25 + vector) search?', back: 'Vector catches semantics; keyword (BM25) catches exact terms/IDs/rare words. Combined recall beats either alone.' },
  { id: 'rag-rerank', category: 'RAG & Retrieval', front: 'What does a reranker add?', back: 'A cross-encoder re-scores the top candidates with full query–doc attention → far better precision than the first-stage ANN.' },
  { id: 'rag-eval', category: 'RAG & Retrieval', front: 'How do you evaluate a RAG system?', back: 'Retrieval: recall@k / MRR. Generation: faithfulness (grounded?), answer relevance, context precision. Use an LLM-judge + a labeled set.' },
  { id: 'rag-failure', category: 'RAG & Retrieval', front: 'Common RAG failure modes?', back: 'Bad chunking, wrong embedding model, low recall, irrelevant retrieved context, lost-in-the-middle, no citations to verify.' },

  // ---- Code templates (build the implementation muscle) ----
  { id: 'tpl-bfs', category: 'Code Templates', front: 'Write BFS over a grid (from memory).', back: 'q=deque([start]); seen={start}\nwhile q: r,c=q.popleft(); for dr,dc in dirs: nr,nc=r+dr,c+dc; if in-bounds and (nr,nc) not in seen and valid: seen.add((nr,nc)); q.append((nr,nc))' },
  { id: 'tpl-dfs', category: 'Code Templates', front: 'Write recursive DFS with visited (from memory).', back: 'def dfs(node): if node in seen: return; seen.add(node); for nxt in adj[node]: dfs(nxt)' },
  { id: 'tpl-binsearch', category: 'Code Templates', front: 'Write binary search — leftmost insertion (from memory).', back: 'lo,hi=0,len(a)\nwhile lo<hi: mid=(lo+hi)//2; if a[mid]<target: lo=mid+1 else: hi=mid\nreturn lo  # first index where a[i]>=target' },
  { id: 'tpl-sliding', category: 'Code Templates', front: 'Write a variable-size sliding window (from memory).', back: 'l=0\nfor r in range(n): add(a[r]); while window_invalid: remove(a[l]); l+=1; best=max(best, r-l+1)' },
  { id: 'tpl-heap-topk', category: 'Code Templates', front: 'Write top-k with a heap (from memory).', back: 'import heapq; h=[]\nfor x in nums: heapq.heappush(h,x); if len(h)>k: heapq.heappop(h)\nreturn h[0]  # kth largest = min of the k-size min-heap' },
  { id: 'tpl-dsu', category: 'Code Templates', front: 'Write Union-Find (find + union) from memory.', back: 'par=list(range(n))\ndef find(x): while par[x]!=x: par[x]=par[par[x]]; x=par[x]; return x\ndef union(a,b): par[find(a)]=find(b)' },
  { id: 'tpl-backtrack', category: 'Code Templates', front: 'Write a backtracking skeleton (from memory).', back: 'def bt(start, path): if done: res.append(path[:]); return; for i in range(start,n): path.append(choice); bt(i+1, path); path.pop()' },
  { id: 'tpl-topo', category: 'Code Templates', front: 'Write topological sort (Kahn) from memory.', back: 'indeg per node; q=[n for n if indeg==0]\nwhile q: node=q.pop(); order.append(node); for nxt in adj[node]: indeg[nxt]-=1; if indeg[nxt]==0: q.append(nxt)\ncycle if len(order)<N' },
  { id: 'tpl-dijkstra', category: 'Code Templates', front: 'Write Dijkstra from memory.', back: 'dist=[inf]*n; dist[s]=0; pq=[(0,s)]\nwhile pq: d,u=heappop(pq); if d>dist[u]: continue; for v,w in adj[u]: if d+w<dist[v]: dist[v]=d+w; heappush(pq,(dist[v],v))' },
]

export const CONCEPT_CATEGORIES: string[] = Array.from(new Set(CONCEPTS.map((c) => c.category)))
