/**
 * Company-association tags for the problem bank.
 *
 * These reflect companies each problem is *commonly associated with* in community
 * interview-tag data (LeetCode company tags, Grind/Neet lists, etc.) — NOT an
 * official or guaranteed list from any company. Treat them as a high-signal focus
 * for "what does <company> tend to ask", not a promise. Associations shift over time.
 */

export interface Company {
  id: string
  label: string
  color: string
  /** 'bigtech' = broad public interview-tag data; 'ai' = AI-lab employer, data is thin/approximate. */
  group: 'bigtech' | 'ai'
}

export const COMPANIES: Company[] = [
  // Big tech with central, role-dense AI/ML orgs (recsys, ranking, ML platform, GenAI).
  { id: 'google', label: 'Google', color: '#4f8ef7', group: 'bigtech' },
  { id: 'amazon', label: 'Amazon', color: '#ff9900', group: 'bigtech' },
  { id: 'meta', label: 'Meta', color: '#a855f7', group: 'bigtech' },
  { id: 'microsoft', label: 'Microsoft', color: '#22c55e', group: 'bigtech' },
  { id: 'uber', label: 'Uber', color: '#14b8a6', group: 'bigtech' },
  { id: 'netflix', label: 'Netflix', color: '#e11d48', group: 'bigtech' },
  { id: 'linkedin', label: 'LinkedIn', color: '#2563eb', group: 'bigtech' },
  { id: 'bytedance', label: 'ByteDance / TikTok', color: '#ec4899', group: 'bigtech' },
  // AI labs — hire heavily for AI/ML engineers. Public interview-tag data is thin, so
  // these lean on core-fundamentals problems and are especially approximate.
  { id: 'openai', label: 'OpenAI', color: '#0ea5e9', group: 'ai' },
  { id: 'anthropic', label: 'Anthropic', color: '#d97706', group: 'ai' },
  { id: 'nvidia', label: 'NVIDIA', color: '#84cc16', group: 'ai' },
  { id: 'databricks', label: 'Databricks', color: '#f97316', group: 'ai' },
]

export const COMPANY_BY_ID: Record<string, Company> = Object.fromEntries(COMPANIES.map((c) => [c.id, c]))

// Short aliases keep the map below readable.
const g = 'google'
const a = 'amazon'
const m = 'meta'
const ms = 'microsoft'
const ap = 'apple'
const b = 'bloomberg'

