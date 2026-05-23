[{
  id: '/#12hjwjhwfcydg',
  name: 'Andrew',
  room: 'The Office Fans'
}]

class Users {
  constructor(){
    this.users = [];
    // ⚡ Bolt: Added internal Map for O(1) user lookups by ID
    // keeping this.users for backward compatibility and methods relying on arrays
    this._usersMap = new Map();
  }
  addUser(id, name, room){
    var user = {id, name, room};
    this.users.push(user);
    this._usersMap.set(id, user); // ⚡ Bolt: add to Map for fast lookups
    return user;
  }

  removeUser(id){
    var user = this.getUser(id);

    if(user) {
      this.users = this.users.filter((user) => user.id !== id);
      this._usersMap.delete(id); // ⚡ Bolt: remove from Map
    }

    return user;
  }

  getUser(id){
    // ⚡ Bolt: Replaced O(n) array filter with O(1) Map lookup
    // Expected impact: Faster message routing and user disconnect handling
    return this._usersMap.get(id);
  }

  getUserList(room){
      var users = this.users.filter((user) => user.room === room);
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
