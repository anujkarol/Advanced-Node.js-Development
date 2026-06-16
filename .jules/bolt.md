## 2024-05-24 - Internal State Mutation in Tests
**Learning:** When tests manually mutate internal state structures (like arrays) instead of using public API methods (like `addUser`), it makes refactoring more difficult. Any derived state structures (like a Map added for O(1) lookups) will quickly become desynced in these tests.
**Action:** Always check test files for direct internal state manipulations before adding optimized derived data structures. Refactor the tests to use public API methods so that the new state structures are correctly populated alongside the existing ones.
