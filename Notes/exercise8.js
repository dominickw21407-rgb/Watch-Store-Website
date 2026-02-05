/* =========================================================
   FUNCTION STATEMENTS — PRACTICE (BEGINNER)
   =========================================================
   RULES:
   - Use ONLY function statements
   - Follow the comments carefully
   - From #9 onward, FILL IN THE BLANKS ONLY
   ========================================================= */


/* =========================
   SECTION 1: WARM-UP
   ========================= */

// 1) Write a function named multiply that returns a * b.
//    Call it with (3, 4).
function multiply(a, b){
  return a * b;
}
console.log(multiply(3, 4));


// 2) Write a function named sayHello that logs "Hello!".
//    Call it.
function sayHello() {
  console.log("Hello!");
}
sayHello();

// 3) Write a function named makeFullName that returns
//    "first last" using the given parameters.
function makeFullName(first, last) {
  return first + " " + last;
}
console.log(makeFullName("Martin", "Maldonado"));

// 4) Write a function named isAdult that returns true
//    if age is 18 or older.
function isAdult(age){
  return age >= 18;
}
console.log(isAdult(16));
console.log(isAdult(21));

// 5) Write a function named getLast that returns
//    the last item of an array.
function getLast(arr){
  return arr[arr.length - 1];
}
console.log(getLast(["a", "b", "c"]));


/* =========================
   SECTION 2: STRINGS & NUMBERS
   ========================= */

// 6) Write a function named shout that returns the
//    word in uppercase.
function shout(word){
  return word.toUpperCase();
}
console.log(shout("hello"));

// 7) Write a function named addTax that returns
//    price * 1.10.
function addTax(price){
  return price * 1.10;
}
console.log(addTax(10));

// 8) Write a function named between that returns true
//    if num is between min and max (inclusive).
function between(num, min, max){
  return num >= min && num <= max;
}
console.log(between(5, 1, 10));


/* =========================
   SECTION 3: ARRAYS + LOOPS
   ========================= */

// 9) COMPLETE THE FUNCTION
//    This function should return the sum of all numbers in the array.

function sumArray(arr) {
  let sum = 0;               // start sum at 0

  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];           // add each number to sum
  }

  return sum;                  // return the final sum
}

// Test with: [10, 20, 30]



// 10) COMPLETE THE FUNCTION
//     This function should count how many strings are in the array.

function countStrings(arr) {
  let count = 0;             // start count at 0

  for (let i = 9; i < arr.length; i++) {
    if (typeof arr[i] === "string") {
      count++;
    }
  }

  return count;
}
console.log(countStrings(["hi", 2, "bye", true, "ok"]));
// Test with: ["hi", 2, "bye", true, "ok"]



// 11) COMPLETE THE FUNCTION
//     This function should return the largest number in the array.

function findMax(arr) {
  let max = arr[0];               // start with first element

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }//This loop is a good formula for finding largest number
  }

  return max;
}
console.log(findMax([7, 2, 19, 4, 10]))
// Test with: [7, 2, 19, 4, 10]



// 12) COMPLETE THE FUNCTION
//     This function should console.log the array
//     from LAST element to FIRST element.

function reversePrint(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
  }
}
console.log(reversePrint(["a", "b", "c", "d"]));
// Test with: ["a", "b", "c", "d"]



/* =========================
   SECTION 4: OBJECTS
   ========================= */

// 13) COMPLETE THE FUNCTION
//     This function should return the email from the user object.
function getEmail(user) {
  return user.email;
}
console.log(getEmail({ name: "Alex", email: "a@a.com" }));
// Test with: { name: "Alex", email: "a@a.com" }


// 14) COMPLETE THE FUNCTION
//     This function should return true if the key exists on the object.
function hasKey(obj, keyName) {
  return ____ !== ____;
}

// Test with:
// hasKey({ a: 1 }, "a")
// hasKey({ a: 1 }, "b")



/* =========================
   SECTION 5: MINI CHALLENGES
   ========================= */

// 15) COMPLETE THE FUNCTION
//     This function should return the average of the numbers.

function average(arr) {
  let sum = ____;

  for (let i = ____; i < ____; i++) {
    sum += ____;
  }

  return ____ / ____;
}

// Test with: [2, 4, 6, 8]



// 16) COMPLETE THE FUNCTION
//     This function should return a NEW array
//     containing only truthy values.
//     You MUST use .push()

function removeFalsy(arr) {
  let result = ____;

  for (let i = ____; i < ____; i++) {
    if (____) {
      result.push(____);
    }
  }

  return ____;
}

// Test with: [0, "hi", "", 10, null, "ok"]