/** Big-tech base map: problem id -> companies it is commonly associated with. */
const BASE_TAGS: Record<string, string[]> = {
  // Arrays & Hashing
  'contains-duplicate': [a, ap],
  'valid-anagram': [a, b],
  'two-sum': [g, a, m, ms, ap, b],
  'group-anagrams': [a, m, ms],
  'top-k-frequent': [a, m, ms],
  'encode-decode-strings': [g, m, a],
  'product-except-self': [g, a, m, ms, ap],
  'valid-sudoku': [a, ms, ap],
  'longest-consecutive': [g, a, m],
  'subarray-sum-k': [g, a, m, b],

  // Two Pointers
  'valid-palindrome': [m, a, ms],
  'two-sum-ii': [a, ap],
  '3sum': [a, m, ms, ap],
  'container-most-water': [a, m, b],
  'trapping-rain': [g, a, m, ap, b],

  // Sliding Window
  'best-time-stock': [a, m, ms, b],
  'longest-substring': [g, a, m, ms, b],
  'longest-repeating-replace': [g, a],
  'permutation-in-string': [ms, a],
  'min-window-substring': [g, a, m, ms],
  'sliding-window-maximum': [g, a, m],
  'longest-substring-k-distinct': [g, a],

  // Stack
  'valid-parentheses': [g, a, m, ms, b],
  'min-stack': [g, a, ms, b],
  'eval-rpn': [a, m],
  'generate-parentheses': [g, a, m, ap],
  'daily-temperatures': [g, a],
  'car-fleet': [g],
  'largest-rectangle-histogram': [g, a, ms],
  'basic-calculator-ii': [g, a, m, ms],

  // Binary Search
  'binary-search': [g, a, ap],
  'search-2d-matrix': [a, ms],
  'koko-bananas': [g, a, m],
  'find-min-rotated': [a, ms, b],
  'search-rotated': [a, m, ms, b],
  'time-based-kv': [g, a],
  'median-two-sorted': [g, a, ms, ap],
  'random-pick-weight': [g, a],

  // Linked List
  'reverse-linked-list': [a, m, ms, ap, b],
  'merge-two-lists': [a, ms, ap],
  'reorder-list': [a, m],
  'remove-nth-node': [a, m, ms],
  'copy-random-list': [a, m, ms, b],
  'add-two-numbers': [a, ms, b],
  'linked-list-cycle': [a, ms, b],
  'find-duplicate-number': [a, b],
  'lru-cache': [g, a, m, ms, b],
  'merge-k-lists': [g, a, m, ms],
  'reverse-k-group': [a, m, ms],

  // Trees
  'invert-tree': [g, a],
  'max-depth-tree': [g, a],
  'diameter-tree': [g, a, m],
  'balanced-tree': [a, b],
  'same-tree': [a, b],
  'subtree-of-another': [a, m],
  'lca-bst': [a, m, ms],
  'level-order': [a, m, ms, b],
  'right-side-view': [a, m, ms],
  'count-good-nodes': [a, ms],
  'validate-bst': [a, m, ms, b],
  'kth-smallest-bst': [a, m, ms],
  'construct-tree-pre-in': [a, ms, b],
  'binary-tree-max-path': [g, a, m, ms],
  'serialize-deserialize-tree': [g, a, m, ms, b],

  // Tries
  'implement-trie': [g, a, ms],
  'design-add-search-words': [g, a, m],
  'word-search-ii': [g, a, ms],

  // Heap / Priority Queue
  'kth-largest': [a, ap],
  'last-stone-weight': [a],
  'k-closest-origin': [g, a, m, ms],
  'kth-largest-array': [a, m, ms, ap, b],
  'task-scheduler': [g, a, m],
  'design-twitter': [a, m],
  'find-median-stream': [g, a, m, ms],

  // Backtracking
  subsets: [g, a, m],
  'combination-sum': [a, b],
  permutations: [a, m, ms],
  'subsets-ii': [a, m],
  'combination-sum-ii': [a],
  'word-search': [a, m, ms, b],
  'palindrome-partitioning': [a, b],
  'letter-combinations-phone': [g, a, m, ap],
  'n-queens': [g, a],
  'word-break-ii': [g, a],

  // Graphs
  'number-of-islands': [g, a, m, ms, b],
  'max-area-island': [g, a],
  'clone-graph': [g, a, m],
  'walls-and-gates': [g, a, m],
  'rotting-oranges': [a, ms],
  'pacific-atlantic': [g, a],
  'surrounded-regions': [g, a],
  'course-schedule': [g, a, m, ms],
  'course-schedule-ii': [g, a, m, ms],
  'graph-valid-tree': [g, a, m],
  'num-connected-components': [g, a],
  'redundant-connection': [g, a],
  'word-ladder': [g, a, m],
  'evaluate-division': [g, a, m, b],
  'number-of-islands-ii': [g, a],

  // Advanced Graphs
  'reconstruct-itinerary': [g, a],
  'min-cost-connect-points': [g, a],
  'network-delay-time': [g, a],
  'swim-in-water': [g, a],
  'alien-dictionary': [g, a, m],
  'cheapest-flights-k-stops': [g, a],

  // 1-D DP
  'climbing-stairs': [a, ap],
  'min-cost-climbing-stairs': [a],
  'house-robber': [g, a],
  'house-robber-ii': [a, ms],
  'longest-palindromic-substring': [a, m, ms, b],
  'palindromic-substrings': [a, b],
  'decode-ways': [g, a, m, ms],
  'coin-change': [g, a, b],
  'max-product-subarray': [g, a, ms],
  'word-break': [g, a, m, b],
  'longest-inc-subseq': [a, ms],
  'partition-equal-subset': [a, m],

  // 2-D DP
  'unique-paths': [g, a, b],
  'longest-common-subseq': [g, a],
  'buy-sell-cooldown': [g, a],
  'coin-change-ii': [a],
  'target-sum': [g, a, m],
  'interleaving-string': [g, a],
  'longest-increasing-path-matrix': [g, a],
  'distinct-subsequences': [g, b],
  'edit-distance': [g, a, ms, b],
  'burst-balloons': [g, a],
  'regex-matching': [g, a, m, ms],

  // Greedy
  'max-subarray': [a, ms, ap, b],
  'jump-game': [a, m, ms],
  'jump-game-ii': [a, m],
  'gas-station': [a, b],
  'hand-of-straights': [g],
  'partition-labels': [g, a, m],
  'valid-parenthesis-string': [a, b],

  // Intervals
  'insert-interval': [g, a, m, ms],
  'merge-intervals': [g, a, m, ms, b],
  'non-overlapping-intervals': [a, b],
  'meeting-rooms': [g, a, m, ms],
  'meeting-rooms-ii': [g, a, m, ms, b],
  'min-interval-query': [g],

  // Math & Geometry
  'rotate-image': [a, ms, ap],
  'spiral-matrix': [g, a, ms, ap],
  'set-matrix-zeroes': [a, ms],
  'happy-number': [g, a, ms],
  'plus-one': [g, a, ms],
  'powx-n': [g, a, m, ms, b],
  'multiply-strings': [a, m, ms],

  // Bit Manipulation
  'single-number': [a, ms, b],
  'number-of-1-bits': [a, ms, ap],
  'counting-bits': [a],
  'reverse-bits': [a, ap],
  'missing-number': [a, ms, ap, b],
  'sum-two-integers': [a, ms],
  'reverse-integer': [a, ap, b],
}

