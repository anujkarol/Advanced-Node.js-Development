## 2024-10-24 - Node Chat App Users Lookup
**Learning:** The `Users` class in `Chapter09/node-chat-app` was using an O(n) array filter to find users by ID, leading to unnecessary operations on each `getUser` and `removeUser` call.
**Action:** Replaced the O(n) lookup with an O(1) Map `_usersMap`. When making such internal state changes, ensure test initialization uses class methods like `addUser` rather than directly modifying the class arrays.
