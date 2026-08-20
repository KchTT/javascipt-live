// 1. Provide the sum of the following variables

var num10 = 10;
var string8 = '8';
var one = 1;
const result = num10 + parseInt(string8) + one;
console.log(result);
console.log("----------")
// 2. Write a loop that will log only numbers divisible by 3 between 20 - 100
for (var i = 20; i <= 100; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
};
console.log("----------")


// 3. Find the class average given the following test scores

var scores = [88, 84, 100, 92, 70, 76, 76, 84, 86, 98];
const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
console.log(average);
