import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <Link to="/">
        <h2>E-Commerce</h2>
        </Link>

      </div>
      <nav className="navbar__links">
        <Link to="/login">Login</Link> 
        <Link to="/register">SignUp</Link> 
        <Link to="/cart">Cart</Link>
        </nav>
    
      </header>
  )
}

export default Navbar;