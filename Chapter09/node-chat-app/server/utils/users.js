class Users {
  constructor(){
    // ⚡ Bolt Optimization: Use Map for O(1) lookups instead of O(N) array filter.
    // Significantly reduces complexity for getUser and removeUser from O(N) to O(1).
    this._usersMap = new Map();
  }

  // Backward compatibility maintained via getter/setter to avoid breaking existing usages or tests
  get users() {
    return Array.from(this._usersMap.values());
  }

  set users(usersArray) {
    this._usersMap = new Map();
    usersArray.forEach(user => {
      this._usersMap.set(user.id, user);
    });
  }

  addUser(id, name, room){
    var user = {id, name, room};
    this._usersMap.set(id, user);
    return user;
  }

  removeUser(id){
    var user = this.getUser(id);

    if(user) {
      this._usersMap.delete(id);
    }

    return user;
  }

  getUser(id){
    return this._usersMap.get(id);
  }

  getUserList(room){
      var users = this.users.filter((user) => user.room === room);
      var namesArray = users.map((user) => user.name);

      return namesArray;
  }
}

module.exports = {Users};
