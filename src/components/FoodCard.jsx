import { useCart } from '../context/CartContext'


export default function FoodCard({ item }) {
const { addToCart } = useCart()
return (
<div style={{ border: '1px solid #ccc', padding: 10, width: 200 }}>
<h4>{item.name}</h4>
<p>₹{item.price}</p>
<button onClick={() => addToCart(item)}>Add to Cart</button>
</div>
)
}
