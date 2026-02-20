// Objects

var clubName = 'Chelsea';
console.log(clubName);
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 50,
  eyeColor: 'blue',
  street: 'Main Street',
  city: 'New York',
  state: 'NY',
  zip: 10001,
  last_name: 'Doe',
  house: {
    number: 100,
    street: 'Main Street',
    city: 'New York',
    state: 'NY',
    zip: 10001,
  },
  fullName: function () {
    return (this.firstName + ' ' + this.lastName).toUpperCase();
  },
};

// person.last_name = undefined;
// // accessing properties in object
// const personName = person.fullName();
// console.log(personName);
// console.log(person.firstName);
// clubName = 'Arsenal';
// console.log(person['firstName']);

// person.zip = 10002;
// console.log(person);
// console.log(clubName);

// console.log(person.country);
// person.country = 'USA';
// delete person.house;
// console.log(person.house);

// const hasAge = 'name' in person;

// console.log(hasAge);

alert(person);
