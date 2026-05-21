class Users {
  constructor(){
    this.users = [];
    this._usersMap = new Map();
  }
  addUser(id, name, room){
    var user = {id, name, room};
    this.users.push(user);
    this._usersMap.set(id, user);
    return user;
  }

  removeUser(id){
    // Bolt: We use the O(1) map lookup, but still must maintain the array for backward compatibility.
    var user = this._usersMap.get(id);

    if(user) {
      this._usersMap.delete(id);
      this.users = this.users.filter((user) => user.id !== id);
    }

    return user;
  }

  getUser(id){
    // Bolt: Use O(1) Map lookup instead of O(n) array filter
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
