import { Phase } from "./types"

export const CURRICULUM: Phase[] = [
  {
    id: 1,
    title: "JS Internals",
    duration: "8 weeks",
    months: "Months 1–2",
    description:
      "Stop using JavaScript and start understanding it. Cover execution context, scope, closures, prototypes, async, and memory — from You Don't Know JS.",
    weeks: [
      {
        weekNumber: 1,
        title: "Execution context + call stack",
        focus: "Understand what actually happens when JS runs your code",
        tasks: [
          {
            id: "p1w1-read",
            type: "read",
            hour: 1,
            title: "Read YDKJS: Scope & Closures Ch.1–2",
            description:
              "Read chapters 1 and 2 of You Don't Know JS: Scope & Closures. Test every code example in devtools as you go. Do not just read — run every snippet.",
            resource: "You Don't Know JS (free on GitHub)",
            resourceUrl:
              "https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/ch1.md",
          },
          {
            id: "p1w1-code",
            type: "code",
            hour: 2,
            title: "Implement a manual call stack tracker",
            description:
              "Write a JS function that manually tracks a call stack as an array. Each function call pushes a frame object { name, args, localVars } onto the stack. Each return pops it. Log the stack state at each step.",
          },
          {
            id: "p1w1-build",
            type: "build",
            hour: 3,
            title: "Build a function execution logger",
            description:
              "Build a small Node.js CLI tool that wraps any function and logs its execution order, arguments, and return value. Use it to trace 5 nested function calls and print the sequence clearly.",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Scope + hoisting",
        focus: "Predict exactly where variables live and when they exist",
        tasks: [
          {
            id: "p1w2-read",
            type: "read",
            hour: 1,
            title: "Read YDKJS: Scope & Closures Ch.3–5",
            description:
              "Focus on lexical scope, function vs block scope, and the differences between var, let, and const. Pay special attention to the Temporal Dead Zone (TDZ) examples.",
            resource: "YDKJS Scope & Closures Ch.3–5",
            resourceUrl:
              "https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/ch3.md",
          },
          {
            id: "p1w2-code",
            type: "code",
            hour: 2,
            title: "Write and solve 10 hoisting puzzles",
            description:
              "Write 10 code snippets that involve hoisting (var declarations, function declarations, let/const TDZ). For each one: write your prediction of the output first, then run it, then write an explanation of why you were right or wrong.",
          },
          {
            id: "p1w2-build",
            type: "build",
            hour: 3,
            title: "Build a scope chain describer",
            description:
              "Write a function describeScope() that, when called from inside any function, logs a human-readable description of the full scope chain it can access — local scope, any enclosing scopes, and global scope.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Closures (the real ones)",
        focus: "Understand closure as a living mechanism, not a definition",
        tasks: [
          {
            id: "p1w3-read",
            type: "read",
            hour: 1,
            title: "Read YDKJS: Closures chapter fully",
            description:
              "Read the entire Closures chapter. Pay close attention to the classic loop + closure trap (the setTimeout in a for-loop problem). Make sure you understand both the broken version and the fix — and why each works.",
            resource: "YDKJS Scope & Closures — Closures chapter",
            resourceUrl:
              "https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/scope-closures/ch7.md",
          },
          {
            id: "p1w3-code",
            type: "code",
            hour: 2,
            title: "Build counter, memoizer, and private state using only closures",
            description:
              "Implement three things using ONLY closures — no classes allowed: (1) A counter with increment/decrement/reset. (2) A memoize() function that caches results. (3) A bankAccount with private balance that exposes deposit/withdraw/getBalance.",
          },
          {
            id: "p1w3-build",
            type: "build",
            hour: 3,
            title: "Build a mini module system using the module pattern",
            description:
              "Build a module pattern implementation: a function that returns a public API object while keeping internal state private via closure. Then build two modules (e.g. EventEmitter and Logger) that use this pattern.",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "this + prototypal inheritance",
        focus: "Master the 4 binding rules and prototype chain",
        tasks: [
          {
            id: "p1w4-read",
            type: "read",
            hour: 1,
            title: "Read YDKJS: this & Object Prototypes Ch.1–3",
            description:
              "Understand the 4 binding rules for \"this\": default, implicit, explicit (call/apply/bind), and new binding. Then understand how the prototype chain works — not class inheritance, the actual [[Prototype]] chain.",
            resource: "YDKJS this & Object Prototypes",
            resourceUrl:
              "https://github.com/getify/You-Dont-Know-JS/blob/2nd-ed/objects-classes/ch1.md",
          },
          {
            id: "p1w4-code",
            type: "code",
            hour: 2,
            title: "Rewrite a class example using only Object.create",
            description:
              "Take any class-based JS example (e.g. Animal → Dog inheritance). Rewrite it using ONLY Object.create() and manual prototype assignment — no class, no extends, no new keyword. Make sure instanceof still works correctly.",
          },
          {
            id: "p1w4-build",
            type: "build",
            hour: 3,
            title: "Build a prototype chain inspector",
            description:
              "Write a function inspectPrototypeChain(obj) that walks the full prototype chain of any object and returns an array of objects showing: the constructor name, own properties, and own methods at each level.",
          },
        ],
      },
      {
        weekNumber: 5,
        title: "Event loop + async/await",
        focus: "See exactly how JS handles time and concurrency",
        tasks: [
          {
            id: "p1w5-read",
            type: "read",
            hour: 1,
            title: "Watch the event loop talk + read Node.js event loop docs",
            description:
              "Watch Philip Roberts' \"What the heck is the event loop anyway?\" (JSConf EU, 26 min — search on YouTube). Then read the official Node.js event loop documentation. Understand: call stack, Web APIs, callback queue, microtask queue, and how they interact.",
            resource: "Philip Roberts — What the heck is the event loop? (YouTube)",
            resourceUrl: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
          },
          {
            id: "p1w5-code",
            type: "code",
            hour: 2,
            title: "Implement a basic Promise from scratch",
            description:
              "Build your own MyPromise class that supports: constructor with executor, resolve/reject, .then() with chaining, .catch(), and basic .all(). It does not need to be spec-compliant — just deep enough that you understand how .then() chaining actually works.",
          },
          {
            id: "p1w5-build",
            type: "build",
            hour: 3,
            title: "Write and solve 5 async execution order puzzles",
            description:
              "Write 5 increasingly complex async puzzles mixing setTimeout, Promises, and async/await. For each: write your prediction of the console.log order, then run it, then write a detailed explanation of the actual order with reference to the event loop.",
          },
        ],
      },
      {
        weekNumber: 6,
        title: "Memory management + garbage collection",
        focus: "Understand what lives in memory and what causes leaks",
        tasks: [
          {
            id: "p1w6-read",
            type: "read",
            hour: 1,
            title: "Read MDN memory management + V8 GC articles",
            description:
              "Read the MDN \"Memory Management\" guide fully. Then read the V8 blog post on garbage collection (search \"V8 garbage collection 2019\"). Understand: stack vs heap allocation, mark-and-sweep, generational GC, and what prevents collection.",
            resource: "MDN — Memory Management",
            resourceUrl:
              "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management",
          },
          {
            id: "p1w6-code",
            type: "code",
            hour: 2,
            title: "Write and fix 3 memory leak patterns",
            description:
              "Deliberately write these 3 memory leak patterns and then fix each one: (1) A closure that accidentally retains a large array. (2) A forgotten setInterval that accumulates DOM references. (3) A detached DOM node still referenced in JS.",
          },
          {
            id: "p1w6-build",
            type: "build",
            hour: 3,
            title: "Profile and confirm leaks using Chrome devtools",
            description:
              "Open Chrome devtools Memory panel. Take a heap snapshot before and after your leak patterns. Confirm the leak exists, apply your fix, take another snapshot, and confirm the memory is reclaimed. Screenshot your before/after and add them to your GitHub repo.",
          },
        ],
      },
      {
        weekNumber: 7,
        title: "ES6+ internals + iterators",
        focus: "Generators, Proxy, Reflect — the advanced mechanisms",
        tasks: [
          {
            id: "p1w7-read",
            type: "read",
            hour: 1,
            title: "Read MDN on iterators, generators, Symbol.iterator, Proxy, Reflect",
            description:
              "Read the MDN pages for: Iteration protocols (Symbol.iterator), Generator functions, Proxy, and Reflect. Focus on understanding WHY these exist — what problems do they solve that weren't solvable before ES6.",
            resource: "MDN — Iteration protocols",
            resourceUrl:
              "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols",
          },
          {
            id: "p1w7-code",
            type: "code",
            hour: 2,
            title: "Build a custom iterable range and infinite generator",
            description:
              "Implement two things: (1) A Range class that implements Symbol.iterator so you can write \"for (const n of new Range(1, 10))\". (2) A generator function fibonacci() that yields an infinite sequence of Fibonacci numbers.",
          },
          {
            id: "p1w7-build",
            type: "build",
            hour: 3,
            title: "Build a lazy pipeline using generators",
            description:
              "Build a pipeline() function that chains generator-based operations: filter, map, take(n). It should be lazy — nothing executes until you consume the iterator. Example usage: pipeline(range(1,1000), filter(isEven), map(x => x*2), take(5)).",
          },
        ],
      },
      {
        weekNumber: 8,
        title: "Consolidation + TypeScript intro",
        focus: "Solidify everything, add types, write about what you learned",
        tasks: [
          {
            id: "p1w8-read",
            type: "read",
            hour: 1,
            title: "Re-read and refactor your weeks 1–7 code",
            description:
              "Go through every experiment from weeks 1–7 on GitHub. For each one: can you explain it without notes? Refactor anything that feels unclear. Add comments that explain the \"why\", not the \"what\". This is how you confirm understanding vs memorisation.",
          },
          {
            id: "p1w8-code",
            type: "code",
            hour: 2,
            title: "Add TypeScript types to 2–3 experiments",
            description:
              "Install TypeScript (npm install -D typescript @types/node). Create a tsconfig.json with strict: true. Take your closure module pattern and your custom Promise from earlier — add full TypeScript types. Fix every type error. Do not use \"any\".",
          },
          {
            id: "p1w8-build",
            type: "build",
            hour: 3,
            title: "Write a blog post explaining one concept you learned",
            description:
              "Write a post (dev.to, Hashnode, or a GitHub README) explaining ONE concept from Phase 1 — closures, the event loop, prototype chains — as if teaching it to a junior developer. If you can explain it clearly in writing, you own it. Publish it publicly.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "CS Fundamentals",
    duration: "6 weeks",
    months: "Months 2–3",
    description:
      "Data structures and algorithms from first principles. Implement everything from scratch in JavaScript. This changes how you think about problems.",
    weeks: [
      {
        weekNumber: 1,
        title: "Arrays + Big O notation",
        focus: "Understand time/space complexity from first principles",
        tasks: [
          {
            id: "p2w1-read",
            type: "read",
            hour: 1,
            title: "Read \"A Common-Sense Guide\" Ch.1–4",
            description:
              "Read chapters 1–4 of \"A Common-Sense Guide to Data Structures and Algorithms\" by Jay Wengrow. Focus on Big O notation. For every algorithm you read about, write out the complexity analysis yourself before checking.",
            resource: "A Common-Sense Guide to Data Structures and Algorithms",
          },
          {
            id: "p2w1-code",
            type: "code",
            hour: 2,
            title: "Implement array operations from scratch",
            description:
              "Implement a DynamicArray class from scratch (no native array methods): push, pop, insert(index), delete(index), get(index). Track capacity and double it when full. Write Big O annotations for every method.",
          },
          {
            id: "p2w1-build",
            type: "build",
            hour: 3,
            title: "Solve 3 LeetCode easy array problems",
            description:
              "Solve Two Sum, Best Time to Buy and Sell Stock, and Contains Duplicate on LeetCode. For each: write brute force first, analyse the Big O, then optimise. Write your complexity analysis in comments.",
            resource: "LeetCode",
            resourceUrl: "https://leetcode.com/problemset/",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Linked lists + stacks + queues",
        focus: "Pointer-based structures and when to use them",
        tasks: [
          {
            id: "p2w2-read",
            type: "read",
            hour: 1,
            title: "Read \"Common-Sense Guide\" Ch.5–9",
            description:
              "Cover linked lists, stacks, and queues. Understand why a linked list has O(1) prepend vs O(n) for an array. Understand the real-world use cases for each structure.",
          },
          {
            id: "p2w2-code",
            type: "code",
            hour: 2,
            title: "Implement LinkedList, Stack, and Queue from scratch",
            description:
              "Build all three from scratch: SinglyLinkedList (append, prepend, delete, find, toArray), Stack (push, pop, peek — using your LinkedList), Queue (enqueue, dequeue, peek — using your LinkedList). Add Big O comments.",
          },
          {
            id: "p2w2-build",
            type: "build",
            hour: 3,
            title: "Solve 3 LeetCode linked list problems",
            description:
              "Solve Reverse Linked List, Merge Two Sorted Lists, and Linked List Cycle. Write your own LinkedList node first, then solve without using arrays.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Hash tables",
        focus: "The most important data structure — understand the internals",
        tasks: [
          {
            id: "p2w3-read",
            type: "read",
            hour: 1,
            title: "Read \"Common-Sense Guide\" Ch.10 + MDN Map internals",
            description:
              "Understand hash functions, collision resolution (chaining vs open addressing), load factor, and why lookup is O(1) average but O(n) worst case. Read how JS Map differs from a plain object.",
          },
          {
            id: "p2w3-code",
            type: "code",
            hour: 2,
            title: "Implement a HashMap from scratch",
            description:
              "Build a HashMap class: set(key, value), get(key), delete(key), has(key). Use an array of buckets internally. Implement a simple hash function. Handle collisions using chaining (linked list per bucket). Implement resize when load factor > 0.75.",
          },
          {
            id: "p2w3-build",
            type: "build",
            hour: 3,
            title: "Solve 3 LeetCode hash table problems",
            description:
              "Solve Group Anagrams, Top K Frequent Elements, and Longest Consecutive Sequence. Use your understanding of hash internals — not just \"use a Map\".",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Trees + binary search trees",
        focus: "Recursive thinking and tree traversal",
        tasks: [
          {
            id: "p2w4-read",
            type: "read",
            hour: 1,
            title: "Read \"Common-Sense Guide\" Ch.15–17",
            description:
              "Cover binary trees, BSTs, and tree traversal (in-order, pre-order, post-order, BFS). Understand why BST search is O(log n) average and O(n) worst case (unbalanced).",
          },
          {
            id: "p2w4-code",
            type: "code",
            hour: 2,
            title: "Implement a BST with all traversals",
            description:
              "Build a BinarySearchTree class: insert, search, delete (handle all 3 cases), inOrder(), preOrder(), postOrder(), BFS(). Implement delete correctly — this is the hard one. Add Big O comments.",
          },
          {
            id: "p2w4-build",
            type: "build",
            hour: 3,
            title: "Solve 3 LeetCode tree problems",
            description:
              "Solve Maximum Depth of Binary Tree, Validate Binary Search Tree, and Lowest Common Ancestor. Use recursive solutions first, then try iterative.",
          },
        ],
      },
      {
        weekNumber: 5,
        title: "Graphs",
        focus: "Model real-world relationships, BFS and DFS",
        tasks: [
          {
            id: "p2w5-read",
            type: "read",
            hour: 1,
            title: "Read \"Common-Sense Guide\" Ch.18–19",
            description:
              "Understand graph representations (adjacency list vs matrix), directed vs undirected, weighted vs unweighted. Understand BFS (shortest path) vs DFS (connected components, cycle detection).",
          },
          {
            id: "p2w5-code",
            type: "code",
            hour: 2,
            title: "Implement a Graph with BFS and DFS",
            description:
              "Build a Graph class using adjacency list: addVertex, addEdge, BFS(start) → returns visited order, DFS(start) → returns visited order. Then implement hasPath(src, dest) and findShortestPath(src, dest).",
          },
          {
            id: "p2w5-build",
            type: "build",
            hour: 3,
            title: "Solve 3 LeetCode graph problems",
            description:
              "Solve Number of Islands, Clone Graph, and Course Schedule. These are classic BFS/DFS problems that show up constantly in interviews.",
          },
        ],
      },
      {
        weekNumber: 6,
        title: "Sorting + consolidation",
        focus: "Classic algorithms and tying it all together",
        tasks: [
          {
            id: "p2w6-read",
            type: "read",
            hour: 1,
            title: "Read \"Common-Sense Guide\" Ch.11–14 (sorting)",
            description:
              "Cover bubble sort, selection sort, insertion sort, merge sort, and quicksort. Understand not just how but WHY merge sort is O(n log n). Read CS50's sorting visualisations to build intuition.",
          },
          {
            id: "p2w6-code",
            type: "code",
            hour: 2,
            title: "Implement merge sort and quicksort from scratch",
            description:
              "Implement both merge sort and quicksort from scratch without referencing solutions. Add detailed comments explaining the divide-and-conquer logic. Write tests that verify correctness on edge cases (empty array, single element, already sorted, reversed).",
          },
          {
            id: "p2w6-build",
            type: "build",
            hour: 3,
            title: "Write a blog post on one data structure",
            description:
              "Write a technical post explaining one data structure you implemented — how it works internally, its Big O characteristics, and when you'd choose it over alternatives. Publish it. This is week 8's pattern: every phase ends with writing.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "TypeScript + Testing",
    duration: "4 weeks",
    months: "Month 4",
    description:
      "TypeScript deeply — not just annotations. Generics, utility types, type narrowing. Plus unit and integration testing with Jest.",
    weeks: [
      {
        weekNumber: 1,
        title: "TypeScript type system deeply",
        focus: "Generics, utility types, conditional types",
        tasks: [
          {
            id: "p3w1-read",
            type: "read",
            hour: 1,
            title: "Read TypeScript Handbook — Advanced Types section",
            description:
              "Read the official TypeScript Handbook sections on: Generics, Utility Types (Partial, Required, Pick, Omit, Record, ReturnType), Conditional Types, and Template Literal Types.",
            resource: "TypeScript Handbook",
            resourceUrl:
              "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
          },
          {
            id: "p3w1-code",
            type: "code",
            hour: 2,
            title: "Retrofit Phase 1 experiments with strict TypeScript",
            description:
              "Take your closure module, custom Promise, and generator pipeline from Phase 1. Add full TypeScript types with strict: true. No \"any\" allowed. Every function must have explicit parameter and return types.",
          },
          {
            id: "p3w1-build",
            type: "build",
            hour: 3,
            title: "Build a type-safe event emitter",
            description:
              "Build a fully typed EventEmitter<Events> where Events is a type map of event name to payload type. The on(), off(), and emit() methods should all be fully type-safe — TypeScript should error if you emit the wrong payload type.",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Unit testing with Jest",
        focus: "Test-driven thinking, not just writing tests after",
        tasks: [
          {
            id: "p3w2-read",
            type: "read",
            hour: 1,
            title: "Read Jest docs + \"JavaScript Testing Best Practices\"",
            description:
              "Read the Jest getting started guide fully. Then read the \"JavaScript Testing Best Practices\" GitHub repo by goldbergyoni. Focus on: test structure, what to test, mocking, and testing async code.",
            resource: "JavaScript Testing Best Practices",
            resourceUrl:
              "https://github.com/goldbergyoni/javascript-testing-best-practices",
          },
          {
            id: "p3w2-code",
            type: "code",
            hour: 2,
            title: "Write tests for your Phase 1 + 2 implementations",
            description:
              "Write Jest tests for: your HashMap, your BST (including delete edge cases), your merge sort, and your custom Promise. Aim for high coverage on edge cases — empty inputs, single elements, large inputs.",
          },
          {
            id: "p3w2-build",
            type: "build",
            hour: 3,
            title: "Build a new feature TDD-style",
            description:
              "Pick any small utility (e.g. a debounce function, a deep clone, a flatten function). Build it using TDD: write the tests first, watch them fail, then implement until they pass. Do not write implementation code before tests.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Integration testing + mocking",
        focus: "Test systems, not just units",
        tasks: [
          {
            id: "p3w3-read",
            type: "read",
            hour: 1,
            title: "Read on integration testing and mocking strategies",
            description:
              "Read the Kent C. Dodds \"Write tests. Not too many. Mostly integration.\" article. Then read the Jest mocking documentation — jest.fn(), jest.spyOn(), jest.mock(). Understand when to mock and when not to.",
            resource: "Kent C. Dodds — Write tests. Not too many.",
            resourceUrl: "https://kentcdodds.com/blog/write-tests",
          },
          {
            id: "p3w3-code",
            type: "code",
            hour: 2,
            title: "Write integration tests for a small API module",
            description:
              "Build a small UserService module that fetches user data (mock the fetch). Write integration tests that test the full flow — not just individual functions. Mock the network layer, not the business logic.",
          },
          {
            id: "p3w3-build",
            type: "build",
            hour: 3,
            title: "Add CI with GitHub Actions",
            description:
              "Set up a GitHub Actions workflow that runs your test suite on every push. The workflow should: install deps, run TypeScript compilation check, run Jest tests, and fail the build if any test fails.",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Consolidation + refactor sprint",
        focus: "Clean code, full test coverage, documentation",
        tasks: [
          {
            id: "p3w4-read",
            type: "read",
            hour: 1,
            title: "Read \"Clean Code\" Ch.1–5 (JavaScript lens)",
            description:
              "Read chapters 1–5 of Clean Code by Robert Martin — or read the JavaScript version (github.com/ryanmcdermott/clean-code-javascript). Focus on: meaningful names, small functions, comments, and formatting.",
            resource: "clean-code-javascript",
            resourceUrl: "https://github.com/ryanmcdermott/clean-code-javascript",
          },
          {
            id: "p3w4-code",
            type: "code",
            hour: 2,
            title: "Refactor one Phase 2 implementation applying clean code principles",
            description:
              "Take your Graph or BST implementation. Apply clean code principles: rename everything for clarity, break up long functions, remove unnecessary comments (make the code self-documenting), ensure every edge case is tested.",
          },
          {
            id: "p3w4-build",
            type: "build",
            hour: 3,
            title: "Write a post on TypeScript generics with real examples",
            description:
              "Write a technical blog post on TypeScript generics — not the basics, but a real-world example showing how generics made your code safer and more reusable. Publish it.",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "System Design",
    duration: "8 weeks",
    months: "Months 5–6",
    description:
      "How to design systems that scale. DDIA, databases, caching, message queues, API design, and architectural decision-making.",
    weeks: [
      {
        weekNumber: 1,
        title: "Reliable, scalable, maintainable systems",
        focus: "DDIA Ch.1 — the three pillars",
        tasks: [
          {
            id: "p4w1-read",
            type: "read",
            hour: 1,
            title: "Read DDIA Chapter 1",
            description:
              "Read Designing Data-Intensive Applications Chapter 1. Understand reliability, scalability, and maintainability as design goals — not buzzwords.",
            resource: "Designing Data-Intensive Applications",
          },
          {
            id: "p4w1-code",
            type: "code",
            hour: 2,
            title: "Document an architecture decision",
            description:
              "Pick any technical decision in a project you've worked on. Write an Architecture Decision Record (ADR): context, options considered, decision made, consequences. Use the MADR template.",
          },
          {
            id: "p4w1-build",
            type: "build",
            hour: 3,
            title: "Draw a system diagram for a URL shortener",
            description:
              "Design a URL shortener (like bit.ly) from scratch. Draw the architecture: what components do you need, how do they connect, where is the database, how does it scale to 1M requests/day?",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Data models + storage engines",
        focus: "DDIA Ch.2–3 — how data is stored",
        tasks: [
          {
            id: "p4w2-read",
            type: "read",
            hour: 1,
            title: "Read DDIA Chapters 2–3",
            description:
              "Chapter 2: relational vs document vs graph models. Chapter 3: storage engines — B-trees vs LSM-trees, how indexes work at the storage level.",
          },
          {
            id: "p4w2-code",
            type: "code",
            hour: 2,
            title: "Build a tiny append-only log storage engine",
            description:
              "Implement a minimal key-value store using an append-only log file (like a simplified Bitcask). Support get(key) and set(key, value). Build an in-memory hash index. Handle file compaction when the log grows too large.",
          },
          {
            id: "p4w2-build",
            type: "build",
            hour: 3,
            title: "Compare SQL vs NoSQL for 3 real scenarios",
            description:
              "Write a technical comparison document: for each of 3 real use cases (social network, e-commerce inventory, analytics), argue which storage model you'd choose and why.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Encoding + replication",
        focus: "DDIA Ch.4–5 — how data moves",
        tasks: [
          {
            id: "p4w3-read",
            type: "read",
            hour: 1,
            title: "Read DDIA Chapters 4–5",
            description:
              "Chapter 4: data encoding (JSON, Protobuf, Thrift, Avro) and schema evolution. Chapter 5: replication — leader-follower, multi-leader, leaderless. Understand eventual consistency.",
          },
          {
            id: "p4w3-code",
            type: "code",
            hour: 2,
            title: "Implement a simple leader-follower replication simulator",
            description:
              "Build a Node.js simulation: one \"leader\" node that accepts writes, two \"follower\" nodes that replicate asynchronously. Simulate replication lag. Show what happens when a follower is behind and a read is served from it.",
          },
          {
            id: "p4w3-build",
            type: "build",
            hour: 3,
            title: "Design a notification system",
            description:
              "Design a system that sends notifications (email, push, SMS) for a social app with 10M users. Draw the architecture. What queues do you use? How do you handle failures? How do you avoid sending duplicates?",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Partitioning + transactions",
        focus: "DDIA Ch.6–7 — scale and correctness",
        tasks: [
          {
            id: "p4w4-read",
            type: "read",
            hour: 1,
            title: "Read DDIA Chapters 6–7",
            description:
              "Chapter 6: partitioning/sharding strategies. Chapter 7: transactions — ACID, isolation levels, read phenomena (dirty reads, non-repeatable reads, phantom reads).",
          },
          {
            id: "p4w4-code",
            type: "code",
            hour: 2,
            title: "Simulate different isolation levels",
            description:
              "Write a simulation in Node.js showing the difference between read uncommitted, read committed, and serializable isolation — demonstrate a dirty read scenario and how each isolation level handles it.",
          },
          {
            id: "p4w4-build",
            type: "build",
            hour: 3,
            title: "Design a rate limiter",
            description:
              "Design a distributed rate limiter supporting 3 strategies: fixed window, sliding window, and token bucket. Draw the architecture. How does it work across multiple API servers? Where is state stored?",
          },
        ],
      },
      {
        weekNumber: 5,
        title: "Distributed system problems",
        focus: "DDIA Ch.8–9 — the hard stuff",
        tasks: [
          {
            id: "p4w5-read",
            type: "read",
            hour: 1,
            title: "Read DDIA Chapters 8–9",
            description:
              "Chapter 8: the trouble with distributed systems — network faults, clock skew, process pauses. Chapter 9: consistency and consensus — linearizability, CAP theorem, Paxos/Raft basics.",
          },
          {
            id: "p4w5-code",
            type: "code",
            hour: 2,
            title: "Implement a basic consensus simulation",
            description:
              "Build a simplified Raft leader election simulation: N nodes, each can be candidate/follower/leader. Simulate an election, a leader failure, and a re-election. Log the state transitions.",
          },
          {
            id: "p4w5-build",
            type: "build",
            hour: 3,
            title: "Design a distributed cache (like Redis)",
            description:
              "Design a distributed caching system. How is data partitioned across nodes? How do you handle cache invalidation? How does it handle node failures? Draw the full architecture.",
          },
        ],
      },
      {
        weekNumber: 6,
        title: "API design",
        focus: "REST, GraphQL, gRPC — when and why",
        tasks: [
          {
            id: "p4w6-read",
            type: "read",
            hour: 1,
            title: "Read the API design guides for REST and GraphQL",
            description:
              "Read the Microsoft REST API Guidelines (on GitHub). Then read \"Lessons from 4 Years of GraphQL\" by Lee Byron. Understand the tradeoffs — not just \"GraphQL is better\".",
            resource: "Microsoft REST API Guidelines",
            resourceUrl: "https://github.com/microsoft/api-guidelines",
          },
          {
            id: "p4w6-code",
            type: "code",
            hour: 2,
            title: "Build the same API in REST and GraphQL",
            description:
              "Build a simple blog API (posts, comments, authors) twice — once as REST, once as GraphQL. Compare: how do you handle nested data? How do you version? How do you handle partial updates?",
          },
          {
            id: "p4w6-build",
            type: "build",
            hour: 3,
            title: "Design Twitter's home timeline",
            description:
              "Classic system design: design the home timeline feature of Twitter. Push vs pull model. Fan-out on write vs fan-out on read. How does it work for a user with 10M followers?",
          },
        ],
      },
      {
        weekNumber: 7,
        title: "Infrastructure + observability",
        focus: "How systems run and how you know when they break",
        tasks: [
          {
            id: "p4w7-read",
            type: "read",
            hour: 1,
            title: "Read the Google SRE book chapters on monitoring",
            description:
              "Read chapters 6 and 10 of the Google SRE book (free online). Understand the four golden signals: latency, traffic, errors, saturation. Understand SLIs, SLOs, and error budgets.",
            resource: "Google SRE Book (free)",
            resourceUrl: "https://sre.google/sre-book/table-of-contents/",
          },
          {
            id: "p4w7-code",
            type: "code",
            hour: 2,
            title: "Add structured logging and metrics to a Node.js app",
            description:
              "Take any Node.js app you've built. Add: structured JSON logging (using pino), a /health endpoint, a /metrics endpoint exposing request count and latency as Prometheus-format text.",
          },
          {
            id: "p4w7-build",
            type: "build",
            hour: 3,
            title: "Design a monitoring dashboard for a web app",
            description:
              "Design (diagram + description) a full observability setup for a web application: what metrics do you collect, how do you store them, what alerts do you set up, what does your on-call runbook look like?",
          },
        ],
      },
      {
        weekNumber: 8,
        title: "Consolidation + mock design interview",
        focus: "Tie it all together with a full design problem",
        tasks: [
          {
            id: "p4w8-read",
            type: "read",
            hour: 1,
            title: "Read Grokking the System Design Interview — 2 problems",
            description:
              "Read the solutions for \"Design YouTube\" and \"Design WhatsApp\" from Grokking the System Design Interview (free summaries available online). Note the patterns — CDN, message queue, database sharding.",
          },
          {
            id: "p4w8-code",
            type: "code",
            hour: 2,
            title: "Write up your own solution to a system design problem",
            description:
              "Pick a problem you haven't seen a solution for. Spend 45 minutes designing it as if in an interview (requirements, capacity estimates, high-level design, deep dives). Write it up as a document.",
          },
          {
            id: "p4w8-build",
            type: "build",
            hour: 3,
            title: "Publish your best system design writeup",
            description:
              "Take your strongest design from this phase. Write it up as a thorough technical blog post with diagrams. Walk through your reasoning, the tradeoffs you made, and what you'd do differently at 10x scale.",
          },
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Low-Level Language",
    duration: "8 weeks",
    months: "Months 7–8",
    description:
      "Learn C to understand what JS hides from you — memory, pointers, the stack and heap. Then move to Go for production-grade systems work.",
    weeks: [
      {
        weekNumber: 1,
        title: "C basics — variables, types, control flow",
        focus: "The language that teaches you the machine",
        tasks: [
          {
            id: "p5w1-read",
            type: "read",
            hour: 1,
            title: "K&R C Programming Language Ch.1–2",
            description:
              "Read chapters 1 and 2 of The C Programming Language by Kernighan and Ritchie. Type every example. Run every example. Do not copy-paste.",
            resource: "The C Programming Language (K&R)",
          },
          {
            id: "p5w1-code",
            type: "code",
            hour: 2,
            title: "Re-implement familiar algorithms in C",
            description:
              "Re-implement bubble sort and binary search in C. No dynamic memory yet — use fixed-size arrays. Compare your C implementation to your JavaScript implementation from Phase 2. What does C force you to think about that JS hides?",
          },
          {
            id: "p5w1-build",
            type: "build",
            hour: 3,
            title: "Build a C program that reads and processes a text file",
            description:
              "Write a C program that reads a text file line by line, counts word frequencies, and prints the top 10 most frequent words. This forces you to deal with file I/O, string handling, and memory in C.",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Pointers + memory management",
        focus: "The thing C is really about",
        tasks: [
          {
            id: "p5w2-read",
            type: "read",
            hour: 1,
            title: "K&R Ch.5 — Pointers and Arrays",
            description:
              "Chapter 5 is the heart of C. Read it slowly. Understand pointer arithmetic, the relationship between arrays and pointers, and pointer-to-pointer. Run every example.",
          },
          {
            id: "p5w2-code",
            type: "code",
            hour: 2,
            title: "Implement malloc/free usage for a dynamic array",
            description:
              "Implement a dynamic array in C using malloc, realloc, and free. Implement push, pop, get, and set. Handle reallocation when capacity is exceeded. Use valgrind to check for memory leaks.",
          },
          {
            id: "p5w2-build",
            type: "build",
            hour: 3,
            title: "Build a linked list in C with full memory management",
            description:
              "Implement a singly linked list in C. Every node is heap-allocated with malloc. Implement append, prepend, delete, and a freeList() function that walks the list and frees every node. Verify no leaks with valgrind.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "C structs + file I/O + build systems",
        focus: "C as a real tool, not just a teaching language",
        tasks: [
          {
            id: "p5w3-read",
            type: "read",
            hour: 1,
            title: "K&R Ch.6–7 — Structures and I/O",
            description:
              "Read chapters 6 (structures) and 7 (I/O). Understand how structs relate to what JavaScript objects are doing under the hood. Understand the FILE* abstraction.",
          },
          {
            id: "p5w3-code",
            type: "code",
            hour: 2,
            title: "Implement a simple hash map in C using structs",
            description:
              "Build a hash map in C using struct for the entry type. Use separate chaining for collisions. Implement set, get, delete, and a destroy function that frees all memory.",
          },
          {
            id: "p5w3-build",
            type: "build",
            hour: 3,
            title: "Build a small CSV parser in C",
            description:
              "Write a C program that parses a CSV file into a 2D array of strings (dynamically allocated). Print the parsed data. Free all memory correctly. This exercises file I/O, string splitting, and nested dynamic memory.",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Go fundamentals",
        focus: "Modern systems language built on C's lessons",
        tasks: [
          {
            id: "p5w4-read",
            type: "read",
            hour: 1,
            title: "Go Tour + Effective Go",
            description:
              "Complete the official Go Tour (tour.golang.org). Then read \"Effective Go\" — the canonical style guide. Focus on: goroutines, channels, defer, interfaces, and error handling.",
            resource: "A Tour of Go",
            resourceUrl: "https://go.dev/tour/",
          },
          {
            id: "p5w4-code",
            type: "code",
            hour: 2,
            title: "Re-implement Phase 2 data structures in Go",
            description:
              "Re-implement your linked list and hash map in Go. Use Go's type system properly — generics if you want (Go 1.18+). Notice how Go's explicit error handling changes how you write code.",
          },
          {
            id: "p5w4-build",
            type: "build",
            hour: 3,
            title: "Build a CLI tool in Go",
            description:
              "Build a command-line tool in Go that does something useful to you — a simple file renamer, a todo list, a JSON formatter, or a log parser. Package it properly with go build. This is your first real Go program.",
          },
        ],
      },
      {
        weekNumber: 5,
        title: "Go concurrency",
        focus: "Goroutines and channels — Go's superpower",
        tasks: [
          {
            id: "p5w5-read",
            type: "read",
            hour: 1,
            title: "Read \"Go Concurrency Patterns\" + concurrency chapter",
            description:
              "Read Rob Pike's Go Concurrency Patterns article. Then read the concurrency chapter of \"Learning Go\" by Jon Bodner. Understand: goroutines vs threads, channel directions, select, and the concurrency patterns (fan-out, fan-in, pipeline).",
          },
          {
            id: "p5w5-code",
            type: "code",
            hour: 2,
            title: "Implement a worker pool in Go",
            description:
              "Build a worker pool: a fixed number of goroutines processing jobs from a channel. Send 100 \"jobs\" (simulated with time.Sleep), process them with 5 workers, collect results via a results channel. Handle graceful shutdown.",
          },
          {
            id: "p5w5-build",
            type: "build",
            hour: 3,
            title: "Build a concurrent web scraper in Go",
            description:
              "Build a Go program that takes a list of URLs, fetches them concurrently (using goroutines), and saves the response status + body size to a results file. Limit concurrency to 10 simultaneous requests using a semaphore channel.",
          },
        ],
      },
      {
        weekNumber: 6,
        title: "Go HTTP servers + testing",
        focus: "Building real services in Go",
        tasks: [
          {
            id: "p5w6-read",
            type: "read",
            hour: 1,
            title: "Read \"Learning Go\" — HTTP + testing chapters",
            description:
              "Read the HTTP server and testing chapters of \"Learning Go\". Understand: net/http package, middleware pattern in Go, table-driven tests, and benchmarks.",
          },
          {
            id: "p5w6-code",
            type: "code",
            hour: 2,
            title: "Build a REST API in Go",
            description:
              "Build a simple REST API in Go (no framework — just net/http) with 3 endpoints: GET /users, POST /users, DELETE /users/:id. Use in-memory storage (a map). Add middleware for request logging.",
          },
          {
            id: "p5w6-build",
            type: "build",
            hour: 3,
            title: "Write table-driven tests for your API handlers",
            description:
              "Write Go tests for every handler in your API using table-driven tests. Use httptest.NewRecorder() to test without a real server. Test both happy path and error cases.",
          },
        ],
      },
      {
        weekNumber: 7,
        title: "Memory model comparison",
        focus: "JS vs C vs Go — understanding the differences",
        tasks: [
          {
            id: "p5w7-read",
            type: "read",
            hour: 1,
            title: "Read the Go memory model + compare to JS",
            description:
              "Read the official Go memory model document. Then read \"Memory Management in JavaScript\" again. Write a comparison document: what does each language expose/hide, what does the developer control, what are the failure modes?",
          },
          {
            id: "p5w7-code",
            type: "code",
            hour: 2,
            title: "Implement the same algorithm in all three languages",
            description:
              "Implement merge sort in C, Go, and JavaScript. Write detailed comments in each about: how memory is managed, what would happen if you had a bug (in C: memory corruption, in Go: GC handles it, in JS: GC handles it differently).",
          },
          {
            id: "p5w7-build",
            type: "build",
            hour: 3,
            title: "Benchmark the same task across languages",
            description:
              "Benchmark sorting 1 million integers in C, Go, and JavaScript. Measure wall time and memory usage. Write up the results. Are the differences what you expected? Why or why not?",
          },
        ],
      },
      {
        weekNumber: 8,
        title: "Low-level phase consolidation",
        focus: "What you now understand that you didn't before",
        tasks: [
          {
            id: "p5w8-read",
            type: "read",
            hour: 1,
            title: "Re-read your C and Go code from weeks 1–7",
            description:
              "Go through all your C and Go code. Refactor where needed. Add documentation. Make sure every piece of C code is valgrind-clean. Make sure every piece of Go code passes go vet and golint.",
          },
          {
            id: "p5w8-code",
            type: "code",
            hour: 2,
            title: "Write a comparison document: JS through a systems lens",
            description:
              "Write a technical document: \"What I now understand about JavaScript after learning C and Go.\" Cover: the event loop through a threading lens, closures through a memory lens, garbage collection through a manual memory lens.",
          },
          {
            id: "p5w8-build",
            type: "build",
            hour: 3,
            title: "Publish your best piece from this phase",
            description:
              "Publish your strongest technical post from this phase — the memory comparison, the benchmarks, or the C vs Go vs JS analysis. This is the kind of content that builds a technical reputation.",
          },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Capstone Project",
    duration: "4 weeks",
    months: "Month 9",
    description:
      "Build one real, complete, public project that demonstrates everything you've learned. This is the proof of the journey.",
    weeks: [
      {
        weekNumber: 1,
        title: "Project planning + architecture",
        focus: "Design before you build",
        tasks: [
          {
            id: "p6w1-read",
            type: "read",
            hour: 1,
            title: "Define your project and write the spec",
            description:
              "Choose a project that genuinely interests you and uses skills from at least 3 phases. Write a full spec: what it does, who uses it, what the data model is, what the API looks like, how it scales.",
          },
          {
            id: "p6w1-code",
            type: "code",
            hour: 2,
            title: "Draw the architecture and write ADRs",
            description:
              "Draw the full architecture diagram. Write Architecture Decision Records for your 3 biggest decisions (language choice, storage choice, API design). Justify every decision.",
          },
          {
            id: "p6w1-build",
            type: "build",
            hour: 3,
            title: "Set up the project with CI from day one",
            description:
              "Create the GitHub repo. Set up TypeScript (if JS/Node), configure testing, set up GitHub Actions CI. Write the README with the project goal and architecture diagram. Build in public from day one.",
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Core build — week 1",
        focus: "Ship the core functionality",
        tasks: [
          {
            id: "p6w2-read",
            type: "read",
            hour: 1,
            title: "Read documentation relevant to your stack",
            description:
              "Whatever stack you've chosen — read the official documentation for the main tools. Not tutorials. Official docs.",
          },
          {
            id: "p6w2-code",
            type: "code",
            hour: 2,
            title: "Build the core data layer and API",
            description:
              "Implement the data model and primary API. Write tests as you go. Commit frequently with descriptive messages. No \"WIP\" commits — every commit should leave the project in a working state.",
          },
          {
            id: "p6w2-build",
            type: "build",
            hour: 3,
            title: "Get something working end-to-end",
            description:
              "By end of week 2, you should have the simplest possible end-to-end working flow. Ugly is fine. Incomplete is fine. Working is required.",
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Core build — week 2",
        focus: "Complete features, add tests",
        tasks: [
          {
            id: "p6w3-read",
            type: "read",
            hour: 1,
            title: "Read about deployment and production readiness",
            description:
              "Read the Twelve-Factor App (12factor.net). Read about deploying to Railway, Fly.io, or Vercel (whichever fits your stack). Understand: environment variables, logging, health checks.",
            resource: "The Twelve-Factor App",
            resourceUrl: "https://12factor.net",
          },
          {
            id: "p6w3-code",
            type: "code",
            hour: 2,
            title: "Add remaining features + integration tests",
            description:
              "Build out remaining features. Write integration tests for every major user flow. Ensure test coverage is meaningful — not just high numbers, but testing the right things.",
          },
          {
            id: "p6w3-build",
            type: "build",
            hour: 3,
            title: "Deploy to production",
            description:
              "Deploy your app to a public URL. It does not need to be perfect — it needs to be live. Share the URL in the README.",
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Polish + publish + reflect",
        focus: "The difference between a project and a portfolio piece",
        tasks: [
          {
            id: "p6w4-read",
            type: "read",
            hour: 1,
            title: "Read your own code as if you're reviewing a stranger's PR",
            description:
              "Go through every file of your project as if you've never seen it before. Write down everything that confuses you, every edge case not handled, every naming decision that could be better. Then fix the top 10 issues.",
          },
          {
            id: "p6w4-code",
            type: "code",
            hour: 2,
            title: "Write a comprehensive README",
            description:
              "Write a README that a hiring engineer would be impressed by: what the project does, why you built it, the architecture diagram, how to run it locally, how to run the tests, what you'd do next.",
          },
          {
            id: "p6w4-build",
            type: "build",
            hour: 3,
            title: "Write the retrospective post",
            description:
              "Write a post about the entire 9-month journey. What you learned, what was hard, what you'd do differently, how you've changed as an engineer. Publish it. This is the most valuable post you'll write.",
          },
        ],
      },
    ],
  },
]

export function getPhase(phaseId: number): Phase | undefined {
  return CURRICULUM.find((p) => p.id === phaseId)
}

export function getWeek(phaseId: number, weekNumber: number) {
  return getPhase(phaseId)?.weeks.find((w) => w.weekNumber === weekNumber)
}

export function getTodayTasks(phaseId: number, weekNumber: number) {
  return getWeek(phaseId, weekNumber)?.tasks ?? []
}

export function getTotalWeeksForPhase(phaseId: number): number {
  return getPhase(phaseId)?.weeks.length ?? 0
}

export const TOTAL_PHASES = CURRICULUM.length
export const TOTAL_WEEKS = CURRICULUM.reduce((sum, p) => sum + p.weeks.length, 0)
