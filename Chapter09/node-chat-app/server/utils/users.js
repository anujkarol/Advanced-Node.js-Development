[{
  id: '/#12hjwjhwfcydg',
  name: 'Andrew',
  room: 'The Office Fans'
}]

class Users {
  constructor(){
    this.users = [];
    // Bolt: Add a Map for O(1) user lookups based on id.
    // This improves `getUser` performance from O(N) to O(1)
    // and `removeUser` uses it for fast lookups.
    // We keep `this.users` array to maintain backward compatibility.
    this._usersMap = new Map();
  }
  addUser(id, name, room){
    var user = {id, name, room};
    this.users.push(user);
    this._usersMap.set(id, user);
    return user;
  }

  removeUser(id){
    var user = this.getUser(id);

    if(user) {
      this.users = this.users.filter((user) => user.id !== id);
      this._usersMap.delete(id);
    }

    return user;
  }

  getUser(id){
    // Bolt: Use Map for O(1) lookup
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
