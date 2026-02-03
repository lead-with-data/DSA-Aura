
import { Day, RitualStage, TimerStage } from './types';

export const RITUAL_STAGES: RitualStage[] = [
  { stage: TimerStage.THEORY, duration: 15, description: 'Read pattern theory. Do not code yet.' },
  { stage: TimerStage.TEMPLATE, duration: 15, description: 'Write the template from memory. Blind reconstruction.' },
  { stage: TimerStage.EXECUTION, duration: 60, description: 'Solve 2-3 core problems. If stuck >20m, look at solution, then rewrite from scratch.' },
  { stage: TimerStage.ANKI, duration: 30, description: 'Flashcards for pattern logic. Focus on "why", not just "how".' },
  { stage: TimerStage.ASSESSMENT, duration: 15, description: 'Neural diagnostic verification. Final mastery check.' },
];

export const CURRICULUM: Day[] = [
  {
    day: 0,
    topic: 'Introduction: The Engineering Framework',
    category: 'Fundamentals',
    phase: 'Orientation',
    goal: 'Establishing core mental models for computational efficiency and problem-solving architecture.',
    cpTranslation: 'Foundations of Computational Efficiency',
    logicalOverview: [
      `CHAPTER 1: THE DATA-ALGORITHM DUALITY. Software engineering is primarily the management of information. Data Structures define how we organize information (the nouns), and Algorithms define how we process it (the verbs). At scale, logical efficiency becomes the primary constraint of a system. Mastering these patterns allows you to manage information entropy in complex systems.`,
      `CHAPTER 2: MEMORY HIERARCHY & LATENCY. Before optimizing, you must Understand the hardware constraints. Memory is either contiguous (Arrays) or non-contiguous (Linked Lists). Contiguous memory offers O(1) random access but O(N) insertion/deletion. Non-contiguous memory allows flexible insertion but requires O(N) traversal. Our goal is to select the structure that minimizes CPU cycles for the required operation.`,
      `CHAPTER 3: COMPUTATIONAL COMPLEXITY (BIG O). Big O notation describes the growth rate of an algorithm relative to input size. O(1) is constant, O(log N) is logarithmic (halving the search space), O(N) is linear, and O(N²) is quadratic. In production environments, understanding these curves allows you to predict system performance and prevent scaling bottlenecks.`,
      `CHAPTER 4: SPACE-TIME TRADE-OFFS. Optimization is often a balanced sacrifice. In modern computing, memory is often more abundant than CPU cycles. A common engineering strategy is to introduce auxiliary data structures (like HashMaps or Sets) to store intermediate state, reducing time complexity from quadratic to linear. You trade O(N) space to regain O(N) time.`,
      `CHAPTER 5: THE STRUCTURED INTERVIEW. Technical interviews assess your ability to think through ambiguity and articulate trade-offs. Your goal is to move from a naive solution to an optimized architecture with clarity. Identify the bottleneck, propose a specific data structure to mitigate it, and implement the solution with confidence in your theoretical foundation.`,
      `CHAPTER 6: PATTERN RECOGNITION VS. MEMORIZATION. Success in technical interviews comes from pattern fluency, not rote memorization. When you see a problem, you should instinctively recognize the underlying pattern—such as "HashMap for O(1) lookup" or "BFS for shortest path." This intuition is built through deliberate practice and exposure to core categories.`,

      `CHAPTER 7: THE LEARNING STACK. Effective learning requires an active approach. Do not spend too much time on passive consumption of tutorials. Focus on struggling with the implementation yourself. For every hour of study, aim for three hours of hands-on problem-solving.`,

      `CHAPTER 8: SYSTEMATIC PROBLEM SOLVING. Use a structured framework for every problem:
      1. State the Naive Solution: Establish a baseline and ensure you understand the requirements.
      2. Analyze Constraints: The input size often dictates the required time complexity.
      3. Match Patterns: Check if the problem fits common categories like Sliding Window, Two Pointers, or DFS.
      4. Articulate Trade-offs: Explain why you chose a specific approach over others.
      5. Implementation: Write clean, modular code that handles edge cases.`,

      `CHAPTER 9: THE QUALITY THRESHOLD. Deep understanding beats surface-level volume. Before considering a problem "solved," ensure you can implement it cleanly from scratch without assistance and explain the logic to another engineer. Complexity mastery is about owning a subset of patterns completely.`,

      `CHAPTER 10: MANAGING THE PLATEAU. It is normal to feel stuck when moving to more complex topics like Dynamic Programming. This is a sign of your mental models reorganizing. When this happens, revisit simpler problems with added constraints to rebuild confidence and focus on core principles.`,

      `CHAPTER 11: INITIAL 30-DAY MILESTONES. 
      Week 1: Focus on Arrays, Hashing, and Two Pointers.
      Week 2: Focus on Trees, Recursion, and BFS/DFS.
      Week 3: Focus on Graphs and Advanced Data Structures.
      Week 4: Focus on Dynamic Programming and Optimization.
      
      Consistency is the key multiplier. Ten minutes of daily focus is more effective than sporadic marathon sessions.`
    ],
    strategicObjectives: [
      "Internalize standard complexity classes (Constant, Logarithmic, Linear, Quadratic).",
      "Develop the ability to identify computational bottlenecks in code.",
      "Understand when to trade memory (Space) for speed (Time)."
    ],
    interviewTips: [
      "Articulate the time and space complexity of your brute-force solution before optimizing.",
      "Consider constraints (N) to determine if O(n log n) or O(n) is the required target.",
      "Discuss the trade-offs between average-case and worst-case performance."
    ],
    ankiQuestions: [
      { question: "What is the primary difference between an Array and a Linked List in random access?", answer: "Arrays provide O(1) random access via index; Linked Lists require O(n) traversal." },
      { question: "Why is Binary Search logarithmic ($O(\log N)$)?", answer: "Because it reduces the search space by half at every step." },
      { question: "What is a 'Space-Time Trade-off'?", answer: "Using extra memory (e.g., a HashMap) to reduce the time required to complete a task." }
    ],
    mcqs: [
      {
        id: 'q0-1',
        question: "If a system handles 1 billion items and requires a result in under 40 operations, which complexity is required?",
        options: ["O(N)", "O(N log N)", "O(log N)", "O(1)"],
        correctAnswerIndex: 2,
        explanation: "Logarithmic complexity scales such that $\log_2(10^9) \approx 30$, fitting within the 40-operation limit."
      }
    ],
    problems: [
      {
        id: '0-1',
        name: 'Complexity Analysis',
        difficulty: 'Easy',
        description: 'Identify the time complexity of core algorithms (Binary Search, Sorting, etc.).',
        solution: 'Binary Search: O(log N); QuickSort: O(N log N); Linear Search: O(N).'
      }
    ],
    templateSnippet: `# Computational Complexity Cheat Sheet\n\n# O(1) - Constant Access\nval = hashmap['key']\n\n# O(log n) - Logarithmic (Halving data)\n# Binary search mechanism\n\n# O(n) - Linear (Single pass)\nfor item in data: pass\n\n# O(n log n) - Standard Sorting\ndata.sort()`
  },
  {
    day: 1,
    topic: 'HashMaps: Memory Management',
    category: 'HashMaps',
    phase: 'Phase 1',
    goal: 'Leveraging auxiliary space to achieve O(1) time complexity.',
    cpTranslation: 'Frequency arrays and hash-based lookups',
    logicalOverview: [
      "Utilize key-value pairs to store and retrieve data in constant time O(1).",
      "Frequency tracking: Counting occurrences of elements to solve existence problems.",
      "Complements: Calculate (Target - Current) and check for existence to eliminate nested loops."
    ],
    strategicObjectives: [
      "Master high-level map structures (defaultdict and Counter) for frequency counting.",
      "Understand the trade-offs between Maps (Value Storage) and Sets (Existence Checks).",
      "Implement indexing strategies for storing element positions."
    ],
    interviewTips: [
      "When asked to optimize time complexity, consider utilizing a HashMap to transition from O(N²) to O(N).",
      "Discuss domain constraints (e.g., fixed character ranges) to suggest optimized array-based replacements for maps.",
      "Mention internal mechanics like hashing collisions and load factors for comprehensive technical depth."
    ],
    ankiQuestions: [
      { question: "When is a Hashmap better than a sorted array + binary search?", answer: "When you need frequent O(1) lookups and the data isn't naturally sorted or doesn't need to stay sorted." },
      { question: "What is the time complexity of a Map insertion in the worst case?", answer: "O(1) average, but O(N) worst case if there are many hash collisions (rare with good hash functions)." },
      { question: "Why use 'defaultdict(int)' instead of a regular dict?", answer: "It avoids 'KeyError' by automatically initializing missing keys with a value of 0, making code cleaner for frequency counting." }
    ],
    mcqs: [
      {
        id: 'q1-1',
        question: "Interview Question: 'Given a stream of integers, find the first non-repeating number.' You decide to use a Hashmap. What should the key and value represent to solve this in O(N)?",
        options: [
          "Key: Index, Value: Number",
          "Key: Number, Value: Frequency (Count)",
          "Key: Number, Value: Boolean (IsDuplicate)",
          "Key: Frequency, Value: List of Numbers"
        ],
        correctAnswerIndex: 1,
        explanation: "By storing counts in a Hashmap ($O(N)$ time), you can then iterate the stream once more and return the first number with frequency == 1."
      },
      {
        id: 'q1-2',
        question: "The interviewer asks: 'Why not use an array of size 256 to count character frequencies instead of a Hashmap for a standard ASCII string?'",
        options: [
          "Array is slower than Hashmap",
          "Array uses more memory than Hashmap",
          "Array has O(1) access with smaller constant factors than Hashmap's hashing function",
          "There is no difference"
        ],
        correctAnswerIndex: 2,
        explanation: "For small, fixed-size domains (like ASCII 256), a fixed-size array is faster than a Hashmap because it avoids the overhead of a hashing function."
      }
    ],
    problems: [
      { id: '1-1', name: 'Two Sum', difficulty: 'Easy', description: 'The foundation. Find two numbers that add up up to a target. Tip: Store (target - current) as the key.' },
      { id: '1-2', name: 'Group Anagrams', difficulty: 'Medium', description: 'Categorize strings. Tip: Use a sorted string or character count tuple as the Map key.' },
      { id: '1-3', name: 'Top K Frequent Elements', difficulty: 'Medium', description: 'Find the most common elements. Tip: Count frequencies first, then use bucket sort or a heap.' },
      { id: '1-4', name: 'Valid Anagram', difficulty: 'Easy', description: 'Compare two strings. Are they identical in character frequent? Use one or two maps.' }
    ],
    templateSnippet: `from collections import Counter, defaultdict\n\n# Frequency Map Pattern\ncounts = defaultdict(int)\nfor x in arr:\n    counts[x] += 1\n\n# Complement / Two-Sum Pattern\nseen = {} # val -> index\nfor i, num in enumerate(nums):\n    diff = target - num\n    if diff in seen:\n        return [seen[diff], i]\n    seen[num] = i`
  },
  {
    day: 2,
    topic: 'Two Pointers',
    category: 'Two Pointers',
    phase: 'Phase 1',
    goal: 'Linear traversal with O(1) space',
    cpTranslation: 'Standard CP technique for sorted search spaces',
    logicalOverview: [
      "Exploit sorting to narrow down the search space using two indices (L, R).",
      "Collision Pattern: One at start, one at end. Move towards center based on condition.",
      "Chase Pattern: Fast and slow pointers moving at different speeds (Cycle detection)."
    ],
    strategicObjectives: [
      "Identify problems that become solvable in O(N) once the array is sorted.",
      "Learn the condition logic: When to increment L and when to decrement R.",
      "Implement the 'Three Pointer' variant for 3Sum problems."
    ],
    interviewTips: [
      "If the input is sorted, 'Two Pointers' is almost always the answer. If it's not sorted, ask yourself if sorting would help.",
      "Always check your loop condition (L < R vs L <= R). A common mistake is missing the middle element.",
      "Explain the O(1) space benefit clearly. Interviewers love hearing that you're thinking about memory constraints."
    ],
    ankiQuestions: [
      { question: "What is the primary prerequisite for using the Two Pointer 'Collision' pattern?", answer: "The data set must be sorted." },
      { question: "How do you avoid duplicates in 3Sum using Two Pointers?", answer: "After finding a valid triplet, skip all identical adjacent elements for both pointers using a while loop." },
      { question: "What is the 'Fast/Slow' pointer pattern typically used for?", answer: "Cycle detection in linked lists or arrays (Floyd's Cycle-Finding Algorithm)." }
    ],
    problems: [
      { id: '2-1', name: 'Valid Palindrome', difficulty: 'Easy', description: 'Check if a string reads the same forwards and backwards ignoring non-alphanumeric chars. Tip: Clean string first, then L/R pointers.' },
      { id: '2-2', name: '3Sum', difficulty: 'Medium', description: 'Find all unique triplets that sum to zero. Tip: Sort first, then iterate i and use Two Pointers for the remaining part.' },
      { id: '2-3', name: 'Container With Most Water', difficulty: 'Medium', description: 'Find two lines that form a container holding the most water. Tip: L and R at ends, move the shorter pointer inward.' },
      { id: '2-4', name: 'Two Sum II (Sorted)', difficulty: 'Easy', description: 'Find two numbers in a sorted array that sum to target. Use L and R pointers for O(N).' }
    ],
    templateSnippet: `def two_pointer_logic(arr):\n    arr.sort() # Critical requirement\n    L, R = 0, len(arr) - 1\n    while L < R:\n        curr_sum = arr[L] + arr[R]\n        if curr_sum == target:\n            return True\n        elif curr_sum < target:\n            L += 1\n        else:\n            R -= 1\n    return False`
  },
  {
    day: 3, topic: 'Sliding Window (Fixed)', category: 'Sliding Window', phase: 'Phase 1', goal: 'O(N) operations on subarrays',
    cpTranslation: 'Optimizing nested loops for range queries',
    logicalOverview: ['Maintain a window of size K.', 'Slide window right: Add new element, remove old element.', 'Avoid re-calculating the inner sum/product.'],
    strategicObjectives: ['Identify fixed subarray size problems.', 'Master the add/remove content pattern.'],
    interviewTips: ['Mention O(1) update step vs O(K) re-calculation.'],
    ankiQuestions: [], problems: [
      { id: '3-1', name: 'Max Sum Subarray', difficulty: 'Easy', description: 'Find max sum of subarray of size K.' },
      { id: '3-2', name: 'Defuse the Bomb', difficulty: 'Easy', description: 'Circular sliding window. Sum of next K elements.' },
      { id: '3-3', name: 'Permutation in String', difficulty: 'Medium', description: 'Check if s1 is a permutation of any substring in s2. Use frequency map window.' },
      { id: '3-4', name: 'Find All Anagrams in a String', difficulty: 'Medium', description: 'Return all start indices of s2\'s anagrams in s1.' }
    ],
    templateSnippet: `def sliding_window_fixed(arr, k):\n    curr = sum(arr[:k])\n    ans = curr\n    for i in range(k, len(arr)):\n        curr += arr[i] - arr[i-k]\n        ans = max(ans, curr)\n    return ans`
  },
  {
    day: 4, topic: 'Sliding Window (Dynamic)', category: 'Sliding Window', phase: 'Phase 1', goal: 'Variable size window based on constraints',
    cpTranslation: 'Tow pointers moving in same direction',
    logicalOverview: ['Expand R until condition breaks.', 'Contract L until condition is valid again.', 'Update answer at every valid state.'],
    strategicObjectives: ['Handling valid/invalid states.', 'Minimum window logic.'],
    interviewTips: ['Explain why it is O(N) despite nested while loop (L and R move at most N times).'],
    ankiQuestions: [], problems: [
      { id: '4-1', name: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', description: 'Find length of longest substring with unique chars.' },
      { id: '4-2', name: 'Longest Repeating Character Replacement', difficulty: 'Medium', description: 'Max substring length after at most K flips.' },
      { id: '4-3', name: 'Minimum Window Substring', difficulty: 'Hard', description: 'Smallest window containing all characters of T.' },
      { id: '4-4', name: 'Subarray Product Less Than K', difficulty: 'Medium', description: 'Count all subarrays where product is < K.' }
    ],
    templateSnippet: `def sliding_window_dynamic(s):\n    L = 0\n    window = set()\n    res = 0\n    for R in range(len(s)):\n        while s[R] in window:\n            window.remove(s[L])\n            L += 1\n        window.add(s[R])\n        res = max(res, R - L + 1)\n    return res`
  },
  {
    day: 5, topic: 'The Stack', category: 'Stacks', phase: 'Phase 1', goal: 'LIFO (Last In First Out) Logic',
    cpTranslation: 'Processing nested structures or tracking "latest" state',
    logicalOverview: ['Use list as stack: append() and pop().', 'Matching brackets/tags.', 'Backtracking state history.'],
    strategicObjectives: ['Recognize nested dependency problems.', 'Valid Parentheses pattern.'],
    interviewTips: ['Stack is O(N) space, O(1) push/pop.'],
    ankiQuestions: [], problems: [
      { id: '5-1', name: 'Valid Parentheses', difficulty: 'Easy', description: 'Check if brackets are balanced.' },
      { id: '5-2', name: 'Min Stack', difficulty: 'Medium', description: 'Design a stack that supports getMin() in O(1).' },
      { id: '5-3', name: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', description: 'Solve math expressions from postfix form.' },
      { id: '5-4', name: 'Simplify Path', difficulty: 'Medium', description: 'Convert Unix-style absolute path to canonical path.' }
    ],
    templateSnippet: `stack = []\nfor c in s:\n    if c in closing:\n        if not stack or stack[-1] != closing[c]: return False\n        stack.pop()\n    else:\n        stack.append(c)`
  },
  {
    day: 6, topic: 'Monotonic Stack', category: 'Stacks', phase: 'Phase 1', goal: 'Find Next Greater/Smaller Element',
    cpTranslation: 'Optimizing O(N^2) search for nearest values',
    logicalOverview: ['Maintain a stack that is always increasing or decreasing.', 'When a new element breaks the order, process elements from stack.', 'Solves "next greater element" in O(N).'],
    strategicObjectives: ['Visualize the "waiting" elements in stack.', 'Trapping Rain Water logic.'],
    interviewTips: ['Explain how every element is pushed and popped exactly once <=> O(N).'],
    ankiQuestions: [], problems: [
      { id: '6-1', name: 'Daily Temperatures', difficulty: 'Medium', description: 'Number of days until warmer temperature.' },
      { id: '6-2', name: 'Online Stock Span', difficulty: 'Medium', description: 'Count consecutive days with price <= current.' },
      { id: '6-3', name: 'Largest Rectangle in Histogram', difficulty: 'Hard', description: 'Find max area. Tip: Use stack to track width expansion.' },
      { id: '6-4', name: 'Trapping Rain Water', difficulty: 'Hard', description: 'Calculate trapped water between blocks using boundaries.' }
    ],
    templateSnippet: `stack = [] # indices\nres = [0] * len(temps)\nfor i, t in enumerate(temps):\n    while stack and t > temps[stack[-1]]:\n        idx = stack.pop()\n        res[idx] = i - idx\n    stack.append(i)`
  },
  {
    day: 7, topic: 'Binary Search', category: 'Binary Search', phase: 'Phase 1', goal: 'Logarithmic Search in Sorted Space',
    cpTranslation: 'Divide and Conquer on search space',
    logicalOverview: ['Sorted requirement.', 'Calculate mid. Decide Left or Right.', 'Handle loop termination carefully (L <= R).'],
    strategicObjectives: ['Standard Binary Search.', 'Finding boundaries (first/last occurrence).'],
    interviewTips: ['Always clarify duplicates handling.'],
    ankiQuestions: [], problems: [
      { id: '7-1', name: 'Binary Search', difficulty: 'Easy', description: 'Standard O(log n) search.' },
      { id: '7-2', name: 'Search a 2D Matrix', difficulty: 'Medium', description: 'Find target in sorted rows/cols in O(log(m*n)).' },
      { id: '7-3', name: 'Search in Rotated Sorted Array', difficulty: 'Medium', description: 'Find target even when the sorted array is shifted.' },
      { id: '7-4', name: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', description: 'Locate the pivot point in O(log N).' }
    ],
    templateSnippet: `L, R = 0, len(arr) - 1\nwhile L <= R:\n    mid = (L + R) // 2\n    if arr[mid] == target: return mid\n    elif arr[mid] < target: L = mid + 1\n    else: R = mid - 1`
  },
  {
    day: 8, topic: 'Binary Search on Answer', category: 'Binary Search', phase: 'Phase 2', goal: 'Search over a range of possible values',
    cpTranslation: 'Minimizing max, Maximizing min problems',
    logicalOverview: ['Search space is not an array, but a range of integers.', 'Check function is monotonic (True then False).', 'Find the boundary.'],
    strategicObjectives: ['Koko Eating Bananas.', 'Capacity problems.'],
    interviewTips: ['Identify when the answer range is monotonic.'],
    ankiQuestions: [], problems: [
      { id: '8-1', name: 'Koko Eating Bananas', difficulty: 'Medium', description: 'Find min eating speed to finish within H hours.' },
      { id: '8-2', name: 'Minimum Number of Days to Make m Bouquets', difficulty: 'Medium', description: 'Search over the day range to satisfy the bouquet constraint.' },
      { id: '8-3', name: 'Split Array Largest Sum', difficulty: 'Hard', description: 'Minimize the maximum sum when splitting into M subarrays.' },
      { id: '8-4', name: 'Capacity To Ship Packages Within D Days', difficulty: 'Medium', description: 'Find min ship capacity using BS on the weight range.' }
    ],
    templateSnippet: `def check(k): ...\nL, R = 1, max(piles)\nres = R\nwhile L <= R:\n    k = (L + R) // 2\n    if check(k):\n        res = k\n        R = k - 1\n    else:\n        L = k + 1`
  },
  {
    day: 9, topic: 'Linked Lists (Manipulation)', category: 'Linked Lists', phase: 'Phase 2', goal: 'Pointer gymnastics',
    cpTranslation: 'Not common in CP, strictly for interviews',
    logicalOverview: ['Reversing a list.', 'Merging sorted lists.', 'Floyd’s Cycle Detection.'],
    strategicObjectives: ['Reverse Linked List.', 'Merge Two Sorted Lists.'],
    interviewTips: ['Draw the pointers!'],
    ankiQuestions: [], problems: [
      { id: '9-1', name: 'Reverse Linked List', difficulty: 'Easy', description: 'Reverse a singly linked list.' },
      { id: '9-2', name: 'Merge Two Sorted Lists', difficulty: 'Easy', description: 'Combine two sorted lists into one sorted output.' },
      { id: '9-3', name: 'Reorder List', difficulty: 'Medium', description: 'L0 → Ln → L1 → Ln-1 pattern. Tip: Find middle, reverse second half, merge.' },
      { id: '9-4', name: 'Remove Nth Node From End of List', difficulty: 'Medium', description: 'Use two pointers with a gap of N to find the target node.' }
    ],
    templateSnippet: `prev, curr = None, head\nwhile curr:\n    temp = curr.next\n    curr.next = prev\n    prev = curr\n    curr = temp\nreturn prev`
  },
  {
    day: 10, topic: 'Linked Lists (Pointers)', category: 'Linked Lists', phase: 'Phase 2', goal: 'Complex Structure Management',
    cpTranslation: 'System design micro-patterns',
    logicalOverview: ['Fast & Slow pointers (Middle of list).', 'Deep Copy with Random Pointer.', 'LRU Cache principles.'],
    strategicObjectives: ['Copy List with Random Pointer.', 'LRU Cache.'],
    interviewTips: ['Hashmap mapping old_node -> new_node used often.'],
    ankiQuestions: [], problems: [
      { id: '10-1', name: 'Copy List with Random Pointer', difficulty: 'Medium', description: 'Deep copy a list with random pointers.' },
      { id: '10-2', name: 'Linked List Cycle', difficulty: 'Easy', description: 'Floyd\'s Cycle detection (Fast/Slow pointers).' },
      { id: '10-3', name: 'Add Two Numbers', difficulty: 'Medium', description: 'Simulate digit-by-digit addition with carry.' },
      { id: '10-4', name: 'LRU Cache', difficulty: 'Hard', description: 'Design a data structure with O(1) get and put using HashMap + DLL.' }
    ],
    templateSnippet: `oldToNew = {None: None}\ncurr = head\nwhile curr:\n    oldToNew[curr] = Node(curr.val)\n    curr = curr.next`
  },
  {
    day: 11, topic: 'Trees (DFS)', category: 'Trees', phase: 'Phase 2', goal: 'Depth First Traversal',
    cpTranslation: 'Recursive problem solving',
    logicalOverview: ['Recursion stack.', 'Inorder (Left-Root-Right).', 'Preorder (Root-Left-Right).', 'Postorder (Left-Right-Root).'],
    strategicObjectives: ['Max Depth.', 'Invert Binary Tree.', 'Diameter.'],
    interviewTips: ['Base case is null node.'],
    ankiQuestions: [], problems: [
      { id: '11-1', name: 'Max Depth of Binary Tree', difficulty: 'Easy', description: 'Find deepest node level.' },
      { id: '11-2', name: 'Invert Binary Tree', difficulty: 'Easy', description: 'Swap left and right children for all nodes.' },
      { id: '11-3', name: 'Diameter of Binary Tree', difficulty: 'Easy', description: 'Longest path between any two nodes.' },
      { id: '11-4', name: 'Balanced Binary Tree', difficulty: 'Easy', description: 'Check if depth of subtrees differs by at most 1.' }
    ],
    templateSnippet: `def dfs(root):\n    if not root: return 0\n    return 1 + max(dfs(root.left), dfs(root.right))`
  },
  {
    day: 12, topic: 'Trees (BFS)', category: 'Trees', phase: 'Phase 2', goal: 'Level Order Traversal',
    cpTranslation: 'Shortest path on unweighted graphs',
    logicalOverview: ['Use a Queue.', 'Process level by level.', 'Track level size.'],
    strategicObjectives: ['Level Order Traversal.', 'Binary Tree Right Side View.'],
    interviewTips: ['Queue stores the current frontier.'],
    ankiQuestions: [], problems: [
      { id: '12-1', name: 'Binary Tree Level Order Traversal', difficulty: 'Medium', description: 'Return values by level.' },
      { id: '12-2', name: 'Binary Tree Right Side View', difficulty: 'Medium', description: 'The last node of every level.' },
      { id: '12-3', name: 'Count Good Nodes in Binary Tree', difficulty: 'Medium', description: 'Count nodes with value >= max value in path from root.' },
      { id: '12-4', name: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', description: 'Convert tree to string and back. Focus on preorder traversal.' }
    ],
    templateSnippet: `q = deque([root])\nwhile q:\n    for i in range(len(q)):\n        node = q.popleft()\n        # process node`
  },
  {
    day: 13, topic: 'Binary Search Trees', category: 'Trees', phase: 'Phase 2', goal: 'Ordered Tree Properties',
    cpTranslation: 'Set/Map implementation logic',
    logicalOverview: ['Left < Root < Right.', 'Inorder traversal gives sorted array.', 'Validation logic.'],
    strategicObjectives: ['Validate BST.', 'Lowest Common Ancestor.', 'Kth Smallest Element.'],
    interviewTips: ['BST properties allow O(h) search.'],
    ankiQuestions: [], problems: [
      { id: '13-1', name: 'Validate Binary Search Tree', difficulty: 'Medium', description: 'Check if a tree is a valid BST.' },
      { id: '13-2', name: 'Lowest Common Ancestor of a BST', difficulty: 'Easy', description: 'Find the split point where p and q diverge.' },
      { id: '13-3', name: 'Kth Smallest Element in a BST', difficulty: 'Medium', description: 'Use inorder traversal to find the element at index K.' },
      { id: '13-4', name: 'Construct Binary Tree from Preorder and Inorder Traversal', difficulty: 'Medium', description: 'Recursive reconstruction of unique trees.' }
    ],
    templateSnippet: `def valid(node, left, right):\n    if not node: return True\n    return left < node.val < right and valid(node.left, left, node.val) and valid(node.right, node.val, right)`
  },
  {
    day: 14, topic: 'Tries (Prefix Trees)', category: 'Tries', phase: 'Phase 2', goal: 'String Prefix Search',
    cpTranslation: 'Autocomplete systems',
    logicalOverview: ['Tree where edges are characters.', 'Mark end of word.', 'Share common prefixes.'],
    strategicObjectives: ['Implement Trie.', 'Design Add and Search Word.'],
    interviewTips: ['O(L) where L is word length, independent of N words.'],
    ankiQuestions: [], problems: [
      { id: '14-1', name: 'Implement Trie', difficulty: 'Medium', description: 'Insert, search, and startsWith.' },
      { id: '14-2', name: 'Design Add and Search Words Data Structure', difficulty: 'Medium', description: 'Trie search with "." wildcard handling.' },
      { id: '14-3', name: 'Word Search II', difficulty: 'Hard', description: 'DFS + Trie optimization to find multiple words in a grid.' },
      { id: '14-4', name: 'Replace Words', difficulty: 'Medium', description: 'Find the shortest root for every word in a sentence.' }
    ],
    templateSnippet: `class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.end = False`
  },
  {
    day: 15, topic: 'Heaps / Priority Queues', category: 'Heaps', phase: 'Phase 2', goal: 'Efficient Minimum/Maximum tracking',
    cpTranslation: 'Dijkstra and Event driven simulation',
    logicalOverview: ['Min Heap (Root is smallest).', 'Max Heap.', 'Heapify O(N), Push/Pop O(log N).'],
    strategicObjectives: ['Kth Largest Element.', 'Last Stone Weight.'],
    interviewTips: ['Find Kth largest? Use Min Heap of size K.'],
    ankiQuestions: [], problems: [
      { id: '15-1', name: 'Kth Largest Element in Stream', difficulty: 'Easy', description: 'Maintain K largest elements.' },
      { id: '15-2', name: 'Last Stone Weight', difficulty: 'Easy', description: 'Combine two heaviest stones until one or none remain.' },
      { id: '15-3', name: 'K Closest Points to Origin', difficulty: 'Medium', description: 'Use min-heap of size K to find the closest points.' },
      { id: '15-4', name: 'Find Median from Data Stream', difficulty: 'Hard', description: 'Two heaps pattern: Max-heap for small half, Min-heap for large half.' }
    ],
    templateSnippet: `heapq.heapify(arr)\nheapq.heappush(arr, val)\nmin_val = heapq.heappop(arr)`
  },
  {
    day: 16, topic: 'Intervals', category: 'Intervals', phase: 'Phase 2', goal: 'Overlapping temporal events',
    cpTranslation: 'Scheduling problems',
    logicalOverview: ['Sort by start time.', 'Merge overlapping intervals.', 'Insert interval logic.'],
    strategicObjectives: ['Merge Intervals.', 'Non-overlapping Intervals.'],
    interviewTips: ['Sorting is usually the first step.'],
    ankiQuestions: [], problems: [
      { id: '16-1', name: 'Merge Intervals', difficulty: 'Medium', description: 'Merge all overlapping intervals.' },
      { id: '16-2', name: 'Insert Interval', difficulty: 'Medium', description: 'Add a new interval and merge if necessary.' },
      { id: '16-3', name: 'Non-overlapping Intervals', difficulty: 'Medium', description: 'Min removals to make all intervals disjoint.' },
      { id: '16-4', name: 'Meeting Rooms II', difficulty: 'Medium', description: 'Find min conference rooms needed. Tip: Use chronological sorting.' }
    ],
    templateSnippet: `intervals.sort(key=lambda i: i[0])\nres = [intervals[0]]\nfor start, end in intervals[1:]:\n    if start <= res[-1][1]:\n        res[-1][1] = max(res[-1][1], end)\n    else:\n        res.append([start, end])`
  },
  {
    day: 17, topic: 'Backtracking (Subsets)', category: 'Backtracking', phase: 'Phase 3', goal: 'Exhaustive Search',
    cpTranslation: 'Brute force optimization',
    logicalOverview: ['Decision Tree visualization.', 'Include/Exclude pattern.', 'Base cases.'],
    strategicObjectives: ['Subsets.', 'Combination Sum.'],
    interviewTips: ['Time complexity is often exponential (2^N).'],
    ankiQuestions: [], problems: [
      { id: '17-1', name: 'Subsets', difficulty: 'Medium', description: 'Generate all possible subsets.' },
      { id: '17-2', name: 'Combination Sum', difficulty: 'Medium', description: 'Find combinations that sum to target (unlimited reuse).' },
      { id: '17-3', name: 'Word Search', difficulty: 'Medium', description: 'DFS/Backtracking on a 2D board to find a word.' },
      { id: '17-4', name: 'Subsets II', difficulty: 'Medium', description: 'Handle duplicates in input array to avoid duplicate subsets.' }
    ],
    templateSnippet: `def backtrack(i, curr):\n    if i == len(nums):\n        res.append(curr.copy())\n        return\n    curr.append(nums[i])\n    backtrack(i + 1, curr)\n    curr.pop()\n    backtrack(i + 1, curr)`
  },
  {
    day: 18, topic: 'Backtracking (Permutations)', category: 'Backtracking', phase: 'Phase 3', goal: 'Ordering and Partitioning',
    cpTranslation: 'Combinatorics',
    logicalOverview: ['For loop recursion.', 'Used/Visited array.', 'Palindrome Partitioning.'],
    strategicObjectives: ['Permutations.', 'Letter Combinations of Phone Number.'],
    interviewTips: ['State space tree is N!.'],
    ankiQuestions: [], problems: [
      { id: '18-1', name: 'Permutations', difficulty: 'Medium', description: 'All distinct orderings.' },
      { id: '18-2', name: 'Letter Combinations of a Phone Number', difficulty: 'Medium', description: 'All possible strings formed by digits.' },
      { id: '18-3', name: 'Palindrome Partitioning', difficulty: 'Medium', description: 'Split string into every possible palindromic partition.' },
      { id: '18-4', name: 'N-Queens', difficulty: 'Hard', description: 'Place N queens on a board such that no two attack each other.' }
    ],
    templateSnippet: `for n in nums:\n    if n not in curr:\n        curr.append(n)\n        backtrack()\n        curr.pop()`
  },
  {
    day: 19, topic: 'Graphs (BFS/DFS)', category: 'Graphs', phase: 'Phase 3', goal: 'Grid and Adjacency List Traversal',
    cpTranslation: 'Connected components, Flood fill',
    logicalOverview: ['Matrix as Graph.', 'Visited set to avoid cycles.', 'Count Islands.'],
    strategicObjectives: ['Number of Islands.', 'Max Area of Island.', 'Clone Graph.'],
    interviewTips: ['BFS for shortest path (unweighted), DFS for existence.'],
    ankiQuestions: [], problems: [
      { id: '19-1', name: 'Number of Islands', difficulty: 'Medium', description: 'Count connected land masses.' },
      { id: '19-2', name: 'Max Area of Island', difficulty: 'Medium', description: 'Find the size of the largest connected continent.' },
      { id: '19-3', name: 'Pacific Atlantic Water Flow', difficulty: 'Medium', description: 'Find cells that can reach both oceans.' },
      { id: '19-4', name: 'Surrounded Regions', difficulty: 'Medium', description: 'Capture regions enclosed by "X". Tip: Border-first BFS/DFS.' }
    ],
    templateSnippet: `directions = [[1,0],[-1,0],[0,1],[0,-1]]\nfor r in range(ROWS):\n    for c in range(COLS):\n        if grid[r][c] == "1" and (r,c) not in visit:\n            bfs(r, c)`
  },
  {
    day: 20, topic: 'Graphs (Topology)', category: 'Graphs', phase: 'Phase 3', goal: 'Directed Acyclic Graphs (DAG)',
    cpTranslation: 'Dependency resolution',
    logicalOverview: ['Topological Sort.', 'Kahn\'s Algorithm (Indegree).', 'Cycle Detection in Directed Graph.'],
    strategicObjectives: ['Course Schedule.', 'Course Schedule II.'],
    interviewTips: ['Detect cycle? DFS with recursion stack or Kahn\'s.'],
    ankiQuestions: [], problems: [
      { id: '20-1', name: 'Course Schedule', difficulty: 'Medium', description: 'Can you finish all courses given prerequisites?' },
      { id: '20-2', name: 'Course Schedule II', difficulty: 'Medium', description: 'Find a valid chronological order of courses.' },
      { id: '20-3', name: 'Graph Valid Tree', difficulty: 'Medium', description: 'Check if graph is connected and has no cycles.' },
      { id: '20-4', name: 'Alien Dictionary', difficulty: 'Hard', description: 'Reconstruct character order from sorted alien words.' }
    ],
    templateSnippet: `indegree = { i: 0 for i in range(numCourses) }\n# ... build graph and indegree ...\nq = deque([n for n in indegree if indegree[n] == 0])`
  },
  {
    day: 21, topic: 'Graphs (Union-Find)', category: 'Graphs', phase: 'Phase 3', goal: 'Disjoint Set Union (DSU)',
    cpTranslation: 'Dynamic connectivity',
    logicalOverview: ['Find parent.', 'Union by rank/size.', 'Path compression for O(1) amortized.'],
    strategicObjectives: ['Redundant Connection.', 'Number of Connected Components.'],
    interviewTips: ['Inverse Ackermann function makes it nearly O(1).'],
    ankiQuestions: [], problems: [
      { id: '21-1', name: 'Redundant Connection', difficulty: 'Medium', description: 'Remove edge to make it a tree.' },
      { id: '21-2', name: 'Number of Connected Components in an Undirected Graph', difficulty: 'Medium', description: 'Count disjoint sets.' },
      { id: '21-3', name: 'Accounts Merge', difficulty: 'Medium', description: 'Merge overlapping email domains using Union-Find.' },
      { id: '21-4', name: 'Smallest String With Swaps', difficulty: 'Medium', description: 'Find lexicographically smallest string using index connectivity.' }
    ],
    templateSnippet: `def find(n):\n    p = par[n]\n    while p != par[p]:\n        par[p] = par[par[p]]\n        p = par[p]\n    return p`
  },
  {
    day: 22, topic: 'Advanced Graphs (Dijkstra)', category: 'Graphs', phase: 'Phase 3', goal: 'Weighted Shortest Path',
    cpTranslation: 'Network routing',
    logicalOverview: ['Priority Queue (Min Heap).', 'Relax edges.', 'Greedy approach.'],
    strategicObjectives: ['Network Delay Time.', 'Cheapest Flights Within K Stops.'],
    interviewTips: ['Only works with non-negative weights.'],
    ankiQuestions: [], problems: [
      { id: '22-1', name: 'Network Delay Time', difficulty: 'Medium', description: 'Time for signal to reach all nodes.' },
      { id: '22-2', name: 'Path with Minimum Effort', difficulty: 'Medium', description: 'Binary Search + BFS or Dijkstra on weighted edges.' },
      { id: '22-3', name: 'Cheapest Flights Within K Stops', difficulty: 'Medium', description: 'Dijkstra with a stop constraint.' },
      { id: '22-4', name: 'Swim in Rising Water', difficulty: 'Hard', description: 'Min time to reach end with varying elevations. Dijkstra/Heaps.' }
    ],
    templateSnippet: `minH = [[0, startNode]]\nwhile minH:\n    w, n = heapq.heappop(minH)\n    if n in visit: continue\n    visit.add(n)`
  },
  {
    day: 23, topic: 'Advanced Graphs (MST)', category: 'Graphs', phase: 'Phase 3', goal: 'Minimum Spanning Tree',
    cpTranslation: 'Connecting limits',
    logicalOverview: ['Prim\'s Algorithm (like Dijkstra).', 'Kruskal\'s Algorithm (Union-Find).', 'Min Cost to connect points.'],
    strategicObjectives: ['Min Cost to Connect All Points.'],
    interviewTips: ['Kruskal\'s is easier to implement if you know Union-Find.'],
    ankiQuestions: [], problems: [
      { id: '23-1', name: 'Min Cost to Connect All Points', difficulty: 'Medium', description: 'Connect points with minimum Manhattan distance cost.' },
      { id: '23-2', name: 'Find Critical and Pseudo-Critical Edges in MST', difficulty: 'Hard', description: 'Deep Kruskal analysis.' },
      { id: '23-3', name: 'Min Cost to Repair Edges', difficulty: 'Medium', description: 'MST on a partially connected graph.' },
      { id: '23-4', name: 'Smallest Spanning Tree with K Edges', difficulty: 'Medium', description: 'Prim\'s modification for edge constraints.' }
    ],
    templateSnippet: `# Kruskal's\nedges.sort()\nfor w, n1, n2 in edges:\n    if union(n1, n2):\n        res += w`
  },
  {
    day: 24, topic: 'Math & Geometry', category: 'Math', phase: 'Phase 3', goal: 'Matrix and Num Theory',
    cpTranslation: 'Ad-hoc math',
    logicalOverview: ['Matrix rotation in-place.', 'Spiral traversal.', 'Power function optimization.'],
    strategicObjectives: ['Rotate Image.', 'Spiral Matrix.', 'Pow(x, n).'],
    interviewTips: ['Look for patterns in indices.'],
    ankiQuestions: [], problems: [
      { id: '24-1', name: 'Rotate Image', difficulty: 'Medium', description: 'Rotate matrix 90 degrees in-place.' },
      { id: '24-2', name: 'Spiral Matrix', difficulty: 'Medium', description: 'Return all elements in spiral order.' },
      { id: '24-3', name: 'Multiply Strings', difficulty: 'Medium', description: 'Simulate multiplication without BigInt/Built-ins.' },
      { id: '24-4', name: 'Pow(x, n)', difficulty: 'Medium', description: 'Implement exponentiation in O(log N) using Binary Exponentiation.' }
    ],
    templateSnippet: `# Matrix Transpose + Reverse`
  },
  {
    day: 25, topic: 'DP (1D)', category: 'DP', phase: 'Phase 4', goal: 'Memoization & Tabulation',
    cpTranslation: 'Standard DP',
    logicalOverview: ['Overlapping subproblems.', 'Optimal substructure.', 'Climbing Stairs pattern.'],
    strategicObjectives: ['Climbing Stairs.', 'House Robber.', 'Coin Change.'],
    interviewTips: ['Top-down (Memo) is easier to explain. Bottom-up saves space.'],
    ankiQuestions: [], problems: [
      { id: '25-1', name: 'Climbing Stairs', difficulty: 'Easy', description: 'Count ways to reach top.' },
      { id: '25-2', name: 'House Robber', difficulty: 'Medium', description: 'Maximize loot without robbing adjacent houses.' },
      { id: '25-3', name: 'Coin Change', difficulty: 'Medium', description: 'Min coins to make change. Classic BFS/DP.' },
      { id: '25-4', name: 'Word Break', difficulty: 'Medium', description: 'Check if string can be segmented into dictionary words.' }
    ],
    templateSnippet: `one, two = 1, 1\nfor i in range(n - 1):\n    temp = one\n    one = one + two\n    two = temp`
  },
  {
    day: 26, topic: 'DP (Palindromes)', category: 'DP', phase: 'Phase 4', goal: 'String Expansion',
    cpTranslation: 'String processing',
    logicalOverview: ['Expand from center.', 'Odd vs Even length centers.', 'Manacher\'s (Advanced).'],
    strategicObjectives: ['Longest Palindromic Substring.', 'Palindromic Substrings.'],
    interviewTips: ['O(N^2) is acceptable for these usually.'],
    ankiQuestions: [], problems: [
      { id: '26-1', name: 'Longest Palindromic Substring', difficulty: 'Medium', description: 'Find longest palindrome.' },
      { id: '26-2', name: 'Palindromic Substrings', difficulty: 'Medium', description: 'Count total number of palindromic substrings.' },
      { id: '26-3', name: 'Longest Palindromic Subsequence', difficulty: 'Medium', description: 'Find length of LPS using 2D DP.' },
      { id: '26-4', name: 'Minimum Insertion Steps to Make a String Palindrome', difficulty: 'Hard', description: 'Relation between string length and LPS.' }
    ],
    templateSnippet: `for i in range(len(s)):\n    # odd length\n    l, r = i, i\n    while l >= 0 and r < len(s) and s[l] == s[r]: ...`
  },
  {
    day: 27, topic: 'DP (Grid)', category: 'DP', phase: 'Phase 4', goal: '2D Dynamic Programming',
    cpTranslation: 'Grid path counting',
    logicalOverview: ['State is (r, c).', 'Move Right or Down.', 'Sum ways from top and left.'],
    strategicObjectives: ['Unique Paths.', 'Longest Common Subsequence.'],
    interviewTips: ['Space optimization to O(N) row.'],
    ankiQuestions: [], problems: [
      { id: '27-1', name: 'Unique Paths', difficulty: 'Medium', description: 'Ways to reach bottom-right.' },
      { id: '27-2', name: 'Longest Increasing Path in a Matrix', difficulty: 'Hard', description: 'DFS + Memoization on grid values.' },
      { id: '27-3', name: 'Minimum Path Sum', difficulty: 'Medium', description: 'Find path from top-left to bottom-right with min sum.' },
      { id: '27-4', name: 'Dungeon Game', difficulty: 'Hard', description: 'Find min initial health for knight. Bottom-up grid DP.' }
    ],
    templateSnippet: `row = [1] * n\nfor i in range(m - 1):\n    newRow = [1] * n\n    for j in range(n - 2, -1, -1):\n        newRow[j] = newRow[j + 1] + row[j]`
  },
  {
    day: 28, topic: 'DP (Subsequences)', category: 'DP', phase: 'Phase 4', goal: 'LCS Pattern',
    cpTranslation: 'String comparison',
    logicalOverview: ['Compare s1[i] and s2[j].', 'Matches -> 1 + diag.', 'Mismatch -> max(left, up).'],
    strategicObjectives: ['Longest Common Subsequence.', 'Edit Distance.'],
    interviewTips: ['Grid visualization helps.'],
    ankiQuestions: [], problems: [
      { id: '28-1', name: 'Longest Common Subsequence', difficulty: 'Medium', description: 'Find length of LCS.' },
      { id: '28-2', name: 'Longest Increasing Subsequence', difficulty: 'Medium', description: 'O(N log N) with Binary Search or O(N^2) with DP.' },
      { id: '28-3', name: 'Edit Distance', difficulty: 'Hard', description: 'Min operations (insert, delete, replace) to convert s1 to s2.' },
      { id: '28-4', name: 'Distinct Subsequences', difficulty: 'Hard', description: 'Count how many times s1 appears in s2 as subsequence.' }
    ],
    templateSnippet: `dp = [[0 for j in range(len(text2) + 1)] for i in range(len(text1) + 1)]`
  },
  {
    day: 29, topic: 'DP (Knapsack)', category: 'DP', phase: 'Phase 4', goal: 'Subset optimization',
    cpTranslation: 'Resource allocation',
    logicalOverview: ['0/1 Knapsack (Include/Exclude).', 'Unbounded Knapsack (Reuse).', 'Partition Equal Subset Sum.'],
    strategicObjectives: ['Partition Equal Subset Sum.', 'Coin Change II.'],
    interviewTips: ['Standard knapsack is O(n*capacity).'],
    ankiQuestions: [], problems: [
      { id: '29-1', name: 'Partition Equal Subset Sum', difficulty: 'Medium', description: 'Can array be split into two equal sums?' },
      { id: '29-2', name: 'Target Sum', difficulty: 'Medium', description: 'Ways to assign +/- to reach target sum.' },
      { id: '29-3', name: 'Last Stone Weight II', difficulty: 'Medium', description: 'Minimize the weight of the last stone using Knapsack logic.' },
      { id: '29-4', name: 'Ones and Zeroes', difficulty: 'Medium', description: '0/1 Knapsack with two constraints (M and N).' }
    ],
    templateSnippet: `dp = set()\ndp.add(0)\nfor n in nums:\n   ...`
  },
  {
    day: 30, topic: 'Bit Manipulation', category: 'Bit Manipulation', phase: 'Phase 4', goal: 'Binary Logic',
    cpTranslation: 'Low level optimization',
    logicalOverview: ['XOR properties.', 'Bit shifting.', 'Masking.'],
    strategicObjectives: ['Single Number.', 'Reverse Bits.', 'Sum of Two Integers.'],
    interviewTips: ['XOR is your best friend (a ^ a = 0).'],
    ankiQuestions: [], problems: [
      { id: '30-1', name: 'Single Number', difficulty: 'Easy', description: 'Find number that appears once.' },
      { id: '30-2', name: 'Number of 1 Bits', difficulty: 'Easy', description: 'Hamming weight calculation (Brian Kernighan\'s Alg).' },
      { id: '30-3', name: 'Counting Bits', difficulty: 'Easy', description: 'O(N) DP approach to count set bits for all i <= N.' },
      { id: '30-4', name: 'Sum of Two Integers', difficulty: 'Medium', description: 'Add two numbers without "+" or "-" using bitwise logic.' }
    ],
    templateSnippet: `res = 0\nfor n in nums:\n    res = n ^ res\nreturn res`
  }
];

export const CORE_PATTERNS = [
  'HashMap for O(1) lookup & frequency',
  'Two pointers (collision & chase)',
  'Sliding window (fixed & dynamic with hashmap)',
  'Monotonic stack (next greater element)',
  'Binary search (lower/upper bound templates)',
  'DFS (recursive tree/graph traversal)',
  'BFS (shortest path unweighted)',
  'Dijkstra (weighted shortest path)',
  'Union-Find (connected components)',
  'Topological sort (Kahn\'s algorithm)',
  '0/1 Knapsack (subsets)',
  'Unbounded Knapsack (coin change)',
  'LCS/LIS patterns',
  'Grid DP',
  'DP on Trees',
  'Bitmask DP',
  'Segment Tree / Fenwick Tree'
];
