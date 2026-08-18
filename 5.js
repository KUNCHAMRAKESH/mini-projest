// 🟢 Level 1 — Basics
// Task 1: Student Details
// Create variables for name, age, department, and cgpa.
// Print them using console.log().
// Use both normal concatenation and template literals.


let name = "RAKESH";
let age = 23;
let department = "Computer Science";
let cgpa = 8.5;


console.log("Name: " + name);
console.log("Age: " + age);
console.log("Department: " + department);
console.log("CGPA: " + cgpa);


console.log(`Name: ${name}`);
console.log(`Age: ${age}`);
console.log(`Department: ${department}`);
console.log(`CGPA: ${cgpa}`);


// Task 2: Simple Calculator
// Create variables a = 20 and b = 10.
// Print:
// Addition
// Subtraction
// Multiplication
// Division
// Modulus
// Power


let a = 20;
let b = 10;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Power:", a ** b);



// Task 3: Age Checker
// Take age using prompt().
// 18 or above → Eligible to vote
// Below 18 → Not eligible

let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}


// 🟡 Level 2 — Conditions
// Task 4: Student Grade
// Take marks using prompt().
// 90–100 → A
// 80–89  → B
// 70–79  → C
// 60–69  → D
// Below 60 → Fail
// Use if / else if / else.

let marks = Number(prompt("Enter your marks:"));

if (marks >= 90 && marks <= 100) {
    console.log("A");
} else if (marks >= 80) {
    console.log("B");
} else if (marks >= 70) {
    console.log("C");
} else if (marks >= 60) {
    console.log("D");
} else {
    console.log("Fail");
}


// Task 5: Login System
// Create:
// correctUsername = "admin"
// correctPassword = "1234"
// Ask the user for username and password.
// Expected:
// Both correct → Login successful
// Username wrong → Invalid username
// Password wrong → Invalid password
// Both wrong → Invalid credentials


let correctUsername = "admin";
let correctPassword = "1234";

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === correctUsername && password === correctPassword) {
    console.log("Login successful");
} else if (username !== correctUsername && password !== correctPassword) {
    console.log("Invalid credentials");
} else if (username !== correctUsername) {
    console.log("Invalid username");
} else {
    console.log("Invalid password");
}


// Task 6: ATM Withdrawal
// Create:
// balance = 10000
// Ask the user for withdrawal amount.
// Check:
// Amount must be greater than 0
// Amount cannot exceed balance
// Amount must be a multiple of ₹100
// If valid, subtract it from balance
// This is directly related to the ATM logic in your notes.



let balance = 10000;

let amount = Number(prompt("Enter withdrawal amount:"));

if (amount <= 0) {
    console.log("Amount must be greater than 0");
} else if (amount > balance) {
    console.log("Insufficient balance");
} else if (amount % 100 !== 0) {
    console.log("Amount must be a multiple of ₹100");
} else {
    balance = balance - amount;

    console.log("Withdrawal successful");
    console.log("Remaining balance: ₹" + balance);
}


// 🟡 Level 3 — Loops
// Task 7: Multiplication Table
// Take a number from the user.
// For example:
// Input: 7

// 7 x 1 = 7
// 7 x 2 = 14
// ...
// 7 x 10 = 70
// Use a for loop.

let number = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}



// Task 8: Reverse Number
// Input:
// 12345
// Output:
// 54321
// Use a loop.


let number = Number(prompt("Enter a number:"));

let reverse = 0;

while (number > 0) {
    let digit = number % 10;
    reverse = reverse * 10 + digit;
    number = Math.floor(number / 10);
}

console.log("Reversed number:", reverse);


// Task 9: OTP System
// Create:
// correctOTP = 1234
// Give the user maximum 3 attempts.
// Correct → OTP verified
// Wrong → Try again
// 3 wrong attempts → Account blocked
// This builds directly on the OTP while-loop example in your notes.


let correctOTP = 1234;
let attempts = 0;
let verified = false;

while (attempts < 3) {
    let otp = Number(prompt("Enter OTP:"));
    attempts++;

    if (otp === correctOTP) {
        console.log("OTP verified");
        verified = true;
        break;
    } else {
        if (attempts < 3) {
            console.log("Try again");
        }
    }
}

