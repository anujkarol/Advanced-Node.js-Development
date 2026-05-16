class Users {
  constructor(){
    this.users = [];
    // ⚡ Bolt Performance Optimization:
    // Added internal Map for O(1) user lookups instead of O(n) array traversals.
    // Time complexity for getUser drops from O(n) to O(1).
    // removeUser does an initial O(1) lookup, though it still falls back to O(n) filtering for array backward compatibility.
    this._usersMap = new Map();
  }
  addUser(id, name, room){
    var user = {id, name, room};
    this.users.push(user);
    this._usersMap.set(id, user);
    return user;
  }

  removeUser(id){
    // ⚡ Bolt: O(1) lookup using Map
    var user = this._usersMap.get(id);

    if(user) {
      this._usersMap.delete(id);
      // Retained for backward compatibility (still O(n) unfortunately)
      this.users = this.users.filter((user) => user.id !== id);
    }

    return user;
  }

  getUser(id){
    // ⚡ Bolt: O(1) lookup using Map instead of O(n) array filter
    return this._usersMap.get(id);
  }

  getUserList(room){
      var users = this.users.filter((user) => user.room === room);
      var namesArray = users.map((user) => user.name);

      return namesArray;
  }
}

module.exports = {Users};
