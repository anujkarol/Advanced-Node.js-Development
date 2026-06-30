## 2024-06-30 - Test State Mutations vs Derived State
**Learning:** When introducing derived internal state like a Map for O(1) lookups to a class (e.g., `Users`), existing tests that directly mutate the class's internal arrays (e.g., `users.users = [...]`) will break because the derived state is not updated.
**Action:** When adding derived state to optimize lookups, always search for and refactor existing tests to use public APIs (e.g., `users.addUser(...)`) instead of directly mutating internal state, to ensure all internal data structures stay synchronized.
