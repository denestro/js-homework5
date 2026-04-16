const student = { 
  name: "Stalin", 
  age: 50, 
  skills: ["war experience", "strategy"] 
};


const { name, age } = student;


const [skill1, skill2] = student.skills;


function printStudent(obj) {
  const { name, age } = obj;
  console.log(`Student ${name}, age ${age}`);
}

printStudent(student);


function sumAndMultiply(first, ...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum * first;
}


console.log(sumAndMultiply(4, 5, 6));


const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const combinedArray = [
  ...arraySecond, 
  ...arrayFourth, 
  ...arrayFirst, 
  ...arrayFiveth, 
  ...arrayThird
];

console.log(combinedArray);