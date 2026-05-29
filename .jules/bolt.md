## 2026-05-29 - [Optimizing Users lookup]
**Learning:** When adding derived state like a Map for performance (e.g., O(1) lookups instead of O(n) filtering) to a class with backward compatibility for internal state arrays, direct mutations to the internal state arrays within existing tests must be refactored to use public APIs (e.g. `addUser`). Otherwise, the state goes out of sync and causes test failures.
**Action:** Always check existing tests for direct state mutations and refactor them to use public APIs before or alongside modifying class internal state structures.
