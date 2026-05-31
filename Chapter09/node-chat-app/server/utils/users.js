[{
  id: '/#12hjwjhwfcydg',
  name: 'Andrew',
  room: 'The Office Fans'
}]

class Users {
  constructor(){
    this.users = [];
    this._usersMap = new Map(); // ⚡ Bolt: O(1) lookups by ID
  }
  addUser(id, name, room){
    var user = {id, name, room};
    this.users.push(user);
    this._usersMap.set(id, user); // Sync Map
    return user;
  }

  removeUser(id){
    var user = this.getUser(id);

    if(user) {
      this.users = this.users.filter((user) => user.id !== id);
      this._usersMap.delete(id); // Sync Map
    }

    return user;
  }

  getUser(id){
    // ⚡ Bolt: O(1) lookup instead of O(n) array filter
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
