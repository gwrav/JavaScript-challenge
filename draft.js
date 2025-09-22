const prompt = require('prompt-sync')();
const yearInput = prompt("Please enter a year: ");
const year = Number(yearInput);

if (leapYear % 4 === 0 && (leapYear % 100 !== 0 || leapYear % 400 === 0)) {
    console.log(`${leapYear} is a leap year.`);
}else { 
    console.log(`${leapYear} is not a leap year.`);
}