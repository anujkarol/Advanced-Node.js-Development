## 2024-05-18 - [Users utility class O(1) optimization]
**Learning:** The Users class `getUser` function previously used an array filter, resulting in an O(n) lookup on every message send in the node-chat-app.
**Action:** Introduced a `_usersMap` internally mapped by socket ID for O(1) lookups, greatly improving efficiency while maintaining backward compatibility with the legacy array format required by tests and `removeUser` logic. Tests should always use API methods (e.g., `addUser`) rather than directly mutating arrays to ensure new internal states are properly updated.
