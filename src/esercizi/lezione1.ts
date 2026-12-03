
console.log("ciao2");


let n1: number = 5;
let n2: number;
n2 = 10;

const n3: number = 10;
const n4 = 20;

let s1: string = "ciao";
let s2: string;
s2 = "mondo";

const s3: string = "hello";
const s4 = "world";

// const result: number = n1 + s1;
// console.log(result);

let b1: boolean = true;
let b2: boolean;
b2 = false;

const b4 = b1 && b2;
console.log(b4);
const b5 = b1 || b2;
console.log(b5);

const b6 = !b1;

if (n1 > 6) {
  console.log("n1 is greater than 6");
} else if (n1 <= 6) {
  console.log("n1 is not greater than 6");
} else {
  console.log("n1 is something else");
}

switch (n1) {
  case 5:
    console.log("n1 is 5");
    break;
  case 10:
    console.log("n1 is 10");
    break;
  default:
    console.log("n1 is something else");
    break;
}

for (let i = 0; i < 5; i++) {
  console.log(i);
}

let array1: number[] = [1, 2, 3, 4, 5, "ciao"];
console.log(array1);


let array2: string[] = ["hello", "world"];

for (let i = 0; i < array2.length; i++) {
  console.log("Elemento alla posizione", i, array2[i]);
}

for (let element of array2) {
  console.log(element);
}

let miaFunzione: (e: string, z: string) => void;
let var1: boolean;


miaFunzione = (e: string, z: string) => {
  console.log(e, z);
}



miaFunzione("ciao", "Mondo");




// array2.forEach(miaFunzione);



// function forEachIts(array: string[], funzione: (item: string) => void) {
//   for (let i = 0; i < array.length; i++) {
//     funzione(array[i]);
//   }
// }

// forEachIts(array2, x => {
//   console.log(x);
// })


console.log(calcola(2,3,somma)); // 5
console.log(calcola(2,3,prodotto)); // 6

function somma(a: number, b: number) { return a + b }
function prodotto(a: number, b: number) { return a * b }
function calcola(a: number, b: number, operazione: (x: number, y: number) => number) {
  return operazione(a, b);
}


const obj1 = {
  nome: "Mario",
  cognome: "Rossi",
  f: somma
};

console.log(obj1)

obj1.nome = "Luigi";

// obj1 = {
//   nome: "Giovanni",
//   cognome: "Bianchi"
// }


interface Person {
  readonly name: string;
  readonly surname: string | null | undefined;
  greet: (message: string) => void | null;
  age?: number;
}

function greetPerson(message: string) {
  console.log("Hello,", message);
}

let p1: Person = {
  name: "Mario",
  surname: "Rossi",
  greet: greetPerson,
  age: 20
};
let p2: Person = {
  name: "Luigi",
  surname: "Bianchi",
  greet: greetPerson,
};
let p3 = p1;

// p1.name = "Luigi";
console.log(p3.name);

p1.greet("Ciao");



console.log(p2.age);

p1.greet = undefined;