## 2026-05-23 - Refactoring Test Setup for Internal State Changes
**Learning:** When adding derived internal state structures (like adding a Map to complement an existing Array for performance) to a class, direct state mutations in existing tests (e.g. ) will fail to keep the new internal state synchronized, leading to test failures.
**Action:** Always check existing tests for direct state mutations and refactor them to use public APIs (like ) to maintain internal state synchronization and prevent test failures.
## $(date +%Y-%m-%d) - Refactoring Test Setup for Internal State Changes
**Learning:** When adding derived internal state structures (like adding a Map to complement an existing Array for performance) to a class, direct state mutations in existing tests (e.g. `users.users = [...]`) will fail to keep the new internal state synchronized, leading to test failures.
**Action:** Always check existing tests for direct state mutations and refactor them to use public APIs (like `addUser`) to maintain internal state synchronization and prevent test failures.
