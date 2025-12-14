'use strict';

/*
const Person = function(firstName, birthYear) {
     //Imstance properties
     this.firstName = firstName;
     this.birthYear = birthYear;

    
};

const adarsh = new Person('Adarsh', 2004);
console.log(adarsh);

const krishna = new Person('Krishna', 2006);
const sarthak = new Person('Sarthak', 2005);
console.log(krishna, sarthak);

//Prototypes
Person.prototype.calcAge = function() {
    console.log(2024 - this.birthYear);
};
adarsh.calcAge();
krishna.calcAge();

console.log(adarsh.__proto__);
console.log(adarsh.__proto__ === Person.prototype);

console.log(Person.prototype.isPrototypeOf(adarsh));
console.log(Person.prototype.isPrototypeOf(krishna));
console.log(Person.prototype.isPrototypeOf(sarthak));

// .prototypeOfLinkedObjects

Person.prototype.species = 'Homo speciens';
console.log(adarsh.species, krishna.species);

console.log(adarsh.hasOwnProperty('firstName'));
console.log(adarsh.hasOwnProperty('species'));

console.log(adarsh.__proto__);
//Object.prototype (top of prototype chain)
console.log(adarsh.__proto__.__proto__);
console.log(adarsh.__proto__.__proto__.__proto__);

console.dir(Person.prototype.constructor);

const arr = [1, 2, 3, 4];
console.log(arr.__proto__);
console.log(arr.__proto__.__proto__);
console.log(arr.__proto__.__proto__.__proto__);

const h1 = document.querySelector('h1');
*/

///////////////////////////////////////
// Coding Challenge #1

/* 
1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

DATA CAR 1: 'BMW' going at 120 km/h
DATA CAR 2: 'Mercedes' going at 95 km/h

GOOD LUCK 😀
*/
/*
const Car = function(make, speed) {
    this.make = make;
    this.speed = speed;
};

Car.prototype.acceleration = function() {
    this.speed = this.speed + 10;
    console.log(`${this.make} is going at ${this.speed}km/h`);
};


Car.prototype.brake = function() {
    this.speed = this.speed - 5;
    console.log(`${this.make} is going at ${this.speed}km/h`);
};

const bmw = new Car('BMW', 120);
console.log(bmw);
const mercedes = new Car('Mercedes', 95);
console.log(mercedes);

bmw.acceleration();
mercedes.acceleration();
bmw.brake();
mercedes.brake();
*/

/*
//ES6
class PersonCl {
    constructor(firstName, birthYear) {
        this.firstName = firstName;
        this.birthYear = birthYear;
    }
    calcAge() {
        console.log(2024 - this.birthYear);
    }
    greet() {
        console.log(`Hey Jessica, u born in ${this.birthYear} year`);
    }

    get age() {
        console.log(2024 - this.birthYear);
    }

    static hey() {
        console.log('Hey there 👋');
        console.log(this);
    }
};
const jessica = new PersonCl('Jessica', 2004);
console.log(jessica, jessica.calcAge(), jessica.greet(), PersonCl.hey());

console.log(jessica.__proto__ === PersonCl.prototype);


const account = {
    owner: 'Jonas',
    movements: [200, 530, 120, 300],

    get latest() {
        return this.movements.slice(-1).pop();
    },

   set  latest(mov) {
        return this.movements.push(mov);
    },
};

console.log(account.latest);

account.latest = 50 
console.log(account.movements);

//Object.create
const PersonProto = {
    calcAge(){
        console.log(2024 - this.birthYear);
    },

    init(firstName, birthYear){ 
       this.firstName = firstName;
       this.birthYear = birthYear;
    }
};

const steven = Object.create(PersonProto);
console.log(steven);
steven.name = 'Steven';
steven.birthYear = 2005;
steven.calcAge();

console.log(steven.__proto__ === PersonProto);
*/

///////////////////////////////////////
// Coding Challenge #2

/* 
1. Re-create challenge 1, but this time using an ES6 class;
2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide by 1.6);
3. Add a setter called 'speedUS' which sets the current speed in mi/h (but converts it to km/h before storing the value, by multiplying the input by 1.6);
4. Create a new car and experiment with the accelerate and brake methods, and with the getter and setter.

DATA CAR 1: 'Ford' going at 120 km/h

GOOD LUCK 😀
*/
/*
class Car { 
    constructor(make, speed) {
    this.make = make;
    this.speed = speed;
}
  acceleration() {
    this.speed = this.speed + 10;
    console.log(`${this.make} is going at ${this.speed}km/h`);
}
  brake() {
    this.speed = this.speed - 5;
    console.log(`${this.make} is going at ${this.speed}km/h`);
}

 get speedUS(){
    return this.speed / 1.6;
 }

 set speedUS(speed){
        speed = this.speed * 1.6;
        console.log(speed);
 }
};

const newCar = new Car('Ford', 120);
newCar.acceleration();
newCar.brake();
console.log(newCar.speedUS);
newCar.speedUS = 50;

const bmw = new Car('BMW', 120);
console.log(bmw);
const mercedes = new Car('Mercedes', 95);
console.log(mercedes);

bmw.acceleration();
mercedes.acceleration();
bmw.brake();
mercedes.brake();
*/

