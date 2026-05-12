const { Users } = require('./server/utils/users');

const users = new Users();
// Add 100,000 users
for (let i = 0; i < 100000; i++) {
  users.addUser(i.toString(), `User${i}`, 'Room1');
}

console.time('getUser');
for (let i = 0; i < 10000; i++) {
  users.getUser('99999'); // Worst case for array
}
console.timeEnd('getUser');

console.time('removeUser');
for (let i = 0; i < 10000; i++) {
  users.removeUser(i.toString());
}
console.timeEnd('removeUser');
