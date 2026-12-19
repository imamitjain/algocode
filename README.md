# AlgoCode

Quick-reference site for DSA and language idioms across Java, Go, C++, Python, and Rust.

**Live site:** https://imamitjain.github.io/algocode/

## What's Covered

- **Java** — 150 cards across 22 categories covering collections, data structures, sorting, searching, linked list/tree/graph templates, Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal's MST, monotonic stack, segment tree, Fenwick tree, sieve, modular inverse, nCr mod p, algorithm patterns, interface hierarchy, time complexity tables, String/Array operations, concurrency, and algorithm mental models.
- **Golang** — 89 cards across 23 categories covering idiomatic Go patterns, data structure tricks, trie, union-find, Bellman-Ford, Floyd-Warshall, Kruskal's MST, monotonic stack, segment tree, Fenwick tree, sieve, modular inverse, nCr mod p, algorithmic techniques, two pointers, prefix sum, topological sort, interval patterns, edge cases, pitfalls, and algorithm mental models.
- **C++** — 113 cards across 30 categories covering STL containers, math utilities, bit manipulation, sorting, searching, trie, union-find, Bellman-Ford, Floyd-Warshall, Kruskal's MST, monotonic stack, segment tree, Fenwick tree, sieve, modular inverse, nCr mod p, two pointers, prefix sum, topological sort, interval patterns, algorithm patterns, algorithm mental models, and pointers & memory (pointer arithmetic, const correctness, smart pointers, casting, dynamic memory, and UB pitfalls).
- **Python3** — 111 cards across 35 categories covering built-in data structures, trie, union-find, Bellman-Ford, Floyd-Warshall, Kruskal's MST, monotonic stack, segment tree, Fenwick tree, sieve, modular inverse, math.comb, nCr mod p, two pointers, prefix sum, topological sort, interval patterns, sorting, searching, Pythonic idioms, itertools/functools, OOP & classes, decorators, generators, type hints, context managers, async/await, regex, collections module, and algorithm mental models.
- **Rust** — 126 cards across 26 categories covering math, conversions, UTF-8/char operations, bit manipulation, Vec/slices, String/&str, sorting, searching, HashMap/BTreeMap/HashSet/BTreeSet, BinaryHeap, VecDeque, grid/matrix, linked list/tree/graph templates, algorithm patterns, trie, union-find, Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal's MST, segment tree, Fenwick tree, sieve, modular inverse, nCr mod p, algorithm mental models, ownership/borrowing/lifetimes, enums & pattern matching, traits & generics, iterators & closures, smart pointers & interior mutability, error handling, concurrency, fast I/O, borrow-checker pitfalls, and idiomatic Rust best practices.

## Offline Use & Building

`docs/index.html` is a standalone, single-file HTML bundle with all five language references, CSS, JavaScript, Highlight.js, and dark/light syntax themes embedded inline. Download `docs/index.html` (or save the live page as HTML Only) and open it directly in any browser over `file://` with no local server or internet connection required.

To rebuild `docs/index.html` after editing source files in `docs/content/`, `docs/css/`, `docs/js/`, or `scripts/template.html`:

```bash
python3 scripts/build.py
```