## 2024-05-18 - Initialize bolt.md\n**Learning:** Started journal\n**Action:** Log here
## 2026-05-18 - O(N) array filtering to O(1) Map lookup
**Learning:** The Users utility class used array filtering for user lookups which is O(N). Optimizing this to O(1) using a Map significantly improves performance for large chat rooms, while still maintaining the array for backward compatibility.
**Action:** Use Maps for frequent lookups by ID instead of filtering arrays.
