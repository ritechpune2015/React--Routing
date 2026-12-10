import { Link } from "react-router-dom";
export function NavBarComponent() {
  return (
    <>
      <nav>
        <Link to="/"> Home </Link>
        <Link to="/about"> About </Link>
        <Link to="/productdet/mouse/logitech/550"> Product Details </Link>
        <Link to="/contact"> Contact </Link>
      </nav>
    </>
  );
}
