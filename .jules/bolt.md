## 2024-05-18 - Users Array O(n) Lookups

**Learning:** The `Users` utility class in `Chapter09/node-chat-app/server/utils/users.js` uses an array `this.users` to store users. This leads to `O(n)` time complexity for `getUser` operations, which are called frequently (on every message and disconnect). While `removeUser` needs an `O(n)` array filter to maintain backward compatibility for external consumers, `getUser` is fully optimizable.

**Action:** Added an internal `Map` (`this._usersMap`) to track users by `id`, providing `O(1)` time complexity for `getUser`. `this.users` array operations were retained for backward compatibility where needed. Updated tests to use `addUser` instead of mutating `users.users` directly to ensure the Map is populated correctly in tests.
