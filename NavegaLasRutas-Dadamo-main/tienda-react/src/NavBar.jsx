import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav style={{ padding: "20px", background: "#ddd" }}>
      <Link to="/" style={{ marginRight: "10px" }}>
        Inicio
      </Link>

      <Link to="/category/ropa" style={{ marginRight: "10px" }}>
        Ropa
      </Link>

      <Link to="/category/zapatillas">
        Zapatillas
      </Link>
    </nav>
  );
};

export default NavBar;
