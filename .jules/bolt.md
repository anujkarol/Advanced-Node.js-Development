## 2024-05-25 - [O(1) Map Lookup for Users]
**Learning:** In Chapter09/node-chat-app, the Users utility class `getUser` method had O(n) complexity due to array filtering (`this.users.filter(user => user.id === id)[0]`).
**Action:** Replaced O(n) lookup with O(1) by maintaining an internal `_usersMap` alongside the `this.users` array for backward compatibility.