if (!verified) {
    console.log("Account blocked");
}


// 🟠 Level 4 — Functions
// Task 10: Salary Calculator
// Create:
// calculateSalary(basicSalary, bonus)
// Return:
// basicSalary + bonus
// Example:
// calculateSalary(30000, 5000)
// → 35000

function calculateSalary(basicSalary, bonus) {
    return basicSalary + bonus;
}

let salary = calculateSalary(30000, 5000);

console.log(salary);




// Task 11: Calculator Function
// Create separate functions:
// add()
// subtract()
// multiply()
// divide()
// Then call them with different values.


function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

console.log(add(20, 10));
console.log(subtract(20, 10));
console.log(multiply(20, 10));
console.log(divide(20, 10));



// Task 12: Eligibility Function
// Create:
// checkEligibility(age, height, weight)
// Rules:
// age >= 21
// height >= 170
// weight >= 70
// If all conditions are satisfied:
// Eligible
// Otherwise:
// Not eligible


function checkEligibility(age, height, weight) {
    if (age >= 21 && height >= 170 && weight >= 70) {
        return "Eligible";
    } else {
        return "Not eligible";
    }
}

console.log(checkEligibility(22, 175, 75));
console.log(checkEligibility(20, 175, 75));




// 🔴 Level 5 — Array Practice
// Your notes cover methods such as push, pop, shift, unshift, splice, concat, slice, flat, includes, indexOf, sort, and reverse.
// Task 13: Shopping Cart
// let cart = ["Laptop", "Mouse", "Keyboard"];
// Perform:
// Add "Monitor"
// Remove "Mouse"
// Add "Headset" at the beginning
// Remove the last item
// Print final cart
// Use only array methods.


let cart = ["Laptop", "Mouse", "Keyboard"];

cart.push("Monitor");
cart.splice(1, 1);
cart.unshift("Headset");
cart.pop();

console.log(cart);



// Task 14: Find Maximum
// let numbers = [10, 45, 23, 89, 12, 67];
// Find the largest number.


let numbers = [10, 45, 23, 89, 12, 67];

let largest = numbers[0];

numbers.forEach(function(num) {
    if (num > largest) {
        largest = num;
    }
});

console.log(largest);


// Task 15: Remove Duplicate Values
// Input:
// [1, 2, 3, 2, 4, 1, 5]
// Output:
// [1, 2, 3, 4, 5]



let numbers = [1, 2, 3, 2, 4, 1, 5];

let uniqueNumbers = numbers.filter(function(num, index) {
    return numbers.indexOf(num) === index;
});

console.log(uniqueNumbers);



// 🔥 Level 6 — Higher-Order Functions
// Your notes specifically cover forEach, map, filter, find, reduce, some, and every.
// Task 16: Employee Salary Filter
// let employees = [
//   {name: "Arun", salary: 30000},
//   {name: "Bala", salary: 50000},
//   {name: "Kumar", salary: 25000},
//   {name: "Ravi", salary: 70000}
// ];
// Using filter():
// Find employees whose salary >= 40000

let employees = [
    {name: "Arun", salary: 30000},
    {name: "Bala", salary: 50000},
    {name: "Kumar", salary: 25000},
    {name: "Ravi", salary: 70000}
];

let highSalaryEmployees = employees.filter(function(employee) {
    return employee.salary >= 40000;
});

console.log(highSalaryEmployees);


// Task 17: Increase Salary
// Using map():
// salary < 40000 → increase by 5000
// salary >= 40000 → increase by 10000


let updatedEmployees = employees.map(employee => {
  if (employee.salary < 40000) {
    return {
      ...employee,
      salary: employee.salary + 5000
    };
  } else {
    return {
      ...employee,
      salary: employee.salary + 10000
    };
  }
});

console.log(updatedEmployees);



// Task 18: Total Salary
// Using reduce():
// Find the total salary of all employees.

let totalSalary = employees.reduce((total, employee) => {
  return total + employee.salary;
}, 0);

