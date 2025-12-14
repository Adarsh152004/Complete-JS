'use strict';

const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
    thu: {
      open: 12,
      close: 22,
    },
    fri: {
      open: 11,
      close: 23,
    },
    sat: {
      open: 0, // Open 24 hours
      close: 24,
    },
  };

// Data needed for first part of the section
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  //ES6 enhanced object literals
  openingHours,

  

  
  order(starterIndex, mainIndex){
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery({starterIndex, mainIndex, time, address}) {
    // console.log(`Order received ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered on ${address} at ${time}`);
  },

  orderPasta(ing1, ing2, ing3) {
    console.log(`Here is your decilious pasta with ${ing1}, ${ing2} and ${ing3}`);

  },
};

/*
//Optional Chaining
if(restaurant.openingHours && restaurant.openingHours.mon) 
  console.log(restaurant.openingHours.mon.open);

//WITH Optional chining
console.log(restaurant.openingHours.mon?.open);
console.log(restaurant.openingHours?.mon?.open);

//Example
const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
for(const day of days) {
  // console.log(day);
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  console.log(`On ${day}, we open at ${open}`);
}

//Methods
console.log(restaurant.order?.(0, 1) ?? 'Method does not exist');
console.log(restaurant.orderRisotto?.(0, 1) ?? 'Method does not exist');

//Arrays
const users = [
  {name: 'Adarsh', email: 'hello@Adarsh.io'}
];

console.log(users[0]?.name ?? 'User array empty');
//otherwise
// users[0] ? console.log(users[0].name) : console.log('User array empty');
*/

restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del Sole, 22',
  mainIndex: 2,
  starterIndex: 2,
});

/*
const rest1 = {
  name: 'Adarsh',
  numGuests: 20,
};

const rest2 = {
  name: 'Krishna',
  owner: 'Prajapati',
};

// rest1.numGuests = rest1.numGuests || 10;
rest1.numGuests ||= 10;
rest2.numGuests ||= 10;
// rest2.numGuests = rest2.numGuests || 10;
console.log(rest1);
console.log(rest2);
*/

//Destructuring array
/*
const arr = [2,3,4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x,y,z] =arr;
console.log(x, y, z);
console.log(arr);

const [first, second] = restaurant.categories;
console.log(first, second);

const [main, mainly] = restaurant.order(2,0); 
console.log(main ,  mainly);

const nested = [2, 4, [5, 6]];

const [i, , [j, k]] = nested;
console.log(i, j, k); */


//////////////////////////////////////////////////
//Destructe Object


/*
const {name, openingHours, categories} = restaurant;
console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags);

//Mutating variables
let a = 111;
let b = 999;
const obj =  {a: 23, b: 7, c:14};
({a,b} = obj);
console.log(a, b);
*/

/*
//THE SPREAD Operator
const arr = [7, 8, 9];
const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr];
console.log(...newArr);

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);
console.log(...newMenu);

const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
console.log(menu);

const ingredients = [prompt("Let\'s make pasta! Ingredients 1?"), prompt("Ingredients 2?"), prompt("Ingredients 3?")];
console.log(ingredients);

// restaurant.orderPasta(ingredients[0],ingredients[1],ingredients[2]);
restaurant.orderPasta(...ingredients);
*/

/*
//Rest Operator
const [a, b, ...others] = [1, 2, 3, 3, 4, 5];
console.log(a, b, others);

const { sat, ...weekdays} = restaurant.openingHours;
console.log(weekdays);

const add = function (...numbers) {
  let sum = 0;
  for(let i=0; i<numbers.length; i++)
    sum += numbers[i];
    console.log(sum);
  
};
add(2, 3);
add(2, 3, 5, 7);
add(2, 3, 9, 10, 6);
const x = [23, 5, 7];
add(...x);
*/

/*
console.log('---------- OR ------------');
console.log(3 || 'Adarsh');
console.log('' || 'Adarsh');
console.log(true || 0);
console.log(undefined || null);
console.log(undefined || 'Hello' || 0 || '' || 23 || null);

restaurant.numGuests = 23;
 const guest1 = restaurant.numGuests ? restaurant.numGuests : 10;
 console.log(guest1);

 const guest2 = restaurant.numGuests || 23;
console.log(guest2);

console.log('---------- AND ------------');
console.log(3 && 'Adarsh');
console.log('' && 'Adarsh');
console.log(true && 0);
console.log(undefined && null);
console.log(undefined && 'Hello' && 0 && '' && 23 && null);

if (restaurant.orderPizza) {
  restaurant.orderPizza('mushrooms', 'spinach');
}

 restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinach');
*/

