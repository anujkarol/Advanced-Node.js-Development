## 2024-05-13 - O(1) Map Lookup for Users
**Learning:** In socket.io chat applications, finding a user by ID (`getUser`) happens on almost every message sent. When stored as an array, this is O(N) which bottlenecks at scale. We must also fix test setups that manually mutate internal arrays.
**Action:** Add an internal Map (`_usersMap`) for O(1) lookups by ID while keeping the array for backward compatibility. Update `beforeEach` in tests to use `addUser` API instead of direct array mutation to keep states synchronized.