console.log(totalSalary);




// Task 19: Check Employee
// Using some():
// Is there any employee earning more than ₹100000?
// Using every():
// Are all employees earning at least ₹20000?


let isHighSalary = employees.some(employee => employee.salary > 100000);

console.log(isHighSalary);

let minimumSalary = employees.every(employee => employee.salary >= 20000);

console.log(minimumSalary);


// 🚀 Interview Challenge
// Task 20: Employee Management Mini Program
// Create an array:
// let employees = [
//   {
//     id: 101,
//     name: "Arun",
//     department: "IT",
//     salary: 35000
//   },
//   {
//     id: 102,
//     name: "Bala",
//     department: "HR",
//     salary: 45000
//   },
//   {
//     id: 103,
//     name: "Kumar",
//     department: "IT",
//     salary: 60000
//   }
// ];
// Without changing the original data:
// Print all employee names using forEach()
// Get only IT employees using filter()
// Increase every salary by 10% using map()
// Find employee with salary ₹45000 using find()
// Calculate total salary using reduce()
// Check whether anyone earns above ₹50000 using some()
// Check whether everyone earns above ₹20000 using every()
// Sort employees by salary from highest → lowest
// Destructure each employee's name and salary
// Use the spread operator to create a new employee list




let employees = [
  {
    id: 101,
    name: "Arun",
    department: "IT",
    salary: 35000
  },
  {
    id: 102,
    name: "Bala",
    department: "HR",
    salary: 45000
  },
  {
    id: 103,
    name: "Kumar",
    department: "IT",
    salary: 60000
  }
];

// 1. Print all employee names using forEach()
employees.forEach(employee => {
  console.log(employee.name);
});


// 2. Get only IT employees using filter()
let itEmployees = employees.filter(employee => {
  return employee.department === "IT";
});

console.log("IT Employees:", itEmployees);


// 3. Increase every salary by 10% using map()

let increasedSalary = employees.map(employee => {
  return {
    ...employee,
    salary: employee.salary * 1.10
  };
});

console.log("10% Increased Salary:", increasedSalary);


// 4. Find employee with salary ₹45000 using find()
let employee45000 = employees.find(employee => {
  return employee.salary === 45000;
});

console.log("Employee with ₹45000:", employee45000);


// 5. Calculate total salary using reduce()
let totalSalary = employees.reduce((total, employee) => {
  return total + employee.salary;
}, 0);

console.log("Total Salary:", totalSalary);


// 6. Check whether anyone earns above ₹50000 using some()
let above50000 = employees.some(employee => {
  return employee.salary > 50000;
});

console.log("Anyone above ₹50000:", above50000);


// 7. Check whether everyone earns above ₹20000 using every()
let everyoneAbove20000 = employees.every(employee => {
  return employee.salary > 20000;
});

console.log("Everyone above ₹20000:", everyoneAbove20000);


// 8. Sort employees by salary highest → lowest

let sortedEmployees = [...employees].sort((a, b) => {
  return b.salary - a.salary;
});

console.log("Highest to Lowest:", sortedEmployees);


// 9. Destructure each employee's name and salary
employees.forEach(employee => {
  let { name, salary } = employee;

  console.log("Name:", name, "Salary:", salary);
});


// 10. use the Spread operator to create a new employee list
let newEmployeeList = [...employee];

console.log("New Employee List:", newEmployeeList);


let employees = [
    {name: "Arun", salary: 30000},
    {name: "Bala", salary: 50000},
    {name: "Kumar", salary: 25000},
    {name: "Ravi", salary: 70000}
];

let highSalaryEmployees = employees.filter(function(employee) {
    return employee.salary >= 40000;
});

console.log(highSalaryEmployees);

let increasedSalary = employees.map(function(employee) {
    if (employee.salary < 40000) {
        return {
            ...employee,
            salary: employee.salary + 5000
        };
    } else {
        return {
            ...employee,
            salary: employee.salary + 10000
        };
    }
});

console.log(increasedSalary);

let totalSalary = employees.reduce(function(total, employee) {
    return total + employee.salary;
}, 0);

console.log(totalSalary);