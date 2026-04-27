/**
 * Повертає масив користувачів, у яких є друг із зазначеним ім'ям
 * @param {Array} users - Масив об'єктів користувачів
 * @param {string} friendName - Ім'я друга для пошуку
 * @returns {Array} - Відфільтрований масив об'єктів
 */
const getUsersWithFriend = (users, friendName) => {
  return users.filter(user => user.friends.includes(friendName));
};

// Код для перевірки (залиште для ментора)
const allUsers = [
  { name: "Moore Hensley", friends: ["Sharron Pace"] },
  { name: "Sharlene Bush", friends: ["Briana Decker", "Sharron Pace"] },
  { name: "Ross Vazquez", friends: ["Marilyn Mcintosh", "Padilla Garrison", "Naomi Buckner"] },
  { name: "Elma Head", friends: ["Goldie Gentry", "Aisha Tran"] },
  { name: "Carey Barr", friends: ["Jordan Sampson", "Eddie Strong"] },
  { name: "Blackburn Dotson", friends: ["Jacklyn Lucas", "Linda Chapman"] },
  { name: "Sheree Anthony", friends: ["Goldie Gentry", "Briana Decker"] }
];

console.log(getUsersWithFriend(allUsers, "Briana Decker")); 
// [ { name: "Sharlene Bush", ... }, { name: "Sheree Anthony", ... } ]

console.log(getUsersWithFriend(allUsers, "Goldie Gentry"));
// [ { name: "Elma Head", ... }, { name: "Sheree Anthony", ... } ]

console.log(getUsersWithFriend(allUsers, "Adrian Cross")); 
// []