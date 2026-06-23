
## 2024-05-18 - Internal State Desync in Tests
**Learning:** When modifying class internal state structures (like adding derived state such as a Map for fast lookups), tests that directly mutate state (like arrays) will bypass the class's synchronization logic, causing test failures despite correct implementation.
**Action:** Always check existing tests for direct state mutations and refactor them to use public APIs (e.g., `addUser` instead of `this.users.push()`) to maintain state synchronization before applying internal state optimizations.
