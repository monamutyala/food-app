import { createContext, useContext, useState, useEffect } from 'react'


const CartContext = createContext()


export function CartProvider({ children }) {
const [cart, setCart] = useState(() => {
return JSON.parse(localStorage.getItem('cart')) || []
})


useEffect(() => {
localStorage.setItem('cart', JSON.stringify(cart))
}, [cart])


const addToCart = (item) => {
setCart([...cart, item])
}


const removeFromCart = (index) => {
const updated = [...cart]
updated.splice(index, 1)
setCart(updated)
}


const placeOrder = () => {
const orders = JSON.parse(localStorage.getItem('orders')) || []
localStorage.setItem('orders', JSON.stringify([...orders, cart]))
setCart([])
}

return (
<CartContext.Provider value={{ cart, addToCart, removeFromCart, placeOrder }}>
{children}
</CartContext.Provider>
)
}


// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)