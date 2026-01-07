import { useCart } from '../context/CartContext'


export default function CartItem({ item }) {
const { removeFromCart } = useCart()
return (
<div style={{ marginBottom: 10 }}>
<strong>{item.name}</strong> x {item.qty} = ₹{item.price * item.qty}
<button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 10 }}>
Remove
</button>
</div>
)
}