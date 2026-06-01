let emptyArr = Array(7);
let filledArr = emptyArr.fill("Hello");
console.log(filledArr);

filledArr = filledArr.fill("Hi", 3, 6);
console.log(filledArr);

let numbersArr = Array(5);
for (let i = 0; i < numbersArr.length; i++){
    numbersArr[i] = i * 10;
}
console.log(numbersArr);