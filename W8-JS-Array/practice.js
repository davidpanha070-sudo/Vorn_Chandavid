let numbers = [1, 2, 3, 4, 5];

numbers.push(6);

console.log(numbers);

for (let i = 0; i < numbers.length; i++){
    console.log(numbers[i]);
}

for (let i = 0; i < numbers.length; i++){
    if(i === 2){
    console.log(numbers[i]);
    }
}

numbers.splice(2, 1);

console.log(numbers)

const oddNumbers = numbers.filter(n => n % 2 === 1);

console.log(oddNumbers);

const square = numbers.map(n => n * n );

console.log(square);


