// foydalanuvchi={}

// for (let i = 1; i <= 10; i++) {

//   let name = prompt("Ismingizni kiriting:");
//   let age = Number(prompt("yoshingizni kiriting:"));

//   foydalanuvchi[i] = {
//     name: name,
//     age: age
//   };
// }

// for (let id in foydalanuvchi) {
//   console.log("Foydalanuvchi " + id);
//   console.log("Ismi " + foydalanuvchi[id].name);
//   console.log("Yoshi " + foydalanuvchi[id].age);
// }

// console.log(foydalanuvchi);


////////////////////////////


// function randomNumbers(min, max) {
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// function cartObj() {
//   let rand = randomNumbers(1, 2, 3); 

//   const priceList = {
//     1: {
//       Burger: { info: "double beef", narx: 38000 },
//       Pizza: { info: "pepperoni", narx: 55000 },
//       Fries: { info: "medium", narx: 16000 },
//       Cola: { info: "1 L", narx: 14000 },
//       Salad: { info: "Caesar", narx: 20000 },
//       IceCream: { info: "vanilla cup", narx: 12000 }
//     },

//     2: {
//       Doner: { info: "chicken", narx: 30000 },
//       Nuggets: { info: "8 pcs", narx: 22000 },
//       Hotdog: { info: "classic", narx: 18000 },
//       Fanta: { info: "1.5 L", narx: 15000 },
//       Sushi: { info: "max-roll", narx: 52000 },
//       Soya: { info: "200 ml", narx: 10000 }
//     }
//   };

//   return priceList[rand];
// }

// let cart = cartObj();

// let text = "Sizning buyurtmangiz: ";
// let total = 0;

// for (let item in cart) {
//   text += `${item} ${cart[item].info}, `;
//   total += cart[item].narx;
// }

// let yetkazish  = 11000;
// let umumiyNarx  = total + yetkazish;

// console.log(
//   `${text}| yetqazib berish xizmati bilan bo'lgan narx ${umumiyNarx} (yetkazish xaqqi: ${yetkazish})`
// );
