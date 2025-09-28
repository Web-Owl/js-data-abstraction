// @ts-check
import _ from 'lodash'

// BEGIN (write your solution here)
const addProduct = (catalog, product) => {
  const newCatalog = {
    ...catalog,
    [product.id]: product,
  }
  return newCatalog
}

const removeProduct = (catalog, productId) => Object.entries(catalog)
  .filter(([key]) => parseInt(key, 10) !== productId)
  .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {})

const getProductById = (catalog, id) => catalog[id]

const addToCart = (catalog, cart, productId, quantity) => {
  const existingCartItemIndex = cart.findIndex(item => item.id === productId)

  if (existingCartItemIndex !== -1) {
    return [
      ...cart.slice(0, existingCartItemIndex),
      {
        ...cart[existingCartItemIndex],
        quantity: cart[existingCartItemIndex].quantity + quantity,
      },
      ...cart.slice(existingCartItemIndex + 1),
    ]
  }

  const product = getProductById(catalog, productId)
  if (!product) {
    throw new Error('Товар не найден')
  }

  return [...cart, { ...product, quantity }]
}

const placeOrder = (cart, orders) => {
  if (cart.length === 0) {
    throw new Error('Корзина пуста')
  }

  const orderId = _.uniqueId('order_')
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const order = {
    id: orderId,
    items: [...cart],
    totalAmount,
  }

  const updatedOrders = {
    ...orders,
    [orderId]: order,
  }

  return { newCart: [], newOrders: updatedOrders }
}
// END
export {
  addProduct,
  removeProduct,
  getProductById,
  addToCart,
  placeOrder,
}


const catalog = {
  1: { id: 1, name: 'молоко', price: 100 },
  2: { id: 2, name: 'сыр', price: 200 },
}

// Добавляем товар в каталог
const product = { id: 3, name: 'чипсы', price: 100 }
let updatedCatalog = addProduct(catalog, product)



console.log(getProductById(catalog, 2));

// Удаляем товар из каталога
updatedCatalog = removeProduct(catalog, 3) // =>
  // {
  //   '1': { id: 1, name: 'молоко', price: 100 },
  //   '2': { id: 2, name: 'сыр', price: 200 }
  // }


  console.log(updatedCatalog)

let cart = []
cart = addToCart(catalog, cart, 2, 2)
cart = addToCart(catalog, cart, 2, 2)
cart = addToCart(catalog, cart, 1, 1)
console.log(cart) // =>
// [
//   { id: 2, name: 'сыр', price: 200, quantity: 2 },
//   { id: 1, name: 'молоко', price: 100, quantity: 1 }
// ]


const orders = {}
const { newCart, newOrders } = placeOrder(cart, orders)
console.log(newCart) // [];
console.log(newOrders) // =>
// {
//   order_1: {
//     id: 'order_1',
//     items: [
//       {
//         id: 2,
//         name: сыр,
//         price: 200,
//         quantity: 2
//       },
//       {
//         id: 1,
//         name: молоко,
//         price: 100,
//         quantity: 1
//       }
//     ],
//     totalAmount: 500
//   }
// }