/*
 //For-of Loop
 const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
 for (const items of menu) console.log(items);

// for (const item of menu.entries()) {
//   console.log(item);
// }
// console.log(...menu.entries());
for (const [i, el] of menu.entries()) {
     console.log(`${i + 1}: ${el}`);
 }

*/

/*
// Looping objects
const properties = Object.keys(openingHours);
console.log(properties);

let openStr = `We are open on ${properties.length} days`;
console.log(openStr);

for(const day of Object.keys(openingHours)) {
  openStr += `${day}`;
}
console.log(openStr);

//Property values
const values = Object.values(openingHours);
console.log(values);

const entries = Object.entries(openingHours);
console.log(entries);

for (const [key, {open, close}] of entries) {
  console.log(`On ${key} we open at ${open} and close at ${close}.`);
}
*/

///////////////////////////////////////
// Coding Challenge #2

/* 
Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }

GOOD LUCK 😀


const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

//1.
for (let [i, players] of game.scored.entries()) {
  console.log(`Goal ${i + 1}: ${players}`);
}

//2
let avg = 0;
const odds = Object.values(game.odds)
for (let odd of odds) {
  // console.log(`Odd of victory ${game.team1}: ${odd}`);
  avg += odd;
}
avg /= 3;
console.log(avg);

//3
for (const [team, odd] of Object.entries(game.odds)) {
  const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
  console.log(`Odd of ${teamStr}: ${odd}`);
}

//4
let scores = {};
for(const player of game.scored) {
  scores[player] ? scores[player]++ : scores[player] = 1;
}
console.log(scores);
*/


/*
//Set
const orderSet = new Set( [
  'Pasta',
  'Pizza',
  'Pizza',
  'Risotto',
  'Pasta',
  'Pizza',
]);
console.log(orderSet);

console.log(new Set('Adarsh'));

console.log(orderSet.size);
console.log(orderSet.has('Pizza'));
console.log(orderSet.has('Bread'));
orderSet.add('Garlic Bread');
orderSet.add('Garlic Bread');
orderSet.delete('Risotto');
console.log(orderSet);

for (const order of orderSet) console.log(order);

console.log(new Set('Krishna Pathak'));
*/

/*
//Map
const rest = new Map();
rest.set('name', 'Classico Italiano');
rest.set(1, 'Firenze, Italy');
console.log(rest.set(2, 'Adarsh, Chaman hai'));

rest.set('categories', [
  'Pasta',
  'Pizza',
  'Risotto']).set('open', 11).set('close', 23).set(true, 'We are open:D');


  console.log(rest.get('name'));
  console.log(rest.get(true));
  console.log(rest.get('close'));

  const time = 21;
  console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

  const arr = [1, 2];
rest.set(arr, 'Test');
rest.set(document.querySelector('h1'), 'Heading');
console.log(rest);
console.log(rest.get(arr));

const question = new Map([
  ['question', 'What is the best programming language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'Javascript'],
  ['correct', 3],
  [true, 'Correct 💥'],
  [false, 'Try again!'],
]);
console.log(question);

//Making a map from an object
console.log(Object.entries(openingHours));
const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);

//Quiz App
console.log(question.get('question'));
for(const [key, value] of question) {
  if(typeof key === 'number' ) console.log(`Answer ${key}: ${value}`);
 }

 const answer = Number(prompt('Your answer'));
 console.log(answer);

console.log(question.get(question.get('correct') === answer));
*/


///////////////////////////////////////
// Coding Challenge #3

/* 
Let's continue with our football betting app! This time, we have a map with a log of the events that happened during the game. The values are the events themselves, and the keys are the minutes in which each event happened (a football game has 90 minutes plus some extra time).

1. Create an array 'events' of the different game events that happened (no duplicates)
2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
3. Print the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)
4. Loop over the events and log them to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:
      [FIRST HALF] 17: ⚽️ GOAL

GOOD LUCK 😀


const gameEvents = new Map([
  [17, '⚽️ GOAL'],
  [36, '🔁 Substitution'],
  [47, '⚽️ GOAL'],
  [61, '🔁 Substitution'],
  [64, '🔶 Yellow card'],
  [69, '🔴 Red card'],
  [70, '🔁 Substitution'],
  [72, '🔁 Substitution'],
  [76, '⚽️ GOAL'],
  [80, '⚽️ GOAL'],
  [92, '🔶 Yellow card'],
]);

//1.
const events = [...new Set(gameEvents.values())];
console.log(events);

//2.
gameEvents.delete('🔶 Yellow card');

//3.
console.log(`An event happened, every ${90 / gameEvents.size } minutes`);

//4.
for (const [key, value] of gameEvents){
    if(key <= 45) console.log(`[FIRST HALF] ${key}: ${value}`);
    else console.log(`[SECOND HALF] ${key}: ${value}`);
}
*/


