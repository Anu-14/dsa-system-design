/**
 * Classroom-style lessons: the theory + the skeleton code you should be able to
 * write from memory BEFORE attempting problems in that pattern. Each lesson's
 * `pattern` matches the problem bank, so the Learn page pulls the practice set
 * for it automatically. Ordered as a learning sequence.
 */
export interface Lesson {
  id: string
  /** 'dsa' = coding pattern (has problems); 'ml' = ML/AI theory (reviews concept cards). */
  track?: 'dsa' | 'ml'
  /** Display label / pattern name. Matches a Problem.pattern for auto problem lookup. */
  pattern: string
  /** Explicit problem ids — used instead of pattern matching for cross-pattern techniques. */
  problemIds?: string[]
  /** For ML lessons: concept-card ids (from concepts.ts) to review instead of problems. */
  conceptIds?: string[]
  oneLiner: string
  /** The core idea, in a few short paragraphs. */
  theory: string[]
  /** Recognition cues (DSA) or key points to be able to explain (ML). */
  recognize: string[]
  /** The template / formula / pipeline to memorize (shown as monospace). */
  skeleton: string
  pitfalls: string[]
  /** Big-O for DSA lessons; omitted for ML theory. */
  complexity?: string
}

export const LESSONS: Lesson[] = [
  {
    id: 'lesson-hashing',
    pattern: 'Arrays & Hashing',
    oneLiner: 'Trade memory for time by remembering what you have already seen in a hash map or set.',
    theory: [
      'A hash map gives O(1) average insert and lookup. Most "find a pair / duplicate / count" problems collapse from O(n²) to O(n) by scanning once and storing what you have seen.',
      'The whole skill is deciding WHAT to store as the key and value: the value itself, a running count, a signature (e.g. sorted string for anagrams), or a complement (target − x).',
    ],
    recognize: [
      '"Have I seen X before?" / detect duplicates',
      'Counting frequencies or grouping by a signature',
      'Finding a complement (two numbers summing to target)',
      'Deduplication, or O(1) membership tests',
    ],
    skeleton: `seen = {}                       # value -> index (or a count)
for i, x in enumerate(nums):
    if target - x in seen:      # example: Two Sum
        return [seen[target - x], i]
    seen[x] = i                 # store AFTER checking`,
    pitfalls: [
      'Storing before checking — can let an element pair with itself',
      'Using an unhashable key (convert lists to tuples)',
      'Confusing "store index" vs "store count" for the task',
    ],
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'lesson-two-pointers',
    pattern: 'Two Pointers',
    oneLiner: 'Two indices sweeping a sorted or linear array, moved by the current condition.',
    theory: [
      'When the data is sorted (or you can sort it), a pair/triplet search becomes O(n): a left and right pointer converge, and you move whichever side brings the sum/condition closer to the target.',
      'Same-direction pointers (slow/fast) also do in-place partitioning and dedup without extra memory.',
    ],
    recognize: [
      'Sorted array + find a pair/triplet or "closest to target"',
      'Palindrome / mirror checks',
      'In-place partition or remove-duplicates',
      'Container / water problems (move the limiting side)',
    ],
    skeleton: `l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target: return (l, r)
    elif s < target: l += 1     # need bigger -> move left up
    else: r -= 1                # need smaller -> move right down`,
    pitfalls: [
      'Forgetting to skip duplicates (3Sum) → repeated answers',
      'Needing to sort first — costs O(n log n) and any original-index info',
      'Off-by-one in the while condition (l < r vs l <= r)',
    ],
    complexity: 'O(n) after sorting; O(n log n) if you must sort.',
  },
  {
    id: 'lesson-sliding-window',
    pattern: 'Sliding Window',
    oneLiner: 'A moving sub-range [l, r]; grow the right edge, shrink the left to keep it valid.',
    theory: [
      'For "longest / shortest contiguous subarray or substring with some property", expand r to include elements, and contract l whenever the window breaks the constraint — tracking the best window seen.',
      'Because each element enters and leaves the window at most once, the whole scan is O(n) despite the nested loop.',
    ],
    recognize: [
      'Contiguous subarray/substring with a constraint',
      '"Longest/shortest with at most / exactly K …"',
      '"Without repeating characters"',
      'Fixed-size window aggregates',
    ],
    skeleton: `l = 0
for r in range(n):
    add(a[r])                   # include the new element
    while window_invalid():
        remove(a[l]); l += 1    # shrink until valid again
    best = max(best, r - l + 1)`,
    pitfalls: [
      'Shrinking with "if" when it should be "while"',
      'Updating best at the wrong moment (before/after shrinking)',
      '"Exactly K" = atMost(K) − atMost(K−1), not a direct window',
    ],
    complexity: 'O(n) time, O(k) space for the window contents.',
  },
  {
    id: 'lesson-stack',
    pattern: 'Stack',
    oneLiner: 'LIFO for matching/nesting, and a monotonic stack for "next greater/smaller".',
    theory: [
      'Push unresolved items and pop them when their match or answer appears — perfect for brackets, parsing, and nesting.',
      'A monotonic stack keeps elements in increasing or decreasing order so you can answer "next greater / warmer / smaller element" and histogram-area questions in a single O(n) pass.',
    ],
    recognize: [
      'Matching brackets / valid parentheses',
      'Expression parsing or evaluation',
      '"Next greater / warmer / smaller element"',
      'Largest rectangle / spans',
    ],
    skeleton: `stack = []                      # holds indices; values decreasing
for i, x in enumerate(a):
    while stack and a[stack[-1]] < x:
        j = stack.pop()
        ans[j] = i - j          # e.g. days until warmer
    stack.append(i)`,
    pitfalls: [
      'Pushing values when you need indices (or vice versa)',
      'Strict "<" vs "<=" — decides ties and duplicates',
      'Forgetting items still left on the stack after the loop',
    ],
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'lesson-binary-search',
    pattern: 'Binary Search',
    oneLiner: 'Halve a sorted or monotonic search space each step — including searching on the answer.',
    theory: [
      'If a predicate flips from false to true exactly once across the range, you can binary-search that boundary. This works on sorted arrays AND on the answer itself ("what is the smallest speed that works?").',
      'Memorize one boundary template (leftmost-true) and reuse it everywhere to avoid off-by-one bugs.',
    ],
    recognize: [
      'Sorted input, or a rotated sorted array',
      '"Minimum/maximum X that satisfies a condition"',
      '"Can we do it in ≤ X?" (binary search on the answer)',
      'Find a boundary / insertion point',
    ],
    skeleton: `lo, hi = 0, n                   # search space (answer range)
while lo < hi:
    mid = (lo + hi) // 2
    if feasible(mid): hi = mid  # mid works -> try smaller
    else: lo = mid + 1
return lo                       # first feasible value`,
    pitfalls: [
      'Infinite loops from a wrong mid or update rule',
      'Inclusive vs exclusive hi (n vs n−1)',
      'Overflow in other languages — use lo + (hi−lo)//2',
    ],
    complexity: 'O(log n) per search.',
  },
  {
    id: 'lesson-linked-list',
    pattern: 'Linked List',
    oneLiner: 'Pointer surgery made safe with a dummy head and fast/slow pointers.',
    theory: [
      'Two tools cover most problems. A dummy node in front removes the special-casing around the head for inserts and deletes.',
      'Fast/slow (tortoise–hare) pointers find the middle, detect cycles, and locate the nth-from-end in one pass with O(1) space.',
    ],
    recognize: [
      'Reverse / reorder a list',
      'Detect a cycle or find its start',
      'Find the middle',
      'Remove nth-from-end, merge sorted lists',
    ],
    skeleton: `# reverse in place
prev, cur = None, head
while cur:
    cur.next, prev, cur = prev, cur, cur.next
return prev

# fast/slow: slow ends at the middle
slow = fast = head
while fast and fast.next:
    slow, fast = slow.next, fast.next.next`,
    pitfalls: [
      'Losing node.next before re-linking it',
      'Missing null checks on fast.next',
      'Off-by-one on the middle for even-length lists',
    ],
    complexity: 'O(n) time, O(1) space.',
  },
  {
    id: 'lesson-trees',
    pattern: 'Trees',
    oneLiner: 'Recurse: solve the children, combine at the node — or BFS level by level.',
    theory: [
      'Most tree problems are a DFS that returns a value from each subtree (height, sum, validity) and combines them at the current node. Get the null base case right and the rest follows.',
      'Level-order / right-view need BFS with a queue. For a BST, the in-order traversal is sorted — exploit that for kth-smallest and validation.',
    ],
    recognize: [
      'Depth / diameter / balance / path sums',
      'Validate or build a tree',
      'Level-order or right-side view (BFS)',
      'Kth smallest / range in a BST (in-order)',
    ],
    skeleton: `def dfs(node):
    if not node: return 0            # base case
    l, r = dfs(node.left), dfs(node.right)
    # update a global answer here if needed (diameter, max-path)
    return 1 + max(l, r)             # e.g. height

# BFS by level
q = deque([root])
while q:
    for _ in range(len(q)):
        node = q.popleft()
        for c in (node.left, node.right):
            if c: q.append(c)`,
    pitfalls: [
      'Mishandling the null base case',
      'Confusing the per-node return with the global answer',
      'BST validation needs (low, high) bounds, not just parent compares',
    ],
    complexity: 'O(n) time; O(h) recursion or O(width) queue space.',
  },
  {
    id: 'lesson-heap',
    pattern: 'Heap / Priority Queue',
    oneLiner: 'Keep the k best, or always pull the current min/max, in O(log n).',
    theory: [
      'A heap gives O(log n) push/pop and O(1) peek. For "top/kth K", maintain a size-k heap (a min-heap for the k largest). For a streaming median, balance two heaps.',
      'Whenever a greedy step is "repeatedly take the smallest/largest remaining", a heap is the data structure.',
    ],
    recognize: [
      '"Kth largest/smallest" or "top K"',
      'Merge k sorted lists',
      'Median of a data stream',
      'Scheduling by frequency / cost',
    ],
    skeleton: `import heapq
h = []                          # min-heap of size k
for x in nums:
    heapq.heappush(h, x)
    if len(h) > k:
        heapq.heappop(h)        # drop the smallest
return h[0]                     # kth largest = min of the k-heap`,
    pitfalls: [
      'Python heaps are min-only — negate values for a max-heap',
      'Use tuples (key, item) to sort by a custom key',
      'Quickselect is an O(n)-average alternative for kth element',
    ],
    complexity: 'O(n log k) for the size-k pattern.',
  },
  {
    id: 'lesson-backtracking',
    pattern: 'Backtracking',
    oneLiner: 'DFS the decision tree: choose, recurse, un-choose.',
    theory: [
      'Build a candidate incrementally. At each step try each valid choice, recurse, then undo the choice (backtrack) before trying the next. Prune invalid branches as early as possible.',
      'For inputs with duplicates, sort first and skip duplicate siblings so you do not emit the same result twice.',
    ],
    recognize: [
      'All subsets / permutations / combinations',
      'Partitioning a string or set',
      '"Place N …" (N-Queens) / constraint satisfaction',
      'Grid word search',
    ],
    skeleton: `def bt(start, path):
    if is_complete(path):
        res.append(path[:])          # copy!
        return
    for i in range(start, n):
        if invalid(i): continue      # prune / skip duplicates
        path.append(choice(i))
        bt(i + 1, path)              # i to reuse, i+1 to not
        path.pop()                   # undo the choice`,
    pitfalls: [
      'Appending path without copying it',
      'Wrong start index — reuse (i) vs no-reuse (i+1)',
      'Duplicate handling: sort + skip nums[i] == nums[i−1]',
    ],
    complexity: 'Exponential — O(branches^depth); pruning is everything.',
  },
  {
    id: 'lesson-graphs',
    pattern: 'Graphs',
    oneLiner: 'Explore nodes with a visited set — BFS for shortest unweighted path, DFS for connectivity.',
    theory: [
      'Model the problem as nodes and edges (a grid is an implicit graph). BFS explores level by level → shortest path in unweighted graphs and multi-source flood fills. DFS goes deep → connected components and cycle detection.',
      'For dependency ordering on a DAG, use topological sort (Kahn: repeatedly take a node with in-degree 0).',
    ],
    recognize: [
      'Grids / islands / regions',
      'Fewest steps / shortest unweighted path',
      'Connectivity, components, "can reach"',
      'Dependencies / ordering (topological sort)',
    ],
    skeleton: `q = deque([start]); seen = {start}
while q:
    node = q.popleft()
    for nb in neighbors(node):
        if nb not in seen and valid(nb):
            seen.add(nb)             # mark on ENQUEUE
            q.append(nb)

# Kahn topo sort: start queue with in-degree 0 nodes,
# pop, append to order, decrement neighbors' in-degrees`,
    pitfalls: [
      'Marking visited on dequeue instead of enqueue → duplicates / TLE',
      'Missing grid boundary checks',
      'Forgetting disconnected components (loop over all nodes)',
    ],
    complexity: 'O(V + E) time and space.',
  },
  {
    id: 'lesson-1d-dp',
    pattern: '1-D DP',
    oneLiner: 'Define dp[i] as the answer up to i; build it from smaller subproblems.',
    theory: [
      'Pick a state (usually an index) and write a recurrence for dp[i] in terms of earlier states. Start from brute-force recursion, add memoization, then optionally rewrite bottom-up.',
      'Nail the base case and the transition, and make sure earlier states are computed before you use them.',
    ],
    recognize: [
      '"Number of ways to …"',
      '"Min/max cost to reach …"',
      'Take-or-skip choices at each index',
      'Subsequence / decode problems',
    ],
    skeleton: `dp = [base] * (n + 1)
for i in range(1, n + 1):
    dp[i] = combine(dp[i-1], dp[i-2], ...)   # the recurrence
return dp[n]

# House Robber: dp[i] = max(dp[i-1], nums[i-1] + dp[i-2])`,
    pitfalls: [
      'Wrong base case or off-by-one on indices',
      'Missing a state dimension the problem needs',
      'Iteration order that uses a not-yet-computed dp value',
    ],
    complexity: 'O(n × states) time.',
  },
  {
    id: 'lesson-2d-dp',
    pattern: '2-D DP',
    oneLiner: 'dp[i][j] over two sequences or a grid; fill the table row by row.',
    theory: [
      'Two-string and grid problems use a 2-D table where dp[i][j] depends on dp[i−1][j], dp[i][j−1], and dp[i−1][j−1]. You usually branch on whether the current characters match.',
      'Initialize the first row and column carefully; many of these compress to O(n) space with a rolling row.',
    ],
    recognize: [
      'Edit distance / longest common subsequence',
      'Grid path counting or min-path',
      'Matching two sequences',
      'Knapsack with a capacity axis',
    ],
    skeleton: `dp = [[base] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i-1] == b[j-1]:
            dp[i][j] = 1 + dp[i-1][j-1]      # match
        else:
            dp[i][j] = max(dp[i-1][j], dp[i][j-1])
return dp[n][m]`,
    pitfalls: [
      'Forgetting to initialize the first row/column',
      'Index vs character confusion (a[i−1] for dp[i])',
      'Bugs when compressing to 1-D space',
    ],
    complexity: 'O(n × m) time.',
  },
  {
    id: 'lesson-intervals',
    pattern: 'Intervals',
    oneLiner: 'Sort by start (or end), then sweep to merge, count, or pick non-overlapping.',
    theory: [
      'Almost every interval problem begins with sorting. Then a single pass merges overlaps, counts concurrency (a min-heap of end times), or greedily keeps the most non-overlapping intervals (sort by end).',
      'Choosing the sort key — start vs end — is the crux and depends on the goal.',
    ],
    recognize: [
      'Merge / insert intervals',
      'Meeting rooms / max concurrent events',
      'Remove fewest to make non-overlapping',
      'Scheduling',
    ],
    skeleton: `intervals.sort()                # by start
merged = []
for s, e in intervals:
    if merged and s <= merged[-1][1]:
        merged[-1][1] = max(merged[-1][1], e)   # overlap
    else:
        merged.append([s, e])`,
    pitfalls: [
      'Wrong sort key (start vs end) for the goal',
      'Touching intervals: "<=" vs "<" changes the answer',
      'Forgetting to sort at all',
    ],
    complexity: 'O(n log n) from the sort.',
  },

  // ----- High-frequency techniques (very common at big tech & in AI/ML DSA rounds) -----
  {
    id: 'lesson-prefix-sums',
    pattern: 'Prefix Sums',
    problemIds: ['subarray-sum-k', 'product-except-self'],
    oneLiner: 'Precompute cumulative values so any range total — or a count of ranges — is O(1).',
    theory: [
      'A prefix array P where P[i] is the sum of the first i elements lets you get any subarray sum as P[r+1] − P[l] in O(1). This turns many O(n²) scans into O(n).',
      'The killer variant (a top Meta/Amazon question): to COUNT subarrays summing to k, keep a hash map of how many times each running prefix has occurred, and at each step look for (prefix − k). Prefix/suffix products solve "product except self" without division.',
    ],
    recognize: [
      'Range sum / range answer queries',
      '"Count subarrays with sum = k"',
      'Running / cumulative aggregates',
      'Product-except-self style problems',
    ],
    skeleton: `from collections import defaultdict
count = defaultdict(int); count[0] = 1     # empty prefix
prefix = ans = 0
for x in nums:
    prefix += x
    ans += count[prefix - k]     # subarrays ending here with sum k
    count[prefix] += 1
return ans`,
    pitfalls: [
      'Forgetting to seed count[0] = 1 (misses prefixes that equal k)',
      'Off-by-one in P indexing (P has length n+1)',
      'If the array is updated between queries, you need a Fenwick/segment tree',
    ],
    complexity: 'O(n) time, O(n) space.',
  },
  {
    id: 'lesson-tries',
    pattern: 'Tries',
    oneLiner: 'A prefix tree: share common prefixes so a lookup costs O(word length), not O(#words).',
    theory: [
      'Each node holds a map of child characters and an isEnd flag. Insert and search just walk the characters. Lookup cost depends only on the key length, not how many words are stored.',
      'It shines for autocomplete, prefix queries, wildcard matching (DFS-branch on "."), and multi-pattern search on a grid (build a trie of the dictionary, DFS the grid against it).',
    ],
    recognize: [
      'Prefix search / autocomplete',
      '"Does any word start with …"',
      'Dictionary / multi-word matching',
      'Word search on a grid (Word Search II)',
    ],
    skeleton: `class Trie:
    def __init__(self):
        self.child = {}
        self.end = False
    def insert(self, w):
        node = self
        for c in w:
            node = node.child.setdefault(c, Trie())
        node.end = True
    def search(self, w):
        node = self
        for c in w:
            if c not in node.child: return False
            node = node.child[c]
        return node.end`,
    pitfalls: [
      'Forgetting isEnd → can’t distinguish a prefix from a full word',
      'Wildcard/". " search needs DFS over all children',
      'Memory blows up with a large alphabet — use a dict, not a fixed array',
    ],
    complexity: 'O(L) per insert/search in the key length L.',
  },
  {
    id: 'lesson-greedy',
    pattern: 'Greedy',
    oneLiner: 'Take the locally best choice each step and never look back — when an exchange argument proves it works.',
    theory: [
      'Greedy commits to the best-looking option now (earliest finish, farthest reach, largest first) without revisiting. It only yields the global optimum when a local choice provably can’t hurt — usually shown by an exchange argument.',
      'Sorting is the common first move. If you can’t justify the greedy choice, the problem is probably DP in disguise.',
    ],
    recognize: [
      'Interval / activity selection',
      '"Maximum reachable" or "minimum number of …"',
      'Partition / labeling problems',
      'Jump games, gas station',
    ],
    skeleton: `# Jump Game: track the farthest index reachable so far
far = 0
for i, jump in enumerate(nums):
    if i > far: return False     # a gap we can't cross
    far = max(far, i + jump)
return True`,
    pitfalls: [
      'Assuming greedy works without proof — many such problems need DP',
      'Wrong sort key',
      'Missing a counterexample that breaks the local choice',
    ],
    complexity: 'Usually O(n log n) from the sort, O(n) otherwise.',
  },
  {
    id: 'lesson-union-find',
    pattern: 'Union-Find (DSU)',
    problemIds: ['num-connected-components', 'redundant-connection', 'graph-valid-tree', 'number-of-islands-ii', 'min-cost-connect-points'],
    oneLiner: 'Track connected groups with near-O(1) union and find (path compression + union by rank).',
    theory: [
      'Every element points at a parent; find returns its group’s root, and union links two roots. With path compression and union by rank, each operation is effectively O(1) (inverse Ackermann).',
      'It’s the go-to for DYNAMIC connectivity, detecting cycles in an undirected graph (union returns false if already connected), and Kruskal’s MST.',
    ],
    recognize: [
      '"Number of connected components"',
      '"Does adding this edge create a cycle?"',
      'Incremental merging / grouping',
      'Minimum spanning tree (Kruskal)',
    ],
    skeleton: `par = list(range(n)); rank = [0]*n
def find(x):
    while par[x] != x:
        par[x] = par[par[x]]        # path compression
        x = par[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False       # already connected -> cycle
    if rank[ra] < rank[rb]: ra, rb = rb, ra
    par[rb] = ra
    rank[ra] += (rank[ra] == rank[rb])
    return True`,
    pitfalls: [
      'Skipping compression/rank → operations degrade toward O(n)',
      'Using it for directed-graph cycles (it’s for undirected connectivity)',
      'Miscounting nodes (0-indexed vs 1-indexed)',
    ],
    complexity: '≈ O(α(n)) ≈ O(1) amortized per operation.',
  },
  {
    id: 'lesson-topo-sort',
    pattern: 'Topological Sort',
    problemIds: ['course-schedule', 'course-schedule-ii', 'alien-dictionary'],
    oneLiner: 'Linearize a DAG so every edge points forward — the tool for dependencies and directed-cycle detection.',
    theory: [
      'Kahn’s algorithm: compute in-degrees, start a queue with every zero-in-degree node, then repeatedly pop one into the order and decrement its neighbors’ in-degrees, enqueuing any that hit zero.',
      'If you can’t place all n nodes, the graph has a cycle. (Reversed DFS post-order also produces a topological order.)',
    ],
    recognize: [
      'Course prerequisites / build order',
      '"Is there a valid ordering?"',
      'Detecting a cycle in a DIRECTED graph',
      'Alien dictionary (derive letter order)',
    ],
    skeleton: `indeg = [0]*n
for u in range(n):
    for v in adj[u]: indeg[v] += 1
q = deque(u for u in range(n) if indeg[u] == 0)
order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)
return order if len(order) == n else []   # [] => a cycle exists`,
    pitfalls: [
      'Forgetting the cycle check (len(order) != n)',
      'Building in-degrees in the wrong edge direction',
      'Applying it to an undirected graph',
    ],
    complexity: 'O(V + E).',
  },
  {
    id: 'lesson-advanced-graphs',
    pattern: 'Advanced Graphs',
    oneLiner: 'Weighted-graph tools: Dijkstra for non-negative weights, Bellman-Ford for negatives/hops, MST for cheapest spanning.',
    theory: [
      'BFS gives shortest paths only when edges are unweighted. With weights, use Dijkstra — a min-heap that always expands the closest unfinished node — as long as weights are non-negative.',
      'Bellman-Ford (relax all edges V−1 times) handles negative weights and "at most K stops". To connect everything at minimum total cost, build a Minimum Spanning Tree with Prim or Kruskal.',
    ],
    recognize: [
      'Weighted shortest path / min time',
      '"Cheapest flight within K stops"',
      '"Minimum cost to connect all points" (MST)',
      'Network delay time',
    ],
    skeleton: `import heapq
dist = [float('inf')]*n; dist[src] = 0
pq = [(0, src)]
while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]: continue            # stale heap entry
    for v, w in adj[u]:
        if d + w < dist[v]:
            dist[v] = d + w
            heapq.heappush(pq, (dist[v], v))`,
    pitfalls: [
      'Using Dijkstra with negative edges (wrong — use Bellman-Ford)',
      'Not skipping stale heap entries (d > dist[u])',
      '"At most K stops" needs a hop-limited relaxation, not plain Dijkstra',
    ],
    complexity: 'Dijkstra O((V+E) log V); Bellman-Ford O(V·E).',
  },
  {
    id: 'lesson-matrix',
    pattern: 'Math & Geometry',
    oneLiner: 'In-place index gymnastics on 2-D grids: transpose, rotate, spiral, boundary marking.',
    theory: [
      'Many "matrix" problems are pure index manipulation done in place for O(1) extra space. Rotate 90° = transpose then reverse each row. Spiral traversal = shrink four boundaries. Set-zeroes = use the first row/column as marker flags.',
      'These are common warm-ups at Amazon/Microsoft/Apple — clean index handling is the whole game.',
    ],
    recognize: [
      'Rotate / transpose an image',
      'Spiral order traversal',
      'Set matrix zeroes in place',
      'Any in-place grid transform',
    ],
    skeleton: `# Rotate 90° clockwise, in place
n = len(m)
for i in range(n):                 # transpose (upper triangle only)
    for j in range(i + 1, n):
        m[i][j], m[j][i] = m[j][i], m[i][j]
for row in m:                      # reverse each row
    row.reverse()`,
    pitfalls: [
      'Transposing the whole matrix instead of just the upper triangle',
      'Boundary off-by-ones in spiral traversal',
      'Overwriting marker cells before you read them',
    ],
    complexity: 'O(n·m) time, O(1) extra space.',
  },
  {
    id: 'lesson-bits',
    pattern: 'Bit Manipulation',
    oneLiner: 'XOR, AND, and shifts solve counting/parity/subset problems with no extra space.',
    theory: [
      'Memorize the identities: x ^ x = 0 and x ^ 0 = x (pairs cancel, so XOR-ing everything leaves the unique element); n & (n−1) clears the lowest set bit (count bits, power-of-two checks); shifts read or build numbers bit by bit.',
      'Bitmasks also encode subsets compactly for small-N DP.',
    ],
    recognize: [
      '"Single number" among pairs',
      'Count set bits / power of two',
      'Missing number in a range',
      'Subset enumeration via bitmask; add without "+"',
    ],
    skeleton: `# count set bits
count = 0
while n:
    n &= n - 1        # drop the lowest set bit
    count += 1

# unique element among pairs
x = 0
for v in nums: x ^= v
return x`,
    pitfalls: [
      'Signed shifts / overflow in fixed-width int languages',
      'Forgetting to mask to 32 bits (sum of two integers)',
      'Confusing bitwise & with logical and',
    ],
    complexity: 'O(n) or O(#bits).',
  },

  // ========================= ML / AI theory (classroom) =========================
  {
    id: 'lesson-ml-fundamentals',
    track: 'ml',
    pattern: 'ML Fundamentals',
    conceptIds: [
      'ml-bias-variance', 'ml-overfitting', 'ml-regularization', 'ml-precision-recall', 'ml-roc-auc',
      'ml-loss', 'ml-grad-descent', 'ml-cross-val', 'ml-imbalance', 'ml-bagging-boosting',
    ],
    oneLiner: 'The bias–variance tradeoff, how models overfit, and how you measure them honestly.',
    theory: [
      'Total error decomposes into bias² + variance + irreducible noise. A model that is too simple underfits (high bias); one that memorizes noise overfits (high variance). Regularization, more data, and simpler models trade variance for a little bias.',
      'You train by minimizing a loss with gradient descent, but you SELECT and report on a held-out validation/test set — never on training accuracy. Choosing the right metric (precision vs recall vs ROC-AUC, and PR-AUC under class imbalance) is half the battle in an interview.',
    ],
    recognize: [
      'Explain bias vs variance and how to diagnose each',
      'Precision vs recall vs F1 — and when each cost matters',
      'Why validate/test separately from training',
      'Handling class imbalance and picking the right metric',
    ],
    skeleton: `# Total error = Bias^2 + Variance + Irreducible noise
#   underfit -> high bias   |   overfit -> high variance

for epoch in range(E):              # supervised training loop
    y_hat = model(X_train)
    loss  = loss_fn(y_hat, y_train) # cross-entropy (clf) / MSE (reg)
    loss.backward()                 # compute gradients
    optimizer.step()                # w -= lr * grad
    optimizer.zero_grad()
# select the checkpoint with the best VALIDATION metric`,
    pitfalls: [
      'Reporting training accuracy instead of held-out performance',
      'Using plain accuracy on imbalanced data (use PR-AUC / recall)',
      'Tuning hyperparameters on the test set (leakage)',
    ],
  },
  {
    id: 'lesson-llms',
    track: 'ml',
    pattern: 'LLMs & Transformers',
    conceptIds: [
      'llm-attention', 'llm-transformer', 'llm-tokenization', 'llm-embeddings', 'llm-sampling',
      'llm-adapt', 'llm-context', 'llm-lora', 'llm-hallucination', 'llm-training-stages',
    ],
    oneLiner: 'How transformers work, and how you adapt an LLM: prompting vs RAG vs fine-tuning.',
    theory: [
      'A transformer layer is multi-head self-attention (each token attends to a weighted mix of all tokens) plus a feed-forward network, each wrapped in a residual connection and layer norm. Text is split into subword tokens (BPE) and mapped to embeddings.',
      'The decision that comes up constantly: to add knowledge use RAG; to change behavior/style use fine-tuning (cheaply via LoRA/PEFT); for general tasks just prompt. Hallucination comes from the model predicting plausible tokens, not truth — grounding (RAG), citations, and lower temperature reduce it.',
    ],
    recognize: [
      'Explain self-attention and a transformer block',
      'Prompting vs RAG vs fine-tuning — when each',
      'What LoRA/PEFT changes and why it is cheap',
      'Why hallucinations happen and how to reduce them',
    ],
    skeleton: `# Self-attention (per head):
#   Attention(Q,K,V) = softmax(Q Kᵀ / sqrt(d_k)) · V
# Transformer block = MHA + FFN, each with residual + LayerNorm

# Adapt an LLM — pick by NEED:
#   prompt     -> general, fast, no training
#   RAG        -> inject fresh / proprietary FACTS
#   fine-tune  -> teach STYLE / FORMAT / behavior (not new facts)
#   LoRA/PEFT  -> cheap fine-tune: freeze base, train small adapters`,
    pitfalls: [
      'Saying "fine-tune it" when the real need is fresh facts (that is RAG)',
      'Confusing embeddings (vectors) with tokens (subword ids)',
      'Ignoring the context-window / cost budget',
    ],
  },
  {
    id: 'lesson-rag',
    track: 'ml',
    pattern: 'RAG & Retrieval',
    conceptIds: ['rag-what', 'rag-vector-db', 'rag-chunking', 'rag-hybrid', 'rag-rerank', 'rag-eval', 'rag-failure'],
    oneLiner: 'The retrieval-augmented generation pipeline — and how to make its retrieval actually good.',
    theory: [
      'RAG grounds an LLM in your data: offline you chunk documents, embed them, and index them in a vector DB; online you embed the query, retrieve the top-k chunks, and stuff them into the prompt to generate a grounded, citable answer.',
      'The quality lever is retrieval, not the LLM. Hybrid search (vector + BM25) improves recall; a cross-encoder reranker sharpens precision; and you must EVALUATE with recall@k plus faithfulness/answer-relevance — "we built a RAG app" is table stakes, "we measured and improved it" is what gets you hired.',
    ],
    recognize: [
      'Draw the ingest and query pipeline end to end',
      'Why hybrid retrieval and a reranker help',
      'How you evaluate a RAG system (retrieval + generation)',
      'Common failure modes and how to debug them',
    ],
    skeleton: `# Ingest (offline):
#   docs -> chunk (with overlap) -> embed -> vector DB (ANN index)

# Query (online):
#   embed(query)
#     -> retrieve top-k        (hybrid: vector + BM25)
#     -> rerank                (cross-encoder)
#     -> build prompt          (respect context budget)
#     -> LLM -> answer + citations

# Evaluate: retrieval recall@k ; generation faithfulness + relevance`,
    pitfalls: [
      'Blaming the LLM when the retrieval is what is failing',
      'No evaluation — you cannot improve what you do not measure',
      'Chunks too big/small, or the wrong embedding model',
    ],
  },
]
