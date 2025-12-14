//Exporting Module
console.log('Exporting Module');

//Blocking code
console.log('Start fetching module');
await fetch('https://jsonplaceholder.typicode.com/posts');
console.log('Finish fetching');

const shippingCost = 10;
export const cart = [];

export const addToCart = function(product, quantity) 
{
    cart.push({product, quantity});
    console.log(`${quantity} ${product} added to cart`);
};

const totalPrice = 100;
 const totalQuantity = 300;

export { totalPrice, totalQuantity as tq};

export default function(product, quantity) 
{
    cart.push({product, quantity});
    console.log(`${quantity} ${product} added to cart`);
};

