## 2026-05-20 - O(1) Lookup Optimization in Chat App
**Learning:** Test files in this codebase often directly mutate internal class state (e.g., `users.users = [...]`) instead of using public APIs (`addUser()`). This makes refactoring internal data structures prone to breaking tests silently if not updated simultaneously.
**Action:** Always check test files for direct state mutations before implementing structural performance optimizations (like adding HashMaps or Sets).
