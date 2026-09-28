import type { Problem } from '../types'
import { COMPANY_TAGS } from './companyTags'

const LC = 'https://leetcode.com/problems/'

/**
 * The full NeetCode 150 roadmap (organized by pattern), plus a handful of extra
 * big-tech-classic problems that sit outside the 150. Company associations live in
 * companyTags.ts and are merged onto each problem below as `tags` — surfaced as the
 * per-company filter in the Practice tab.
 *
 * keyIdea is a one-line nudge — read it only when stuck.
 */
const RAW_PROBLEMS: Problem[] = [
  // ============================ Arrays & Hashing ============================
  { id: 'contains-duplicate', title: 'Contains Duplicate', pattern: 'Arrays & Hashing', difficulty: 'Easy', url: `${LC}contains-duplicate/`, keyIdea: 'Set; if size shrinks there was a dup.' },
  { id: 'valid-anagram', title: 'Valid Anagram', pattern: 'Arrays & Hashing', difficulty: 'Easy', url: `${LC}valid-anagram/`, keyIdea: 'Compare character counts (26-array or map).' },
  { id: 'two-sum', title: 'Two Sum', pattern: 'Arrays & Hashing', difficulty: 'Easy', url: `${LC}two-sum/`, keyIdea: 'Hash map of value -> index; look for target - x.' },
  { id: 'group-anagrams', title: 'Group Anagrams', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}group-anagrams/`, keyIdea: 'Sorted string (or char count) as the map key.' },
  { id: 'top-k-frequent', title: 'Top K Frequent Elements', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}top-k-frequent-elements/`, keyIdea: 'Bucket sort by frequency for O(n).' },
  { id: 'encode-decode-strings', title: 'Encode and Decode Strings', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}encode-and-decode-strings/`, keyIdea: 'Length-prefix each string: "4#word".' },
  { id: 'product-except-self', title: 'Product of Array Except Self', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}product-of-array-except-self/`, keyIdea: 'Prefix product then suffix product, no division.' },
  { id: 'valid-sudoku', title: 'Valid Sudoku', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}valid-sudoku/`, keyIdea: 'Sets per row, column, and 3x3 box (r/3, c/3).' },
  { id: 'longest-consecutive', title: 'Longest Consecutive Sequence', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}longest-consecutive-sequence/`, keyIdea: 'Set; only start counting from sequence heads (x-1 absent).' },
  { id: 'subarray-sum-k', title: 'Subarray Sum Equals K', pattern: 'Arrays & Hashing', difficulty: 'Medium', url: `${LC}subarray-sum-equals-k/`, keyIdea: 'Prefix-sum count map: seen[sum - k].' },

  // ============================ Two Pointers ============================
  { id: 'valid-palindrome', title: 'Valid Palindrome', pattern: 'Two Pointers', difficulty: 'Easy', url: `${LC}valid-palindrome/`, keyIdea: 'Converge from both ends, skip non-alphanumerics.' },
  { id: 'two-sum-ii', title: 'Two Sum II (Sorted)', pattern: 'Two Pointers', difficulty: 'Medium', url: `${LC}two-sum-ii-input-array-is-sorted/`, keyIdea: 'Move left/right inward based on sum vs target.' },
  { id: '3sum', title: '3Sum', pattern: 'Two Pointers', difficulty: 'Medium', url: `${LC}3sum/`, keyIdea: 'Sort, fix one, two-pointer the rest; skip duplicates.' },
  { id: 'container-most-water', title: 'Container With Most Water', pattern: 'Two Pointers', difficulty: 'Medium', url: `${LC}container-with-most-water/`, keyIdea: 'Move the shorter wall inward.' },
  { id: 'trapping-rain', title: 'Trapping Rain Water', pattern: 'Two Pointers', difficulty: 'Hard', url: `${LC}trapping-rain-water/`, keyIdea: 'Track max-left/max-right; water = min(maxes) - height.' },

  // ============================ Sliding Window ============================
  { id: 'best-time-stock', title: 'Best Time to Buy/Sell Stock', pattern: 'Sliding Window', difficulty: 'Easy', url: `${LC}best-time-to-buy-and-sell-stock/`, keyIdea: 'Track min-so-far, maximize price - min.' },
  { id: 'longest-substring', title: 'Longest Substring Without Repeating', pattern: 'Sliding Window', difficulty: 'Medium', url: `${LC}longest-substring-without-repeating-characters/`, keyIdea: 'Grow window; shrink from left when a char repeats.' },
  { id: 'longest-repeating-replace', title: 'Longest Repeating Char Replacement', pattern: 'Sliding Window', difficulty: 'Medium', url: `${LC}longest-repeating-character-replacement/`, keyIdea: 'Window valid while (len - maxFreq) <= k.' },
  { id: 'permutation-in-string', title: 'Permutation in String', pattern: 'Sliding Window', difficulty: 'Medium', url: `${LC}permutation-in-string/`, keyIdea: 'Fixed-size window; compare frequency counts.' },
  { id: 'min-window-substring', title: 'Minimum Window Substring', pattern: 'Sliding Window', difficulty: 'Hard', url: `${LC}minimum-window-substring/`, keyIdea: 'Expand to satisfy counts, then contract to minimize.' },
  { id: 'sliding-window-maximum', title: 'Sliding Window Maximum', pattern: 'Sliding Window', difficulty: 'Hard', url: `${LC}sliding-window-maximum/`, keyIdea: 'Monotonic decreasing deque of indices.' },
  { id: 'longest-substring-k-distinct', title: 'Longest Substring w/ K Distinct', pattern: 'Sliding Window', difficulty: 'Medium', url: `${LC}longest-substring-with-at-most-k-distinct-characters/`, keyIdea: 'Shrink when the map holds more than k keys.' },

  // ============================ Stack ============================
  { id: 'valid-parentheses', title: 'Valid Parentheses', pattern: 'Stack', difficulty: 'Easy', url: `${LC}valid-parentheses/`, keyIdea: 'Push opens, match closes against the top.' },
  { id: 'min-stack', title: 'Min Stack', pattern: 'Stack', difficulty: 'Medium', url: `${LC}min-stack/`, keyIdea: 'Second stack (or pair) tracking the running min.' },
  { id: 'eval-rpn', title: 'Evaluate Reverse Polish Notation', pattern: 'Stack', difficulty: 'Medium', url: `${LC}evaluate-reverse-polish-notation/`, keyIdea: 'Push numbers; on operator pop two and apply.' },
  { id: 'generate-parentheses', title: 'Generate Parentheses', pattern: 'Stack', difficulty: 'Medium', url: `${LC}generate-parentheses/`, keyIdea: 'Backtrack: add ( if open<n, ) if close<open.' },
  { id: 'daily-temperatures', title: 'Daily Temperatures', pattern: 'Stack', difficulty: 'Medium', url: `${LC}daily-temperatures/`, keyIdea: 'Monotonic decreasing stack of indices.' },
  { id: 'car-fleet', title: 'Car Fleet', pattern: 'Stack', difficulty: 'Medium', url: `${LC}car-fleet/`, keyIdea: 'Sort by position; compare arrival times on a stack.' },
  { id: 'largest-rectangle-histogram', title: 'Largest Rectangle in Histogram', pattern: 'Stack', difficulty: 'Hard', url: `${LC}largest-rectangle-in-histogram/`, keyIdea: 'Monotonic increasing stack; pop to compute widths.' },
  { id: 'basic-calculator-ii', title: 'Basic Calculator II', pattern: 'Stack', difficulty: 'Medium', url: `${LC}basic-calculator-ii/`, keyIdea: 'Stack of terms; handle * / immediately, + / - deferred.' },

  // ============================ Binary Search ============================
  { id: 'binary-search', title: 'Binary Search', pattern: 'Binary Search', difficulty: 'Easy', url: `${LC}binary-search/`, keyIdea: 'Standard lo/hi; mind the mid overflow and bounds.' },
  { id: 'search-2d-matrix', title: 'Search a 2D Matrix', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}search-a-2d-matrix/`, keyIdea: 'Treat it as one sorted array via index math.' },
  { id: 'koko-bananas', title: 'Koko Eating Bananas', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}koko-eating-bananas/`, keyIdea: 'Binary search on the answer (eating speed).' },
  { id: 'find-min-rotated', title: 'Find Minimum in Rotated Sorted Array', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}find-minimum-in-rotated-sorted-array/`, keyIdea: 'Compare mid to right end to pick the half with the min.' },
  { id: 'search-rotated', title: 'Search in Rotated Sorted Array', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}search-in-rotated-sorted-array/`, keyIdea: 'One half is always sorted; decide which side.' },
  { id: 'time-based-kv', title: 'Time Based Key-Value Store', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}time-based-key-value-store/`, keyIdea: 'Per key, binary search timestamps for <= target.' },
  { id: 'median-two-sorted', title: 'Median of Two Sorted Arrays', pattern: 'Binary Search', difficulty: 'Hard', url: `${LC}median-of-two-sorted-arrays/`, keyIdea: 'Binary search the partition of the smaller array.' },
  { id: 'random-pick-weight', title: 'Random Pick with Weight', pattern: 'Binary Search', difficulty: 'Medium', url: `${LC}random-pick-with-weight/`, keyIdea: 'Prefix sums + binary search a random target.' },

  // ============================ Linked List ============================
  { id: 'reverse-linked-list', title: 'Reverse Linked List', pattern: 'Linked List', difficulty: 'Easy', url: `${LC}reverse-linked-list/`, keyIdea: 'Iteratively re-point next; track prev/cur.' },
  { id: 'merge-two-lists', title: 'Merge Two Sorted Lists', pattern: 'Linked List', difficulty: 'Easy', url: `${LC}merge-two-sorted-lists/`, keyIdea: 'Dummy head; splice smaller node each step.' },
  { id: 'reorder-list', title: 'Reorder List', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}reorder-list/`, keyIdea: 'Find mid, reverse second half, merge alternately.' },
  { id: 'remove-nth-node', title: 'Remove Nth Node From End', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}remove-nth-node-from-end-of-list/`, keyIdea: 'Two pointers n apart; dummy handles head removal.' },
  { id: 'copy-random-list', title: 'Copy List with Random Pointer', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}copy-list-with-random-pointer/`, keyIdea: 'Interleave clones, or use an old->new hash map.' },
  { id: 'add-two-numbers', title: 'Add Two Numbers', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}add-two-numbers/`, keyIdea: 'Walk both lists carrying the tens digit.' },
  { id: 'linked-list-cycle', title: 'Linked List Cycle', pattern: 'Linked List', difficulty: 'Easy', url: `${LC}linked-list-cycle/`, keyIdea: "Floyd's fast/slow pointers meet inside a cycle." },
  { id: 'find-duplicate-number', title: 'Find the Duplicate Number', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}find-the-duplicate-number/`, keyIdea: "Treat values as next-pointers; Floyd's cycle detection." },
  { id: 'lru-cache', title: 'LRU Cache', pattern: 'Linked List', difficulty: 'Medium', url: `${LC}lru-cache/`, keyIdea: 'Hash map + doubly linked list for O(1) ops.' },
  { id: 'merge-k-lists', title: 'Merge K Sorted Lists', pattern: 'Linked List', difficulty: 'Hard', url: `${LC}merge-k-sorted-lists/`, keyIdea: 'Min-heap of heads, or pairwise merge (divide & conquer).' },
  { id: 'reverse-k-group', title: 'Reverse Nodes in k-Group', pattern: 'Linked List', difficulty: 'Hard', url: `${LC}reverse-nodes-in-k-group/`, keyIdea: 'Reverse each group of k; connect to the previous tail.' },

  // ============================ Trees ============================
  { id: 'invert-tree', title: 'Invert Binary Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}invert-binary-tree/`, keyIdea: 'Swap children recursively.' },
  { id: 'max-depth-tree', title: 'Maximum Depth of Binary Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}maximum-depth-of-binary-tree/`, keyIdea: '1 + max(left, right).' },
  { id: 'diameter-tree', title: 'Diameter of Binary Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}diameter-of-binary-tree/`, keyIdea: 'Return height; update global with left+right at each node.' },
  { id: 'balanced-tree', title: 'Balanced Binary Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}balanced-binary-tree/`, keyIdea: 'Return height or -1 (sentinel) when a subtree is unbalanced.' },
  { id: 'same-tree', title: 'Same Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}same-tree/`, keyIdea: 'Compare nodes in lockstep recursively.' },
  { id: 'subtree-of-another', title: 'Subtree of Another Tree', pattern: 'Trees', difficulty: 'Easy', url: `${LC}subtree-of-another-tree/`, keyIdea: 'At each node run a sameTree check.' },
  { id: 'lca-bst', title: 'Lowest Common Ancestor of BST', pattern: 'Trees', difficulty: 'Medium', url: `${LC}lowest-common-ancestor-of-a-binary-search-tree/`, keyIdea: 'Walk down until the split point between p and q.' },
  { id: 'level-order', title: 'Binary Tree Level Order Traversal', pattern: 'Trees', difficulty: 'Medium', url: `${LC}binary-tree-level-order-traversal/`, keyIdea: 'BFS with a queue, one level per iteration.' },
  { id: 'right-side-view', title: 'Binary Tree Right Side View', pattern: 'Trees', difficulty: 'Medium', url: `${LC}binary-tree-right-side-view/`, keyIdea: 'BFS; take the last node of each level.' },
  { id: 'count-good-nodes', title: 'Count Good Nodes in Binary Tree', pattern: 'Trees', difficulty: 'Medium', url: `${LC}count-good-nodes-in-binary-tree/`, keyIdea: 'DFS carrying the max seen on the path.' },
  { id: 'validate-bst', title: 'Validate BST', pattern: 'Trees', difficulty: 'Medium', url: `${LC}validate-binary-search-tree/`, keyIdea: 'Carry down (low, high) bounds for each node.' },
  { id: 'kth-smallest-bst', title: 'Kth Smallest Element in a BST', pattern: 'Trees', difficulty: 'Medium', url: `${LC}kth-smallest-element-in-a-bst/`, keyIdea: 'In-order traversal; stop at the kth node.' },
  { id: 'construct-tree-pre-in', title: 'Construct Tree (Preorder + Inorder)', pattern: 'Trees', difficulty: 'Medium', url: `${LC}construct-binary-tree-from-preorder-and-inorder-traversal/`, keyIdea: 'Preorder gives roots; inorder splits left/right.' },
  { id: 'binary-tree-max-path', title: 'Binary Tree Maximum Path Sum', pattern: 'Trees', difficulty: 'Hard', url: `${LC}binary-tree-maximum-path-sum/`, keyIdea: 'Return best downward gain; update global with split.' },
  { id: 'serialize-deserialize-tree', title: 'Serialize and Deserialize Binary Tree', pattern: 'Trees', difficulty: 'Hard', url: `${LC}serialize-and-deserialize-binary-tree/`, keyIdea: 'Preorder with null markers; rebuild via a cursor.' },

  // ============================ Tries ============================
  { id: 'implement-trie', title: 'Implement Trie (Prefix Tree)', pattern: 'Tries', difficulty: 'Medium', url: `${LC}implement-trie-prefix-tree/`, keyIdea: 'Nodes with 26 children + isEnd flag.' },
  { id: 'design-add-search-words', title: 'Add and Search Words Data Structure', pattern: 'Tries', difficulty: 'Medium', url: `${LC}design-add-and-search-words-data-structure/`, keyIdea: 'Trie with DFS branching on the "." wildcard.' },
  { id: 'word-search-ii', title: 'Word Search II', pattern: 'Tries', difficulty: 'Hard', url: `${LC}word-search-ii/`, keyIdea: 'Build a trie of words, DFS the grid against it.' },

  // ============================ Heap / Priority Queue ============================
  { id: 'kth-largest', title: 'Kth Largest Element in a Stream', pattern: 'Heap / Priority Queue', difficulty: 'Easy', url: `${LC}kth-largest-element-in-a-stream/`, keyIdea: 'Min-heap of size k; top is the answer.' },
  { id: 'last-stone-weight', title: 'Last Stone Weight', pattern: 'Heap / Priority Queue', difficulty: 'Easy', url: `${LC}last-stone-weight/`, keyIdea: 'Max-heap; smash the two largest repeatedly.' },
  { id: 'k-closest-origin', title: 'K Closest Points to Origin', pattern: 'Heap / Priority Queue', difficulty: 'Medium', url: `${LC}k-closest-points-to-origin/`, keyIdea: 'Max-heap of size k on distance (or quickselect).' },
  { id: 'kth-largest-array', title: 'Kth Largest Element in an Array', pattern: 'Heap / Priority Queue', difficulty: 'Medium', url: `${LC}kth-largest-element-in-an-array/`, keyIdea: 'Quickselect for O(n) average, or a size-k heap.' },
  { id: 'task-scheduler', title: 'Task Scheduler', pattern: 'Heap / Priority Queue', difficulty: 'Medium', url: `${LC}task-scheduler/`, keyIdea: 'Most-frequent task sets the idle slots; formula or heap.' },
  { id: 'design-twitter', title: 'Design Twitter', pattern: 'Heap / Priority Queue', difficulty: 'Medium', url: `${LC}design-twitter/`, keyIdea: 'Merge followees’ recent tweets with a heap.' },
  { id: 'find-median-stream', title: 'Find Median from Data Stream', pattern: 'Heap / Priority Queue', difficulty: 'Hard', url: `${LC}find-median-from-data-stream/`, keyIdea: 'Two heaps: max-heap low half, min-heap high half.' },

  // ============================ Backtracking ============================
  { id: 'subsets', title: 'Subsets', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}subsets/`, keyIdea: 'Include/exclude each element; DFS the decision tree.' },
  { id: 'combination-sum', title: 'Combination Sum', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}combination-sum/`, keyIdea: 'DFS with reuse; pass start index to avoid dups.' },
  { id: 'permutations', title: 'Permutations', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}permutations/`, keyIdea: 'Swap-in-place or used[] set to build orderings.' },
  { id: 'subsets-ii', title: 'Subsets II', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}subsets-ii/`, keyIdea: 'Sort; skip duplicate siblings at the same depth.' },
  { id: 'combination-sum-ii', title: 'Combination Sum II', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}combination-sum-ii/`, keyIdea: 'Sort; each number used once; skip dup siblings.' },
  { id: 'word-search', title: 'Word Search', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}word-search/`, keyIdea: 'DFS grid; mark visited, backtrack on return.' },
  { id: 'palindrome-partitioning', title: 'Palindrome Partitioning', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}palindrome-partitioning/`, keyIdea: 'DFS cut points; recurse when the prefix is a palindrome.' },
  { id: 'letter-combinations-phone', title: 'Letter Combinations of a Phone Number', pattern: 'Backtracking', difficulty: 'Medium', url: `${LC}letter-combinations-of-a-phone-number/`, keyIdea: 'DFS across digit->letters mapping.' },
  { id: 'n-queens', title: 'N-Queens', pattern: 'Backtracking', difficulty: 'Hard', url: `${LC}n-queens/`, keyIdea: 'Place row by row; track cols and both diagonals in sets.' },
  { id: 'word-break-ii', title: 'Word Break II', pattern: 'Backtracking', difficulty: 'Hard', url: `${LC}word-break-ii/`, keyIdea: 'DFS + memoize sentence lists per suffix.' },

  // ============================ Graphs ============================
  { id: 'number-of-islands', title: 'Number of Islands', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}number-of-islands/`, keyIdea: 'Flood-fill each unvisited land cell.' },
  { id: 'max-area-island', title: 'Max Area of Island', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}max-area-of-island/`, keyIdea: 'DFS returns cell count; track the max.' },
  { id: 'clone-graph', title: 'Clone Graph', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}clone-graph/`, keyIdea: 'DFS/BFS with old->new node map.' },
  { id: 'walls-and-gates', title: 'Walls and Gates', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}walls-and-gates/`, keyIdea: 'Multi-source BFS out from every gate.' },
  { id: 'rotting-oranges', title: 'Rotting Oranges', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}rotting-oranges/`, keyIdea: 'Multi-source BFS, count minutes as levels.' },
  { id: 'pacific-atlantic', title: 'Pacific Atlantic Water Flow', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}pacific-atlantic-water-flow/`, keyIdea: 'BFS inward from each ocean; intersect reachable sets.' },
  { id: 'surrounded-regions', title: 'Surrounded Regions', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}surrounded-regions/`, keyIdea: 'Mark border-connected O’s safe; flip the rest.' },
  { id: 'course-schedule', title: 'Course Schedule', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}course-schedule/`, keyIdea: 'Detect a cycle via topological sort (Kahn/DFS).' },
  { id: 'course-schedule-ii', title: 'Course Schedule II', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}course-schedule-ii/`, keyIdea: 'Topological order via Kahn’s indegree queue.' },
  { id: 'graph-valid-tree', title: 'Graph Valid Tree', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}graph-valid-tree/`, keyIdea: 'n-1 edges + fully connected + no cycle (union-find).' },
  { id: 'num-connected-components', title: 'Number of Connected Components', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}number-of-connected-components-in-an-undirected-graph/`, keyIdea: 'Union-find; count distinct roots.' },
  { id: 'redundant-connection', title: 'Redundant Connection', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}redundant-connection/`, keyIdea: 'Union-find; the edge that joins an already-linked pair.' },
  { id: 'word-ladder', title: 'Word Ladder', pattern: 'Graphs', difficulty: 'Hard', url: `${LC}word-ladder/`, keyIdea: 'BFS over words; neighbors differ by one letter (pattern buckets).' },
  { id: 'evaluate-division', title: 'Evaluate Division', pattern: 'Graphs', difficulty: 'Medium', url: `${LC}evaluate-division/`, keyIdea: 'Weighted graph; DFS multiplying edge ratios.' },
  { id: 'number-of-islands-ii', title: 'Number of Islands II', pattern: 'Graphs', difficulty: 'Hard', url: `${LC}number-of-islands-ii/`, keyIdea: 'Union-find; add land incrementally, merge neighbors.' },

  // ============================ Advanced Graphs ============================
  { id: 'reconstruct-itinerary', title: 'Reconstruct Itinerary', pattern: 'Advanced Graphs', difficulty: 'Hard', url: `${LC}reconstruct-itinerary/`, keyIdea: 'Hierholzer’s Eulerian path; post-order append.' },
  { id: 'min-cost-connect-points', title: 'Min Cost to Connect All Points', pattern: 'Advanced Graphs', difficulty: 'Medium', url: `${LC}min-cost-to-connect-all-points/`, keyIdea: 'MST (Prim/Kruskal) over Manhattan-distance edges.' },
  { id: 'network-delay-time', title: 'Network Delay Time', pattern: 'Advanced Graphs', difficulty: 'Medium', url: `${LC}network-delay-time/`, keyIdea: "Dijkstra from source; answer is the max distance." },
  { id: 'swim-in-water', title: 'Swim in Rising Water', pattern: 'Advanced Graphs', difficulty: 'Hard', url: `${LC}swim-in-rising-water/`, keyIdea: 'Dijkstra/heap minimizing the max elevation on the path.' },
  { id: 'alien-dictionary', title: 'Alien Dictionary', pattern: 'Advanced Graphs', difficulty: 'Hard', url: `${LC}alien-dictionary/`, keyIdea: 'Build order edges from adjacent words; topological sort.' },
  { id: 'cheapest-flights-k-stops', title: 'Cheapest Flights Within K Stops', pattern: 'Advanced Graphs', difficulty: 'Medium', url: `${LC}cheapest-flights-within-k-stops/`, keyIdea: 'Bellman-Ford limited to k+1 relaxations.' },

  // ============================ 1-D Dynamic Programming ============================
  { id: 'climbing-stairs', title: 'Climbing Stairs', pattern: '1-D DP', difficulty: 'Easy', url: `${LC}climbing-stairs/`, keyIdea: 'Fibonacci: ways(n) = ways(n-1) + ways(n-2).' },
  { id: 'min-cost-climbing-stairs', title: 'Min Cost Climbing Stairs', pattern: '1-D DP', difficulty: 'Easy', url: `${LC}min-cost-climbing-stairs/`, keyIdea: 'dp[i] = cost[i] + min(dp[i-1], dp[i-2]).' },
  { id: 'house-robber', title: 'House Robber', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}house-robber/`, keyIdea: 'rob(i) = max(skip, nums[i] + rob(i-2)).' },
  { id: 'house-robber-ii', title: 'House Robber II', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}house-robber-ii/`, keyIdea: 'Circular: max of robbing [0..n-2] vs [1..n-1].' },
  { id: 'longest-palindromic-substring', title: 'Longest Palindromic Substring', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}longest-palindromic-substring/`, keyIdea: 'Expand around each center (2n-1 centers).' },
  { id: 'palindromic-substrings', title: 'Palindromic Substrings', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}palindromic-substrings/`, keyIdea: 'Count expansions around every center.' },
  { id: 'decode-ways', title: 'Decode Ways', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}decode-ways/`, keyIdea: 'dp[i] from 1-digit and valid 2-digit (10-26) splits.' },
  { id: 'coin-change', title: 'Coin Change', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}coin-change/`, keyIdea: 'dp[amt] = 1 + min over coins of dp[amt-coin].' },
  { id: 'max-product-subarray', title: 'Maximum Product Subarray', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}maximum-product-subarray/`, keyIdea: 'Track running max AND min (negatives flip them).' },
  { id: 'word-break', title: 'Word Break', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}word-break/`, keyIdea: 'dp[i] true if some split j..i is a dictionary word.' },
  { id: 'longest-inc-subseq', title: 'Longest Increasing Subsequence', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}longest-increasing-subsequence/`, keyIdea: 'Patience sorting: binary-search tails array, O(n log n).' },
  { id: 'partition-equal-subset', title: 'Partition Equal Subset Sum', pattern: '1-D DP', difficulty: 'Medium', url: `${LC}partition-equal-subset-sum/`, keyIdea: 'Subset-sum to total/2; boolean DP over reachable sums.' },

  // ============================ 2-D Dynamic Programming ============================
  { id: 'unique-paths', title: 'Unique Paths', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}unique-paths/`, keyIdea: 'dp[i][j] = dp[i-1][j] + dp[i][j-1] (or a combinatorial C).' },
  { id: 'longest-common-subseq', title: 'Longest Common Subsequence', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}longest-common-subsequence/`, keyIdea: 'Match -> 1+diag; else max(up, left).' },
  { id: 'buy-sell-cooldown', title: 'Buy/Sell Stock With Cooldown', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}best-time-to-buy-and-sell-stock-with-cooldown/`, keyIdea: 'State machine: hold / sold / rest.' },
  { id: 'coin-change-ii', title: 'Coin Change II', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}coin-change-ii/`, keyIdea: 'Count combinations: iterate coins outer, amounts inner.' },
  { id: 'target-sum', title: 'Target Sum', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}target-sum/`, keyIdea: 'Reduce to subset-sum; memoize (index, runningSum).' },
  { id: 'interleaving-string', title: 'Interleaving String', pattern: '2-D DP', difficulty: 'Medium', url: `${LC}interleaving-string/`, keyIdea: 'dp[i][j]: can s1[..i]+s2[..j] form s3[..i+j]?' },
  { id: 'longest-increasing-path-matrix', title: 'Longest Increasing Path in a Matrix', pattern: '2-D DP', difficulty: 'Hard', url: `${LC}longest-increasing-path-in-a-matrix/`, keyIdea: 'DFS + memo per cell (DAG longest path).' },
  { id: 'distinct-subsequences', title: 'Distinct Subsequences', pattern: '2-D DP', difficulty: 'Hard', url: `${LC}distinct-subsequences/`, keyIdea: 'dp[i][j] counts ways; branch on char match.' },
  { id: 'edit-distance', title: 'Edit Distance', pattern: '2-D DP', difficulty: 'Hard', url: `${LC}edit-distance/`, keyIdea: '2-D DP; insert/delete/replace = 1 + neighbor min.' },
  { id: 'burst-balloons', title: 'Burst Balloons', pattern: '2-D DP', difficulty: 'Hard', url: `${LC}burst-balloons/`, keyIdea: 'Interval DP on last-balloon-to-burst in each range.' },
  { id: 'regex-matching', title: 'Regular Expression Matching', pattern: '2-D DP', difficulty: 'Hard', url: `${LC}regular-expression-matching/`, keyIdea: 'DP over (i,j); "*" means zero or more of the prev char.' },

  // ============================ Greedy ============================
  { id: 'max-subarray', title: 'Maximum Subarray', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}maximum-subarray/`, keyIdea: 'Kadane: reset running sum when it goes negative.' },
  { id: 'jump-game', title: 'Jump Game', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}jump-game/`, keyIdea: 'Track the farthest reachable index greedily.' },
  { id: 'jump-game-ii', title: 'Jump Game II', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}jump-game-ii/`, keyIdea: 'BFS-style: extend the current jump window minimally.' },
  { id: 'gas-station', title: 'Gas Station', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}gas-station/`, keyIdea: 'If total gas >= cost, the running-deficit reset point is the start.' },
  { id: 'hand-of-straights', title: 'Hand of Straights', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}hand-of-straights/`, keyIdea: 'Greedily build groups from the smallest remaining card.' },
  { id: 'merge-triplets-target', title: 'Merge Triplets to Form Target', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}merge-triplets-to-form-target-triplet/`, keyIdea: 'Keep triplets that never exceed target; union their maxes.' },
  { id: 'partition-labels', title: 'Partition Labels', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}partition-labels/`, keyIdea: 'Extend each part to the last index of every char in it.' },
  { id: 'valid-parenthesis-string', title: 'Valid Parenthesis String', pattern: 'Greedy', difficulty: 'Medium', url: `${LC}valid-parenthesis-string/`, keyIdea: 'Track a min/max range of open-paren counts.' },

  // ============================ Intervals ============================
  { id: 'insert-interval', title: 'Insert Interval', pattern: 'Intervals', difficulty: 'Medium', url: `${LC}insert-interval/`, keyIdea: 'Add befores, merge overlaps, add afters.' },
  { id: 'merge-intervals', title: 'Merge Intervals', pattern: 'Intervals', difficulty: 'Medium', url: `${LC}merge-intervals/`, keyIdea: 'Sort by start; extend or push based on overlap.' },
  { id: 'non-overlapping-intervals', title: 'Non-overlapping Intervals', pattern: 'Intervals', difficulty: 'Medium', url: `${LC}non-overlapping-intervals/`, keyIdea: 'Sort by end; greedily keep earliest-ending, drop clashes.' },
  { id: 'meeting-rooms', title: 'Meeting Rooms', pattern: 'Intervals', difficulty: 'Easy', url: `${LC}meeting-rooms/`, keyIdea: 'Sort by start; any overlap of adjacent pairs = false.' },
  { id: 'meeting-rooms-ii', title: 'Meeting Rooms II', pattern: 'Intervals', difficulty: 'Medium', url: `${LC}meeting-rooms-ii/`, keyIdea: 'Min-heap of end times = concurrent rooms needed.' },
  { id: 'min-interval-query', title: 'Minimum Interval to Include Each Query', pattern: 'Intervals', difficulty: 'Hard', url: `${LC}minimum-interval-to-include-each-query/`, keyIdea: 'Sort queries + intervals; heap of sizes covering the query.' },

  // ============================ Math & Geometry ============================
  { id: 'rotate-image', title: 'Rotate Image', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}rotate-image/`, keyIdea: 'Transpose then reverse each row (in place).' },
  { id: 'spiral-matrix', title: 'Spiral Matrix', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}spiral-matrix/`, keyIdea: 'Shrink four boundaries as you peel layers.' },
  { id: 'set-matrix-zeroes', title: 'Set Matrix Zeroes', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}set-matrix-zeroes/`, keyIdea: 'Use first row/col as marker flags for O(1) space.' },
  { id: 'happy-number', title: 'Happy Number', pattern: 'Math & Geometry', difficulty: 'Easy', url: `${LC}happy-number/`, keyIdea: 'Cycle detection on digit-square sums.' },
  { id: 'plus-one', title: 'Plus One', pattern: 'Math & Geometry', difficulty: 'Easy', url: `${LC}plus-one/`, keyIdea: 'Add from the right, carry; prepend 1 if all nines.' },
  { id: 'powx-n', title: 'Pow(x, n)', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}powx-n/`, keyIdea: 'Fast exponentiation by squaring; handle negative n.' },
  { id: 'multiply-strings', title: 'Multiply Strings', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}multiply-strings/`, keyIdea: 'Grade-school multiply into a digit array (i+j positions).' },
  { id: 'detect-squares', title: 'Detect Squares', pattern: 'Math & Geometry', difficulty: 'Medium', url: `${LC}detect-squares/`, keyIdea: 'Count points; for a query, look for diagonal corners.' },

  // ============================ Bit Manipulation ============================
  { id: 'single-number', title: 'Single Number', pattern: 'Bit Manipulation', difficulty: 'Easy', url: `${LC}single-number/`, keyIdea: 'XOR everything; pairs cancel out.' },
  { id: 'number-of-1-bits', title: 'Number of 1 Bits', pattern: 'Bit Manipulation', difficulty: 'Easy', url: `${LC}number-of-1-bits/`, keyIdea: 'n &= n-1 clears the lowest set bit each loop.' },
  { id: 'counting-bits', title: 'Counting Bits', pattern: 'Bit Manipulation', difficulty: 'Easy', url: `${LC}counting-bits/`, keyIdea: 'dp[i] = dp[i >> 1] + (i & 1).' },
  { id: 'reverse-bits', title: 'Reverse Bits', pattern: 'Bit Manipulation', difficulty: 'Easy', url: `${LC}reverse-bits/`, keyIdea: 'Shift result left, OR in the low bit of n, 32 times.' },
  { id: 'missing-number', title: 'Missing Number', pattern: 'Bit Manipulation', difficulty: 'Easy', url: `${LC}missing-number/`, keyIdea: 'XOR indices with values, or use the sum formula.' },
  { id: 'sum-two-integers', title: 'Sum of Two Integers', pattern: 'Bit Manipulation', difficulty: 'Medium', url: `${LC}sum-of-two-integers/`, keyIdea: 'XOR = sum without carry; (AND<<1) = carry; loop.' },
  { id: 'reverse-integer', title: 'Reverse Integer', pattern: 'Bit Manipulation', difficulty: 'Medium', url: `${LC}reverse-integer/`, keyIdea: 'Pop/push digits; check 32-bit overflow before it happens.' },
]

/** Problems with their company associations merged in from companyTags.ts. */
export const PROBLEMS: Problem[] = RAW_PROBLEMS.map((p) => ({
  ...p,
  tags: COMPANY_TAGS[p.id] ?? [],
}))

export const PATTERNS: string[] = Array.from(new Set(PROBLEMS.map((p) => p.pattern)))
