//1 задать значение 10
//let a = 10
//alert (a);
// задать значение 20
//let a = 20
//alert (a);
//2 год выпуска первого iPhone.
//let age = 2007
//alert (age)
//3 имя создателя языка JavaScript
let NamedNodeMap = 'Брендан Эйх'
alert (NamedNodeMap)
//4 10 и 2 вывеcти на экран их сумму, разность, произведение и частное
let x=10
let y=2
let sum = 10+2;
alert (sum)
let difference = 10-2;
alert (difference)
let product = 10*2;
alert (product)
let quotient = 10/2;
alert (quotient)
//5 Возвести 2 в 5-ю степень
let result = 2 ** 5;
alert(result); //32
//6 Найдите остаток от деления a на b
let a=9
let b=2
let remainder = 9%2
alert(remainder)
//7 использование операторов присваивания и инкремента/декремента
let num = 1;
num += 5;
num -= 3;
num *= 7;
num /= 3;
num++;
num--;
alert(num);
//8 Создать переменную age, присвоить ей значение с помощью метода prompt() «Сколько вам лет?»
let age = prompt("Сколько вам лет?");
alert(age);
//9 user, у которого есть следующие свойства: name, age, isAdmin
//let user = {
  //name: "Вася",
  //age: 20,
  //isAdmin: true
//};
//10 вывести на экран шаблонную строку: Привет, ИМЯ!

let name = prompt("Введите ваше имя");
alert(`"Привет, " ${name} "!"`)


//Дополнительно
let number = prompt("Загадайте любое число");
let doubleNumber = number * 2;
alert(doubleNumber);
let addTen = doubleNumber + 10;
alert(addTen);
let divideByTwo = addTen / 2;
alert(divideByTwo);
let subtractOriginal = divideByTwo - number;
alert(subtractOriginal);
alert("Финальный ответ всегда равен 5!");