//Inheritance
const Person = function(firstName, birthYear) {
    //Imstance properties
    this.firstName = firstName;
    this.birthYear = birthYear; 
};

Person.prototype.calcAge = function() {
    console.log(`I'm ${2024 - this.birthYear}yrs old`);
};

const Student = function(firstName, birthYear, course) {
    Person.call(this, firstName,birthYear);
    this.course = course;
};

//Linking prototypes
Student.prototype = Object.create(Person.prototype)

Student.prototype.introduce = function() {
    console.log(`My name is ${this.firstName} and I study ${this.course}`);
};

const mike = new Student('Mike', 2000, 'Computer Science');
mike.introduce();
mike.calcAge();

console.log(mike.__proto__);
console.log(mike.__proto__.__proto__);

///////////////////////////////////////
// Coding Challenge #3

/* 
1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/
/*
const Car = function(make, speed) {
    this.make = make;
    this.speed = speed;
};

const EV = function(make, speed, charge){
    Car.call(this, make, speed);
    this.charge = charge;
}

EV.prototype = Object.create(Car.prototype);

EV.prototype.chargeBattery = function(chargeTo){
    this.charge = chargeTo;
};

EV.prototype.accelerate = function(){
    this.speed = this.speed + 20;
    this.charge = this.charge - 1;

    console.log(`'${this.make} going at ${this.speed} km/h, with a charge of ${this.charge}%'`);
};

const tes = new EV('Tesla', 120, 23);
tes.chargeBattery(90);
tes.accelerate();
*/

/*
class PersonCl {
    constructor(firstName, birthYear) {
        this.firstName = firstName;
        this.birthYear = birthYear;
    }
    calcAge() {
        console.log(2024 - this.birthYear);
    }
    greet() {
        console.log(`Hey Jessica, u born in ${this.birthYear} year`);
    }

    get age() {
        console.log(2024 - this.birthYear);
    }

    static hey() {
        console.log('Hey there 👋');
        console.log(this);
    }
};

//Inheritance in E6

class StudentCl extends PersonCl {
   constructor(firstName,birthYear, course) {
    //Always need to happen first
    super(firstName, birthYear);
    this.course = course;
   }

   introduce() {
    console.log(`My name is ${this.firstName} and I study ${this.course}`);
  }
}

const martha = new StudentCl('Martha', 2012, 'Computer Science');
martha.introduce();
martha.calcAge();

//Inheritance with Object.create
const PersonProto = {
    calcAge() {
        console.log(2024 - this.birthYear);
    },

    init(firstName, birthYear) {
        this.firstName = firstName;
        this.birthYear = birthYear;
    },
};

const steven = Object.create(PersonProto);

const StudentProto = Object.create(PersonProto);
StudentProto.init = function(firstName, birthYear, course) {
   PersonProto.init.call(this,firstName, birthYear)
   this.course = course;
}

const jay = Object.create(StudentProto);
jay.init('Jay', 2010, 'Computer Science');
jay.calcAge();


//eg.
//Public fields
//Private fields
//Public methods
//Private methods

class Account {
      //Public fields 
      locale = navigator.language;
    //   _movements = [];

      //2) Private fields
      #movements = [];

     constructor(owner, currency, pin) {
        this.owner = owner;
        this.currency = currency;
        this._pin = pin;

        //Protected data
        // this._movements = [];
        // this.locale = navigator.language;

        console.log(`Thanks for opening an account, ${owner}`);
     }

     //3) Public method
     //Public Interface
     getMovements() {
         return this.#movements;
     }

     deposit(val) {
        this.#movements.push(val);
        return this;
     }

     withdraw(val) {
        this.deposit(-val);
        return this;
     }


     requestLoan(val) {
            if(this.#approveLoan(val)) {
                this.deposit(val);
                console.log(`Loan approved`);
                return this;
            }
     }

     static helper() {
        console.log('Helper');
     }

     //4) Private methods
     #approveLoan(val){
        return true;
     }
}

const acc1 = new Account('Jonas', 'EUR', 1111);

// acc1.#movements.push(222);
acc1.deposit(250);
acc1.withdraw(-140);
acc1.requestLoan(1000);
// acc1.#approveLoan(1000);
console.log(acc1.getMovements);
console.log(acc1);
Account.helper();

//Chaining Method
acc1.deposit(300).deposit(500).withdraw(35).requestLoan(25000).withdraw(4000);
console.log(acc1.getMovements());
*/


///////////////////////////////////////
// Coding Challenge #4

/* 
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/
/*
const Car = function(make, speed) {
    this.make = make;
    this.speed = speed;
};

class EVCL extends Car  {
    #charge;

    constructor(make, speed, charge) {
       super(make, speed);
       this.#charge = charge;
}

   chargeBattery(){
    this.#charge = 90;
    return this;
   }
  
   accelerate(){
    this.speed = this.speed + 20;
    this.#charge = this.#charge - 1;

    console.log(`'${this.make} going at ${this.speed} km/h, with a charge of ${this.#charge}%'`);
    return this;
}

brake() {
    this.speed -= 5;
    console.log(`${this.make} is going at ${this.speed}km/h`);
    return this;
}

};

const tes = new EVCL('Rivian', 120, 23);
tes.chargeBattery(90);
tes.accelerate();

tes.accelerate().accelerate().accelerate().chargeBattery().brake();