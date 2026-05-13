[{
  id: '/#12hjwjhwfcydg',
  name: 'Andrew',
  room: 'The Office Fans'
}]

class Users {
  constructor(){
    // ⚡ Bolt: Use Map for O(1) lookups and deletions
    this._usersMap = new Map();
  }

  // ⚡ Bolt: Maintain backward compatibility for tests that manipulate users array directly
  get users() {
    return Array.from(this._usersMap.values());
  }

  set users(usersArray) {
    this._usersMap.clear();
    if (usersArray) {
      usersArray.forEach(user => {
        this._usersMap.set(user.id, user);
      });
    }
  }

  addUser(id, name, room){
    var user = {id, name, room};
    // ⚡ Bolt: O(1) insertion
    this._usersMap.set(id, user);
    return user;
  }

  removeUser(id){
    var user = this.getUser(id);

    if(user) {
      // ⚡ Bolt: O(1) deletion (previously O(n) array filter)
      this._usersMap.delete(id);
    }

    return user;
  }

  getUser(id){
    // ⚡ Bolt: O(1) lookup (previously O(n) array filter)
    return this._usersMap.get(id);
  }

  getUserList(room){
      var users = Array.from(this._usersMap.values()).filter((user) => user.room === room);
      var namesArray = users.map((user) => user.name);

      return namesArray;
  }
}

module.exports = {Users};

// class Person{
//   constructor(name, age){
//     this.name = name;
//     this.age = age;
//   }
//   getUserDescription(){
//     return `${this.name} is ${this.age} year(s) old.`;
//   }
// }
// var me = new Person('Andrew', 25);
// var description = me.getUserDescription();
// console.log(description);
