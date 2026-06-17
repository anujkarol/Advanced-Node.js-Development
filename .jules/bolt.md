## 2023-10-24 - State Mutation in Tests
**Learning:** When modifying class internal state structures (like adding an internal Map for O(1) lookups), existing tests that directly mutate state (e.g., `users.users = [...]`) will break because the derived state is not synchronized.
**Action:** Always check tests for direct state mutations and refactor them to use public APIs (e.g., `addUser()`) to keep internal state structures synchronized.
