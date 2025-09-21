// Laboratory Activity
// Student base no. 6

// Problem 1: Grade Calculator
function calculateGrade(score) {
    if (score >= 90 && score <= 100) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

let base = 6;
let studentScore = base * 10 + 5; // changed variable name

console.log("Problem 1: Grade Calculator");
console.log("Score:", studentScore, "Grade:", calculateGrade(studentScore));
console.log("____________________________________");


// Problem 2: Star Pattern
function showStars(rows) {
    console.log("Problem 2: Star Pattern");
    for (let i = 1; i <= rows; i++) {
        console.log("*".repeat(i));
    }
    console.log("____________________________________");
}

showStars(base + 2);

// Problem 3: Prime Number Check
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

let numToCheck = base + 10;
console.log("Problem 3: Prime Number Check");
console.log(numToCheck, "is prime?", isPrime(numToCheck));
console.log("____________________________________");

// Problem 4: Multiplication Table
function multiplicationTable(n) {
    console.log("Problem 4: Multiplication Table of " + n);
    for (let i = 1; i <= 10; i++) {
        console.log(`${n} x ${i} = ${n * i}`);
    }
    console.log("____________________________________");
}

multiplicationTable(base);
