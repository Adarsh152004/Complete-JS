'use strict';
/*
//Default Parameters
const bookings = [];

const createBooking = function(flightNum, numPassengers = 1, price = 200 * numPassengers) {

    // numPassengers ||= 1;
    // price ||= 199;

    const booking = {
        flightNum,
        numPassengers,
        price,
    };

    console.log(booking);
    bookings.push(booking);
}

createBooking('LH123');
createBooking('ADARSH', undefined, 300);
createBooking('ABC', 5);
createBooking('E', 3, 300);



const flight = 'LH234';
const adarsh = {
    name: 'Adarsh Pathak',
    passport: 1238646736474,
}

const checkIn = function(flightNum, passengers) {
        flightNum = 'Lh234';
        passengers.name = 'Mr. ' + passengers.name;

        if(passengers.passport === 1238646736474 ){
            alert('CHecked in');}
            else{
                alert('Wrong passport');
            }
        }


checkIn(flight, adarsh);
console.log(flight);
console.log(adarsh);

const newPassport = function(person) {
    person.passport = Math.trunc(Math.random() * 100000000000000000);
}

newPassport(adarsh);
checkIn(flight, adarsh);

*/

/*
//Callback function
const oneWord = function(str) {
    return str.replace(/ /g, '').toLowerCase();
}

const upperFirstWord = function(str) {
    const [first, ...others] = str.split(' ');
    return [first.toUpperCase(), ...others].join(' ');
}

//Higher order fnx
const transformer = function(str, fn) {
     console.log(`Original string: ${str}`);
     console.log(`Transformed string: ${fn(str)}`);

     console.log(`Transformed by: ${fn.name}`);
}

transformer('JavaScript is  the best!', upperFirstWord);
transformer('JavaScript is  the best!', oneWord);

//
const high5 = function() {
    console.log('😎😎😎');
}

document.body.addEventListener('click', high5);

['Adarsh', 'Krishna', 'Sarthak'].forEach(high5);
*/

//Returning function
// const greet = function(greetings) {
//     return function(name) {
//         console.log(`${greetings} ${name}`);
//     };
// };

// const greeterHey = greet('Hey');
// greeterHey('Krishna');
// greeterHey('Adarsh');

// greet('Hello')('Sarthak');

/*
const greet = greetings => name => console.log(`${greetings} ${name}`);

const greeterHey = greet('Hey');
greeterHey('Adarsh');

greet('Hello')('Sarthak');

//
const lufthansa = {
    airline: 'Lufthansa',
    iataCode: 'LH',
    bookings: [],
    book (flightNum, name) {
        console.log(` ${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`);

        this.bookings.push({flight: `${this.iataCode}${flightNum}`, name});
    },
     
};

lufthansa.book(239, 'Adarsh Pathak');
lufthansa.book(539, 'Ganesh Pathak');


const eurowings = {
    airline: 'Eurowing',
    iataCode: 'EW',
    bookings: [],
};

const book = lufthansa.book;
//Does not work
//book(23, 'Sarah ALi Khan);

//Call Method
book.call(eurowings, 23, 'Sarah Ali Khan');
console.log(eurowings);

const KP = {
    airline: "Krishpiss",
    iataCode: 'KP',
    bookings: [],
};

book.call(KP, 18, 'Krishna Parajapti');
console.log(KP);

//Apply Method
const flightData = [586, 'George Cooper'];
book.apply(KP, flightData);
console.log(KP);

//Bind method
const bookEW = book.bind(eurowings);
bookEW(19, 'krishna Prajapati');

const BOOKLH = book.bind(eurowings, 20);
BOOKLH('Vikas Pathak');

//With Event Listeners
lufthansa.planes = 300;
lufthansa.buyPlane = function() {
console.log(this);

    this.planes++;
    console.log(this.planes);
};

document.querySelector('.buy').addEventListener('click', lufthansa.buyPlane.bind(lufthansa));

//PArtial application
const addTax = (rate, value) => value + value * rate;
console.log(addTax(0.1, 200));

const addVat = addTax.bind(null, 0.23);
console.log(addVat(100));

const addTAxRAte = function(rate) {
    return function(value) {
        return value + value *rate;
    };
};
const addVAt2 = addTAxRAte(0.23);
console.log(addVAt2(100));
*/

///////////////////////////////////////
// Coding Challenge #1

/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input (called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as it is, using console.log(). This should be the default option. If type is 'string', display a string like "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀
*/

const poll = {
    question: 'What is your favourite programming language?',
    options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
    // This generates [0, 0, 0, 0]. More in the next section 😃
    answers: new Array(4).fill(0),

    registerNewAnswer() {
        //  const answer =  Number(prompt(`${this.question}\n ${this.options.join('\n')}\n(Write option number) `));
        
        //  console.log(answer);

         //Register answer
           
    },
};

poll.registerNewAnswer();



//Closure
const secureBooking = function() {
    let passengerCount = 0;

    return function(){
        passengerCount++;
        console.log(`${passengerCount} passenger`);
    };
};

const booker = secureBooking();

booker();
booker();
booker();

//Example 1
let f;
const g = function() {
    const a = 23;
    f = function() {
        console.log(a *2);
    }
};

const h = function() {
    const b = 777;
    f = function() {
        console.log(b *2);
    }
};

g();
f();

//Re-assigning f function
h();
f();

//Example 2
const boardPassengers = function(n, wait) {
    const perGroup = n / 3;

   setTimeout(function(){
    console.log(`We are now boeading all ${n} passengers`);
    console.log(`There are 3 groups, each group with ${perGroup} passengers`);
   },wait * 1000);

    console.log(`Will start boarding in ${wait} seconds`);
};

boardPassengers(180, 3);


///////////////////////////////////////
// Coding Challenge #2

/* 
This is more of a thinking challenge than a coding challenge 🤓

Take the IIFE below and at the end of the function, attach an event listener that changes the color of the selected h1 element ('header') to blue, each time the BODY element is clicked. Do NOT select the h1 element again!

And now explain to YOURSELF (or someone around you) WHY this worked! Take all the time you need. Think about WHEN exactly the callback function is executed, and what that means for the variables involved in this example.

GOOD LUCK 😀
*/


(function () {
  const header = document.querySelector('h1');
  header.style.color = 'red';

  document.querySelector('body').addEventListener('click', function () {
    header.style.color = 'blue';
  });

})();
