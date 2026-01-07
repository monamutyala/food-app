import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#222" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 15 }}>
        Home
      </Link>

      <Link to="/menu" style={{ color: "#fff", marginRight: 15 }}>
        Menu
      </Link>

      <Link to="/cart" style={{ color: "#fff", marginRight: 15 }}>
        Cart
      </Link>

      <Link to="/orders" style={{ color: "#fff", marginRight: 15 }}>
        Orders
      </Link>

      <Link to="/login" style={{ color: "#fff" }}>
        Login
      </Link>
    </nav>
  );
}

