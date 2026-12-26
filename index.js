
// 1. Sum of first 10 natural numbers

let n1 = 10;
let sum1 = 0;

for (let i = 1; i <= n1; i++) {
    sum1 += i;
}

console.log("Sum of " + n1 + " numbers:", sum1);


// 2. Multiplication table

let n2 = 10;

console.log("Table of " + n2 + " is:");

for (let i = 1; i <= 10; i++) {
    console.log(n2 + " x " + i + " = " + n2 * i);
}


// 3. Prime number

let n3 = 153;
let count = 0;

if (n3 <= 1) {
    console.log(n3 + " is not a Prime number");
}
else {
    for (let i = 1; i <= n3; i++) {
        if (n3 % i == 0) {
            count++;
        }
    }

    if (count == 2) {
        console.log(n3 + " is Prime number");
    }
    else {
        console.log(n3 + " is not a Prime number");
    }
}


// 4. Sum of digits

let sum = 0;
let num3 = 153;

while (num3 > 0) {
    let rem = num3 % 10;
    sum += rem;
    num3 = (num3 - rem) / 10;
}

console.log("Sum of digits:", sum);


// 5. Factors of a number

let num4 = 153;

for (let i = 1; i <= num4; i++) {
    if (num4 % i == 0) {
        console.log("Factors of " + num4 + ":", i);
    }
}


// 6. Count digits

let count1 = 0;
let num5 = 153;

while (num5 > 0) {
    let rem = num5 % 10;
    count1++;
    num5 = (num5 - rem) / 10;
}



// 7. Armstrong number

let num6 = 153;
let temp = num6;
let sum2 = 0;
let count2 = 0;

// Count digits

while (temp > 0) {
    let rem = temp % 10;
    count2++;
    temp = (temp - rem) / 10;
}

// Calculate Armstrong sum

temp = num6;

while (temp > 0) {
    let rem = temp % 10;
    let power = 1;

    for (let i = 1; i <= count2; i++) {
        power = power * rem;
    }

    sum2 = sum2 + power;
    temp = (temp - rem) / 10;
}

if (sum2 == num6) {
    console.log(num6 + " is Armstrong number");
}
else {
    console.log(num6 + " is not Armstrong number");
}