//Working with String
const airline = 'Tap Air Portugal';
console.log(airline.length);
console.log(airline.slice(4));
console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.indexOf('A'), airline.lastIndexOf(' ')));

const middleSeat = function(seat) {
  const s = seat.slice(-1);
  if(s === 'B' || s === 'E') console.log('You got the middle seat😊');
  else console.log('YOu got lucky 😎');
}
middleSeat('11B');
middleSeat('23C');
middleSeat('3E');

//Fix capitalization in name
const passenger = 'ADarsh';
const passengerLower = passenger.toLowerCase();
const passengerCorrect = passengerLower[0].toUpperCase() + passengerLower.slice(1);
console.log(passengerCorrect);

const Announcement = 'All passengers come to boearding door 23. Boarding door 23!';
console.log(Announcement.replaceAll('door', 'gate'));

const str = 'The quick brown fox jumps over the lazy dog.';
console.log(str.split(' '));


const Newname = ['Mr.', 'Adarsh', 'Pathak'.toUpperCase()].join(' ');
console.log(Newname);

const capitalizeName = function(name) {
  const names = name.split(' ');
  const namesUpper = [];

  for (const n of names) {
  //  namesUpper.push(n[0].toUpperCase() + n.slice(1)); 
   namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }
console.log(namesUpper.join(' '));
}

capitalizeName('Adarsh and Krishna Pathak');
capitalizeName('Krishna Prajapati');

const meesage = 'Go to gate 23!';
console.log(meesage.padStart(20 + '+').padEnd(30, '+'));

console.log(meesage.repeat(10).padEnd('\n'));


///////////////////////////////////////
// String Methods Practice

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//            Departure from FAO to LIS (12h30)

// for(const flight of flights.split('+')) {
//   const [type, from, to, time] = flight.split(';');
//   const output = `${type.startsWith('_Delayed') ? '🔴' : '             '} ${type.replaceAll('_', ' ')} from ${from.slice(0,3).toUpperCase()} to ${to.slice(0,3).toUpperCase()} (${time.replace(':', 'h')})`.padEnd(36);
//   // console.log(output);
//   console.log(output);
// } 


///////////////////////////////////////
// Coding Challenge #4

/* 
Write a program that receives a list of variable names written in underscore_case and convert them to camelCase.

The input will come from a textarea inserted into the DOM (see code below), and conversion will happen when the button is pressed.

THIS TEST DATA (pasted to textarea)
underscore_case
 first_name
Some_Variable 
  calculate_AGE
delayed_departure

SHOULD PRODUCE THIS OUTPUT (5 separate console.log outputs)
underscoreCase      ✅
firstName           ✅✅
someVariable        ✅✅✅
calculateAge        ✅✅✅✅
delayedDeparture    ✅✅✅✅✅

HINT 1: Remember which character defines a new line in the textarea 😉
HINT 2: The solution only needs to work for a variable made out of 2 words, like a_b
HINT 3: Start without worrying about the ✅. Tackle that only after you have the variable name conversion working 😉
HINT 4: This challenge is difficult on purpose, so start watching the solution in case you're stuck. Then pause and continue!

Afterwards, test with your own test data!

GOOD LUCK 😀
*/
/*
document.body.append(document.createElement('textarea'));
document.body.append(document.createElement('button'));


document.querySelector('button').addEventListener('click', function () {
  
  const text = document.querySelector('textarea').value;
  const rows = text.split('\n');


  for(const [i, row] of rows.entries()) {
   const [first, second] = row.toLowerCase().trim().split('_');
   const output = `${first}${second.replace(second[0], second[0].toUpperCase())}`;
  
   console.log(`${output.padEnd(20)}${'✅'.repeat(i + 1)}`);
  }
});
*/


