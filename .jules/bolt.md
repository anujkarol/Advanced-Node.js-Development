## 2024-05-18 - Internal state optimization vs Test fixtures
**Learning:** When optimizing class internal state structures (like adding a Map for O(1) lookups alongside an existing array), existing tests that directly mutate the class state (e.g., `users.users = [...]`) will break because the new state (`_usersMap`) falls out of sync.
**Action:** Always check tests for direct state mutation before adding internal derived state. Refactor tests to use public APIs (e.g., `addUser`) so all internal state stays synchronized.
