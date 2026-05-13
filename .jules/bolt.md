
## 2024-05-18 - [Optimized Users Utility in node-chat-app]
**Learning:** O(n) array operations (`.filter`, `.push`) become performance bottlenecks when the node-chat-app server needs to manage a large amount of concurrent users.
**Action:** Replaced internal array with Map for `Users` class to achieve O(1) performance for `addUser`, `removeUser`, and `getUser` while preserving backwards compatibility using getter/setter methods.
