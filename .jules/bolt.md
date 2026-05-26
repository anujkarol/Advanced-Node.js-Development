## 2024-05-26 - Direct State Mutation in Tests
**Learning:** When adding derived state (like a Map for O(1) lookups) to a class for performance optimizations, tests that directly mutate internal state (e.g., `users.users = [...]`) will become out of sync and fail, as they bypass the methods that update the derived state.
**Action:** Refactor tests to use public API methods (like `addUser`) to populate state instead of directly mutating internal properties, ensuring derived state remains synchronized.
