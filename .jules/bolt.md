## 2026-06-12 - Added O(1) map lookup to Users

**Learning:** When retrieving users by ID from an array, it creates an O(N) lookup. Using a Javascript `Map` parallel to the array enables O(1) access time. When keeping array and map synchronized, existing test suites that directly mutate the array (like `users.users = [...]`) will break because the new map does not get updated.

**Action:** Refactor tests to use public APIs (like `users.addUser()`) rather than directly mutating the internal structure. This ensures derived state like maps remain synchronized.
