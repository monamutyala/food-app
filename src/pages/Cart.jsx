import { useCart } from '../context/CartContext'


export default function Cart() {
const { cart, removeFromCart, placeOrder } = useCart()


const total = cart.reduce((sum, item) => sum + item.price, 0)


return (
<div style={{ padding: 20 }}>
<h2>Cart</h2>
{cart.map((item, index) => (
<div key={index}>
{item.name} - ₹{item.price}
<button onClick={() => removeFromCart(index)} style={{ marginLeft: 10 }}>
Remove
</button>
</div>
))}
<h3>Total: ₹{total}</h3>
{cart.length > 0 && <button onClick={placeOrder}>Place Order</button>}
</div>
)
}

