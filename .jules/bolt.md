## 2024-05-23 - Internal State Synchronization in Tests
**Learning:** Tests frequently mock internal state by directly mutating properties (like `users.users = [...]`). Adding derived internal state (like a Map for fast lookups) causes these tests to fail because the derived state is not synchronized when internal arrays are directly mutated.
**Action:** When adding derived internal state structures like Maps for optimization, always audit and refactor existing tests to use public APIs (e.g., `addUser(...)`) rather than direct property mutation.