/**
 * Additional companies expressed as company -> problem ids (easier to curate this way).
 * The AI-lab sets lean on high-frequency fundamentals since public tag data is thin.
 */
const COMPANY_PROBLEM_SETS: Record<string, string[]> = {
  uber: [
    'number-of-islands', 'course-schedule', 'course-schedule-ii', 'word-ladder', 'lru-cache',
    'merge-intervals', 'meeting-rooms-ii', 'trapping-rain', 'two-sum', 'group-anagrams',
    'top-k-frequent', 'k-closest-origin', 'min-window-substring', 'longest-substring',
    'reconstruct-itinerary', 'evaluate-division', 'alien-dictionary', 'coin-change', 'decode-ways',
    'valid-parentheses', 'min-stack', 'serialize-deserialize-tree', 'design-twitter', 'insert-interval',
    'spiral-matrix', 'rotate-image', '3sum', 'product-except-self', 'subarray-sum-k',
    'network-delay-time', 'cheapest-flights-k-stops',
  ],
  netflix: [
    'two-sum', 'lru-cache', 'merge-intervals', 'top-k-frequent', 'kth-largest-array',
    'find-median-stream', 'coin-change', 'longest-substring', 'meeting-rooms-ii', 'number-of-islands',
    'word-break', 'edit-distance', 'design-twitter', 'max-subarray', 'valid-parentheses',
  ],
  linkedin: [
    'max-product-subarray', 'find-median-stream', 'merge-intervals', 'insert-interval', 'lca-bst',
    'kth-largest-array', 'word-ladder', 'lru-cache', 'serialize-deserialize-tree', 'eval-rpn',
    'max-subarray', 'coin-change', 'min-stack', 'valid-parentheses', 'permutations',
    'combination-sum', 'two-sum', 'powx-n', 'binary-tree-max-path', 'level-order',
  ],
  bytedance: [
    'number-of-islands', 'lru-cache', 'longest-substring', 'trapping-rain', 'merge-k-lists',
    'add-two-numbers', 'reverse-k-group', 'median-two-sorted', 'longest-palindromic-substring',
    'max-subarray', '3sum', 'two-sum', 'sliding-window-maximum', 'min-window-substring',
    'largest-rectangle-histogram', 'word-break', 'coin-change', 'edit-distance',
    'serialize-deserialize-tree', 'binary-tree-max-path', 'course-schedule', 'word-ladder',
    'regex-matching', 'permutations', 'subsets', 'generate-parentheses', 'spiral-matrix', 'rotate-image',
  ],
  openai: [
    'two-sum', 'lru-cache', 'longest-substring', 'merge-intervals', 'number-of-islands',
    'coin-change', 'word-break', 'valid-parentheses', 'min-stack', 'top-k-frequent',
    'k-closest-origin', 'kth-largest-array', 'edit-distance', 'serialize-deserialize-tree',
    'course-schedule', 'clone-graph', 'trapping-rain', 'find-median-stream', 'implement-trie',
    'group-anagrams', 'product-except-self', 'basic-calculator-ii',
  ],
  anthropic: [
    'two-sum', 'longest-substring', 'lru-cache', 'merge-intervals', 'valid-parentheses',
    'min-stack', 'coin-change', 'word-break', 'number-of-islands', 'top-k-frequent',
    'implement-trie', 'design-add-search-words', 'edit-distance', 'k-closest-origin',
    'kth-largest-array', 'clone-graph', 'course-schedule', 'basic-calculator-ii', 'regex-matching',
    'find-median-stream',
  ],
  nvidia: [
    'two-sum', 'single-number', 'number-of-1-bits', 'counting-bits', 'reverse-bits',
    'missing-number', 'sum-two-integers', 'reverse-linked-list', 'linked-list-cycle', 'merge-two-lists',
    'binary-search', 'rotate-image', 'spiral-matrix', 'set-matrix-zeroes', 'max-subarray',
    'coin-change', 'climbing-stairs', 'valid-parentheses', 'min-stack', 'lru-cache', 'powx-n', 'trapping-rain',
  ],
  databricks: [
    'word-break', 'lru-cache', 'merge-intervals', 'insert-interval', 'number-of-islands',
    'course-schedule', 'evaluate-division', 'min-stack', 'valid-parentheses', 'top-k-frequent',
    'kth-largest-array', 'coin-change', 'two-sum', 'group-anagrams', 'basic-calculator-ii',
    'eval-rpn', 'task-scheduler', 'meeting-rooms-ii', 'design-twitter', 'alien-dictionary',
  ],
}

/**
 * Final problem id -> companies, built by merging BASE_TAGS with COMPANY_PROBLEM_SETS.
 * Companies within each problem are ordered to match the COMPANIES list, so the row dots
 * always render in a stable order.
 */
export const COMPANY_TAGS: Record<string, string[]> = (() => {
  const order = new Map(COMPANIES.map((c, i) => [c.id, i]))
  const map: Record<string, string[]> = {}
  for (const [pid, comps] of Object.entries(BASE_TAGS)) map[pid] = [...comps]
  for (const [comp, pids] of Object.entries(COMPANY_PROBLEM_SETS)) {
    for (const pid of pids) {
      if (!map[pid]) map[pid] = []
      if (!map[pid].includes(comp)) map[pid].push(comp)
    }
  }
  for (const pid of Object.keys(map)) {
    // Drop any company ids no longer in COMPANIES (e.g. removed non-AI companies),
    // then order the remainder to match the COMPANIES list for stable dot rendering.
    map[pid] = map[pid].filter((id) => COMPANY_BY_ID[id]).sort((x, y) => (order.get(x) ?? 99) - (order.get(y) ?? 99))
  }
  return map
})()
