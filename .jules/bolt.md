## 2024-05-18 - [Direct state mutation in tests]
**Learning:** Tests in older modules (like `Chapter09/node-chat-app/server/utils/users.test.js`) sometimes bypassed API methods and mutated internal class arrays directly (`this.users.users = [...]`) to set up test state.
**Action:** When adding optimized internal data structures (like maps for O(1) lookups), remember to refactor test setups to use the public API (like `addUser`) so the internal state stays correctly synchronized.
