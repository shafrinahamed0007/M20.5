const numbers = [45, 65, 23, 90, 13];

// for (let i = 0; i < numbers.length; i++) {
//   const number = numbers[i];
//   console.log(number);
// }

for (const number of numbers) {
  //   console.log(number);
}

const products = [
  { id: 1, name: "Walton phone", price: 11900 },
  { id: 2, name: "XIOAMI phone", price: 1900 },
  { id: 3, name: "Ihone phone", price: 1900 },
  { id: 4, name: "Oppo Phone", price: 1900 },
  { id: 5, name: "mac book air", price: 111900 },
  { id: 6, name: "lonovo yoga ", price: 1900 },
  { id: 7, name: "samsung phone", price: 1900 },
  { id: 8, name: "dell", price: 1900 },
];

// for(const product of products){
//     console.log(product)
// }

function matchedProduct(products, search) {
  const matched = [];
  for (const product of products) {
    if (product.name.toLowerCase().includes(search.toLowerCase())) {
      matched.push(product);
    }
  }

  return matched;
}

const result = matchedProduct(products, "phone");
console.log(result);
